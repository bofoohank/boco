import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join } from "node:path";
import { redactText } from "@openbot/logging";
import { app, BaseWindow, BrowserWindow, webContents } from "electron";
import { z } from "zod";
import { BrowserHost } from "../src/backend/browser-host";
import { runCauseEffect } from "../src/backend/effect-boundary";

const argument = (name: string) => {
  const value = process.argv.find((item) => item.startsWith(`--${name}=`))?.slice(name.length + 3);
  assert(value, `Missing ${name}`);
  return value;
};
const root = argument("fixture-root");
const reportPath = argument("report-path");
const desktop = argument("mode") === "desktop";
const cases: string[] = [];
let host: BrowserHost | null = null;
let window: BrowserWindow | null = null;
const server = createServer((_request, response) => {
  response.setHeader("Content-Type", "text/html");
  response.end("<!doctype html><title>Headless fixture</title><h1>Browser ready</h1><button>Continue</button>");
});
app.setPath("userData", join(root, "profile"));
app.setPath("sessionData", join(root, "session"));
if (process.platform === "darwin") app.setActivationPolicy("accessory");
app.on("window-all-closed", () => {});

void main().catch(async (error) => {
  await writeFile(reportPath, JSON.stringify({ status: "failed", desktop, cases, reason: redactText(String(error)) }));
  app.exit(1);
});

async function main(): Promise<void> {
  await mkdir(root, { recursive: true });
  await app.whenReady();
  const started = performance.now();
  if (desktop) {
    window = new BrowserWindow({
      show: false,
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false },
    });
    await window.loadURL("data:text/html,<title>Desktop fixture</title>");
  }
  host = new BrowserHost(window, join(root, "downloads"), join(root, "browser.json"));
  assert.equal(BrowserWindow.getAllWindows().length, desktop ? 1 : 0);
  assert.equal(BaseWindow.getAllWindows().length, desktop ? 1 : 0);
  cases.push("no-browser-window-created-by-browser-host");
  const idle = {
    setupMs: performance.now() - started,
    mainRss: process.memoryUsage().rss,
    webContents: webContents.getAllWebContents().length,
    processes: app.getAppMetrics().map(({ type, memory }) => ({ type, workingSetSize: memory.workingSetSize })),
  };
  try {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    const address = server.address();
    assert(address && typeof address === "object");
    const url = `http://127.0.0.1:${address.port}/`;
    const first = await runCauseEffect(host.open(url, "fixture-thread", "fixture-agent"));
    const snapshot = await runCauseEffect(host.snapshot(first.id));
    assert.equal(snapshot.title, "Headless fixture");
    cases.push("agent-browser-loads-and-reads-page");
    const contents = webContents.getAllWebContents().find((item) => item.getURL() === url);
    assert(contents);
    assert("getLastWebPreferences" in contents && typeof contents.getLastWebPreferences === "function");
    z.object({
      sandbox: z.literal(true),
      contextIsolation: z.literal(true),
      nodeIntegration: z.literal(false),
    }).parse(contents.getLastWebPreferences());
    cases.push("agent-browser-keeps-renderer-isolation");
    assert.match(await runCauseEffect(host.screenshot(first.id)), /^data:image\//u);
    cases.push("agent-browser-captures-page");
    const owner = BaseWindow.getAllWindows().find((candidate) => candidate.contentView.children.length > 0);
    assert(owner);
    assert.equal(BrowserWindow.getAllWindows().length, desktop ? 1 : 0);
    if (!desktop) assert.equal(owner.isFocusable(), false);
    cases.push("browser-uses-native-parent-without-extra-renderer");
    const second = await runCauseEffect(host.open(`${url}?second`, "fixture-thread", "fixture-agent"));
    if (!desktop) assert.equal(BaseWindow.getAllWindows().length, 1);
    cases.push("browser-tabs-reuse-background-window");
    await runCauseEffect(host.close(first.id));
    assert.equal((await runCauseEffect(host.snapshot(second.id))).title, "Headless fixture");
    cases.push("closing-one-tab-keeps-other-tab-alive");
    await runCauseEffect(host.destroy());
    await runCauseEffect(host.destroy());
    assert.equal(host.listTabs().length, 0);
    assert.equal(BaseWindow.getAllWindows().length, desktop ? 1 : 0);
    assert(contents.isDestroyed());
    cases.push("stop-closes-tabs-and-owned-background-window-idempotently");
    await writeFile(reportPath, JSON.stringify({ status: "passed", desktop, cases, idle }, null, 2));
  } finally {
    if (host) await runCauseEffect(host.destroy());
    if (window && !window.isDestroyed()) window.destroy();
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
  app.exit(0);
}
