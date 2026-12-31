// @vitest-environment node

import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const electron = vi.hoisted(() => ({
  reads: 0,
  headers: vi.fn(),
  check: vi.fn(),
  request: vi.fn(),
  protocol: vi.fn(),
  partition: vi.fn(),
  httpFetch: vi.fn(),
  netFetch: vi.fn(),
}));

const assets = vi.hoisted(() => ({ readFile: vi.fn() }));

vi.mock("node:fs/promises", async (original) => ({
  ...(await original<typeof import("node:fs/promises")>()),
  readFile: assets.readFile,
}));

vi.mock("electron", () => ({
  app: { isPackaged: true },
  session: {
    get defaultSession() {
      electron.reads += 1;
      return {
        webRequest: { onHeadersReceived: electron.headers },
        setPermissionCheckHandler: electron.check,
        setPermissionRequestHandler: electron.request,
        protocol: { handle: electron.protocol },
      };
    },
    fromPartition: electron.partition,
  },
  net: { fetch: electron.netFetch },
}));

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  electron.reads = 0;
  assets.readFile.mockResolvedValue(Buffer.from("renderer asset"));
  electron.partition.mockReturnValue({ fetch: electron.httpFetch });
  electron.httpFetch.mockResolvedValue(new Response("headless"));
  electron.netFetch.mockResolvedValue(new Response("desktop"));
});

describe("headless default session boundary", () => {
  it("fetches without starting the default session and preserves private request options", async () => {
    const configuration = await import("./session-configuration");
    const { sessionFetch } = await import("./session-fetch");
    expect(configuration.isDefaultSessionConfigured()).toBe(false);
    await sessionFetch(new URL("https://example.test/status"), { method: "POST" });
    expect(electron.reads).toBe(0);
    expect(electron.partition).toHaveBeenCalledWith("openbot-http");
    expect(electron.httpFetch).toHaveBeenCalledWith("https://example.test/status", {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
    });
    expect(electron.netFetch).not.toHaveBeenCalled();
  });

  it("installs all renderer protections once before using the default session", async () => {
    const { ensureDefaultSessionConfigured, isDefaultSessionConfigured } = await import("./session-configuration");
    const { sessionFetch } = await import("./session-fetch");
    ensureDefaultSessionConfigured();
    ensureDefaultSessionConfigured();
    expect(isDefaultSessionConfigured()).toBe(true);
    expect(electron.headers).toHaveBeenCalledTimes(1);
    expect(electron.check).toHaveBeenCalledTimes(1);
    expect(electron.request).toHaveBeenCalledTimes(1);
    expect(electron.protocol).toHaveBeenCalledExactlyOnceWith("openbot-app", expect.any(Function));
    await sessionFetch("https://example.test/status");
    expect(electron.netFetch).toHaveBeenCalledTimes(1);
    expect(electron.partition).not.toHaveBeenCalled();
  });

  it("keeps CSP on the trusted main frame and denies untrusted permissions", async () => {
    const { ensureDefaultSessionConfigured } = await import("./session-configuration");
    ensureDefaultSessionConfigured();
    const onHeaders = electron.headers.mock.calls[0]?.[0];
    const reply = vi.fn();
    onHeaders({ resourceType: "mainFrame", url: "openbot-app://app/index.html" }, reply);
    expect(reply.mock.calls[0]?.[0].responseHeaders["Content-Security-Policy"][0]).toContain("default-src 'self'");
    reply.mockClear();
    onHeaders({ resourceType: "mainFrame", url: "https://example.test/" }, reply);
    expect(reply).toHaveBeenCalledExactlyOnceWith({});
    const check = electron.check.mock.calls[0]?.[0];
    expect(check(null, "media", "https://example.test", { requestingUrl: "https://example.test/" })).toBe(false);
    const request = electron.request.mock.calls[0]?.[0];
    const allowed = vi.fn();
    request(null, "media", allowed, {
      requestingUrl: "https://example.test/",
      isMainFrame: true,
      mediaTypes: ["audio"],
    });
    expect(allowed).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("keeps the application protocol private to its host and renderer root", async () => {
    const { ensureDefaultSessionConfigured } = await import("./session-configuration");
    ensureDefaultSessionConfigured();
    const respond = electron.protocol.mock.calls[0]?.[1];
    for (const url of ["openbot-app://other/index.html", "openbot-app://app/%2e%2e%2fpackage.json"]) {
      const response = await respond({ url });
      expect(response.status).toBe(404);
    }
  });

  it("preserves Electron network error codes on the isolated HTTP session", async () => {
    const { sessionFetch } = await import("./session-fetch");
    electron.httpFetch.mockRejectedValueOnce(new Error("net::ERR_CONNECTION_REFUSED"));
    await expect(sessionFetch("https://example.test/")).rejects.toMatchObject({
      name: "TypeError",
      message: "fetch failed",
      cause: { code: "ERR_CONNECTION_REFUSED" },
    });
    expect(electron.reads).toBe(0);
  });
});

it("loads document assets early and holds only the entry script until startup releases it", async () => {
  const { ensureDefaultSessionConfigured } = await import("./session-configuration");
  ensureDefaultSessionConfigured();
  const held = Promise.withResolvers<void>();
  ensureDefaultSessionConfigured({
    entryPath: resolve(import.meta.dirname, "../renderer/assets/startup.js"),
    released: held.promise,
    release: held.resolve,
  });
  ensureDefaultSessionConfigured();
  const respond = electron.protocol.mock.calls[0]?.[1];
  const received = vi.fn();
  const script = respond({ url: "openbot-app://app/assets/startup.js" }).then((response: Response) => {
    received();
    return response;
  });
  const page = await respond({ url: "openbot-app://app/index.html" });
  const style = await respond({ url: "openbot-app://app/assets/style.css" });
  expect(await page.text()).toBe("renderer asset");
  expect(await style.text()).toBe("renderer asset");
  expect(received).not.toHaveBeenCalled();
  expect(electron.protocol).toHaveBeenCalledTimes(1);
  held.resolve();
  expect(await (await script).text()).toBe("renderer asset");
  expect(received).toHaveBeenCalledTimes(1);
});
