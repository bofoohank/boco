import assert from "node:assert/strict";
import type { MxRecord, SrvRecord } from "node:dns";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import type { EmailDetectResult } from "@openbot/contracts/ipc";
import { EMAIL_CAPABILITY, EMAIL_ROUTES } from "@openbot/contracts/team-protocol/email-v1";
import { TEAM_PROTOCOL_V9 } from "@openbot/contracts/team-protocol/v9";
import { decodeRemoteEmailDetectResult } from "@openbot/team-client/email-decoding";
import { plugin } from "bun";
import { Effect } from "effect";
import type { EmailService } from "../src/main/email/email-operations";
import { HttpError } from "../src/main/team-api/http-error";
import { routeEmail } from "../src/main/team-api/route-email";
import { xorCipher } from "./provider-fakes/host";

interface Fixture {
  name: string;
  address?: string;
  mx: MxRecord[];
  dnsError?: true;
  config?: "domain" | "mozilla" | "mx-base";
  srv?: true;
  expected: "gmail" | "outlook" | "hosting" | "srv" | "none";
}

const fixtures: Fixture[] = [
  {
    name: "Google Workspace overrides web-host config",
    mx: [{ exchange: "ASPMX.L.GOOGLE.COM.", priority: 10 }],
    config: "domain",
    expected: "gmail",
  },
  {
    name: "Forwarding at equal priority does not hide Google",
    mx: [
      { exchange: "forward.invalid", priority: 10 },
      { exchange: "alt1.aspmx.l.googlemail.com", priority: 10 },
    ],
    config: "domain",
    expected: "gmail",
  },
  {
    name: "Backup Google MX does not replace primary hosting",
    mx: [
      { exchange: "mx.hosting.invalid", priority: 10 },
      { exchange: "aspmx.l.google.com", priority: 20 },
    ],
    config: "domain",
    expected: "hosting",
  },
  {
    name: "A suffix extension is not Google",
    mx: [{ exchange: "google.com.attacker.invalid", priority: 10 }],
    config: "domain",
    expected: "hosting",
  },
  {
    name: "A similar domain is not Google",
    mx: [{ exchange: "notgoogle.com", priority: 10 }],
    config: "domain",
    expected: "hosting",
  },
  {
    name: "Non-Google MX keeps domain config priority",
    mx: [{ exchange: "tenant.mail.protection.outlook.com", priority: 10 }],
    config: "domain",
    expected: "hosting",
  },
  {
    name: "Outlook MX fallback",
    mx: [{ exchange: "tenant.mail.protection.outlook.com", priority: 10 }],
    expected: "outlook",
  },
  { name: "Google MX without config", mx: [{ exchange: "smtp.google.com", priority: 1 }], expected: "gmail" },
  { name: "DNS failure keeps valid domain config", mx: [], dnsError: true, config: "domain", expected: "hosting" },
  { name: "Empty MX keeps valid domain config", mx: [], config: "domain", expected: "hosting" },
  { name: "Mozilla config fallback", mx: [], config: "mozilla", expected: "hosting" },
  {
    name: "Unknown MX base-domain config fallback",
    mx: [{ exchange: "mx.service.invalid", priority: 10 }],
    config: "mx-base",
    expected: "hosting",
  },
  { name: "SRV fallback", mx: [], srv: true, expected: "srv" },
  { name: "No server found", mx: [], expected: "none" },
  { name: "Built-in Gmail skips DNS and HTTP", address: "owner@gmail.com", mx: [], expected: "gmail" },
  {
    name: "First known MX at lowest priority stays selected",
    mx: [
      { exchange: "tenant.mail.protection.outlook.com", priority: 10 },
      { exchange: "aspmx.l.google.com", priority: 10 },
    ],
    expected: "outlook",
  },
];
let current = fixtures[0];
assert.ok(current);
const mxCalls: string[] = [];
const srvCalls: string[] = [];
const httpCalls: string[] = [];
let detectorLoaded = false;
plugin({
  name: "email-detect-dns-boundary",
  setup(build) {
    build.module("boco-email-dns-fixture", () => ({
      loader: "object",
      exports: {
        resolveMx: async (domain: string): Promise<MxRecord[]> => {
          mxCalls.push(domain);
          if (current?.dnsError) throw new Error("Fixture DNS unavailable.");
          return current?.mx ?? [];
        },
        resolveSrv: async (name: string): Promise<SrvRecord[]> => {
          srvCalls.push(name);
          if (!current?.srv) return [];
          if (name.startsWith("_imaps.")) return [{ name: "imap.srv.invalid", port: 993, priority: 0, weight: 0 }];
          if (name.startsWith("_submissions."))
            return [{ name: "smtp.srv.invalid", port: 465, priority: 0, weight: 0 }];
          return [];
        },
      },
    }));
    build.onLoad({ filter: /\/email-detect\.ts$/u }, async ({ path }) => {
      assert.equal(path, resolve(import.meta.dirname, "../src/main/email/email-detect.ts"));
      const original = await readFile(path, "utf8");
      const contents = original.replace('from "node:dns/promises"', 'from "boco-email-dns-fixture"');
      assert.notEqual(contents, original, "Only the DNS import is replaced for this check.");
      detectorLoaded = true;
      return { contents, loader: "ts", resolveDir: dirname(path) };
    });
  },
});

const xml =
  '<clientConfig version="1.1"><emailProvider id="hosting"><incomingServer type="imap"><hostname>imap.hosting.invalid</hostname><port>993</port><socketType>SSL</socketType></incomingServer><outgoingServer type="smtp"><hostname>smtp.hosting.invalid</hostname><port>465</port><socketType>SSL</socketType></outgoingServer></emailProvider></clientConfig>';
let emailService: EmailService | undefined;
const server = createServer((request, response) => {
  if (request.method === "POST") {
    assert.ok(emailService);
    const json = (status: number, value: object | null) => {
      response.writeHead(status, { "Content-Type": "application/json" });
      response.end(JSON.stringify(value));
      return "handled" as const;
    };
    void routeEmail(
      {
        request,
        response,
        method: "POST",
        url: new URL(request.url ?? "/", "http://fixture"),
        protocol: TEAM_PROTOCOL_V9,
        capabilities: new Set(request.headers["x-without-email"] ? [] : [EMAIL_CAPABILITY]),
        member: {
          id: "fixture",
          username: "fixture",
          email: null,
          name: null,
          role: request.headers["x-role"] === "member" ? "member" : "owner",
          createdAt: "2026-12-26T00:00:00.000Z",
          disabled: false,
        },
        token: "fixture",
        sessionId: "fixture",
        sessionExpiresAt: "2099-01-01T00:00:00.000Z",
        fromChrome: false,
        sentMessage: () => {},
        agentLevel: () => "chat",
        json,
        empty: (status) => json(status, null),
      },
      emailService,
    )
      .then((outcome) => {
        if (outcome === "unmatched") json(404, null);
      })
      .catch((error: unknown) =>
        json(error instanceof HttpError ? error.status : 500, {
          error: error instanceof Error ? error.message : String(error),
        }),
      );
    return;
  }
  const url = new URL(request.url ?? "/", "http://fixture");
  const host = request.headers["x-autoconfig-host"];
  const matches =
    current?.config === "domain"
      ? host === "autoconfig.workspace.invalid"
      : current?.config === "mozilla"
        ? host === "autoconfig.thunderbird.net" && url.pathname === "/v1.1/workspace.invalid"
        : current?.config === "mx-base"
          ? host === "autoconfig.thunderbird.net" && url.pathname === "/v1.1/service.invalid"
          : false;
  response.writeHead(matches ? 200 : 404, { "Content-Type": "application/xml" });
  response.end(matches ? xml : "");
});
const OUT = resolve(import.meta.dirname, "../.boco-build/email-detect-mx-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-email-detect-"));
const nativeFetch = globalThis.fetch;
const report: {
  passed: boolean;
  hostChecks: string[];
  checks: { name: string; result: EmailDetectResult; mx: number; srv: number; http: number }[];
  failure?: string;
} = { passed: false, hostChecks: [], checks: [] };

try {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  globalThis.fetch = Object.assign((input: RequestInfo | URL, init?: RequestInit) => {
    const requested = new URL(input instanceof Request ? input.url : String(input));
    assert.equal(requested.protocol, "https:");
    httpCalls.push(requested.href);
    const local = new URL(`http://127.0.0.1:${address.port}${requested.pathname}${requested.search}`);
    const headers = new Headers(init?.headers);
    headers.set("x-autoconfig-host", requested.hostname);
    return nativeFetch(local, { ...init, headers });
  }, nativeFetch);
  const { detectEmailSettings } = await import("../src/main/email/email-detect");
  assert.ok(detectorLoaded, "The detector must use the isolated DNS boundary.");
  for (const fixture of fixtures) {
    current = fixture;
    mxCalls.length = 0;
    srvCalls.length = 0;
    httpCalls.length = 0;
    const email = fixture.address ?? "owner@workspace.invalid";
    const result = await Effect.runPromise(detectEmailSettings({ address: email }));
    report.checks.push({
      name: fixture.name,
      result,
      mx: mxCalls.length,
      srv: srvCalls.length,
      http: httpCalls.length,
    });
    if (fixture.expected === "gmail") {
      assert.equal(result.providerId, "gmail", fixture.name);
      assert.equal(result.auth, "app-password");
      assert.equal(result.imap?.host, "imap.gmail.com");
      assert.equal(result.smtp?.host, "smtp.gmail.com");
      assert.ok(result.helpUrl);
      assert.equal(new URL(result.helpUrl).searchParams.get("Email"), email);
    } else if (fixture.expected === "outlook") {
      assert.equal(result.providerId, "outlook", fixture.name);
    } else if (fixture.expected === "hosting" || fixture.expected === "srv") {
      assert.equal(result.providerId, null, fixture.name);
      assert.equal(
        result.imap?.host,
        fixture.expected === "hosting" ? "imap.hosting.invalid" : "imap.srv.invalid",
        fixture.name,
      );
    } else {
      assert.equal(result.imap, null);
      assert.equal(result.smtp, null);
    }
    if (fixture.address) {
      assert.deepEqual([mxCalls.length, httpCalls.length], [0, 0]);
    } else {
      assert.deepEqual(mxCalls, ["workspace.invalid"]);
      assert.ok(httpCalls.length >= 3);
    }
  }
  const { createEmailService } = await import("../src/main/email/email-service");
  emailService = createEmailService({
    directory: root,
    cipher: xorCipher,
    onChanged: () => {},
    onTemplatesChanged: () => {},
    onSyncChanged: () => {},
    generateText: () => Effect.succeed(""),
    drafts: { read: () => Effect.succeed(null), discard: () => Effect.void },
  });
  await Effect.runPromise(emailService.setSettings({ enabled: true }));
  current = fixtures[0];
  assert.ok(current);
  const remote = async (headers: Record<string, string>, email = "owner@workspace.invalid") => {
    const response = await nativeFetch(`http://127.0.0.1:${address.port}${EMAIL_ROUTES.detect}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({ address: email }),
    });
    return { status: response.status, body: await response.json() };
  };
  const owner = await remote({});
  assert.equal(owner.status, 200);
  const decoded = decodeRemoteEmailDetectResult(owner.body);
  assert.equal(decoded.providerId, "gmail");
  assert.equal(decoded.imap?.host, "imap.gmail.com");
  report.hostChecks.push("Owner HTTP request uses the real email service and released client decoder");
  assert.equal((await remote({ "x-role": "member" })).status, 403);
  report.hostChecks.push("A member cannot detect mailbox settings");
  assert.equal((await remote({ "x-without-email": "1" })).status, 400);
  report.hostChecks.push("The existing email capability is required");
  assert.equal((await remote({}, "not-an-address")).status, 400);
  report.hostChecks.push("Malformed input is rejected at the HTTP route");
  report.passed = true;
} catch (error) {
  report.failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await emailService?.dispose();
  globalThis.fetch = nativeFetch;
  server.closeAllConnections();
  await new Promise<void>((done) => server.close(() => done()));
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
