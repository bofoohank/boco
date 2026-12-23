import assert from "node:assert/strict";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import { createServer, type ServerResponse } from "node:http";
import { join } from "node:path";
import { redactText } from "@openbot/logging";
import { app, BrowserWindow } from "electron";
import { BrowserHost } from "../src/backend/browser-host";
import { runCauseEffect } from "../src/backend/effect-boundary";

const [, , fixture, reportPath, runId] = process.argv;
assert(fixture && reportPath && runId, "Missing browser restore fixture arguments.");
void main(fixture, reportPath, runId).catch((error: unknown) => {
  process.stderr.write(`${redactText(String(error))}\n`);
  app.exit(1);
});

async function main(fixtureRoot: string, report: string, id: string): Promise<void> {
  app.setPath("userData", join(fixtureRoot, "profile"));
  app.setPath("sessionData", join(fixtureRoot, "session"));
  if (process.platform === "darwin") app.setActivationPolicy("accessory");

  let stallSavedPage = false;
  const stalledLoad = Promise.withResolvers<ServerResponse>();
  const server = createServer((request, response) => {
    if (stallSavedPage && request.url === "/saved") {
      stalledLoad.resolve(response);
      return;
    }
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    response.end("<!doctype html><title>Restore fixture</title><p>Restore fixture</p>");
  });

  let host: BrowserHost | undefined;
  let status = 0;
  try {
    const listening = once(server, "listening");
    server.listen(0, "127.0.0.1");
    await listening;
    const address = server.address();
    assert(address && typeof address !== "string");
    const url = `http://127.0.0.1:${address.port}`;
    await app.whenReady();

    const first = new BrowserHost(
      new BrowserWindow({ show: false }),
      join(fixtureRoot, "downloads"),
      join(fixtureRoot, "tabs.json"),
    );
    host = first;
    const tab = await runCauseEffect(first.open(`${url}/saved`, "thread-a", "agent-a"));
    await runCauseEffect(first.destroy());
    host = undefined;

    stallSavedPage = true;
    const second = new BrowserHost(
      new BrowserWindow({ show: false }),
      join(fixtureRoot, "downloads"),
      join(fixtureRoot, "tabs.json"),
    );
    host = second;
    await runCauseEffect(second.restore());
    assert(
      second.listTabs().some((candidate) => candidate.id === tab.id),
      "Saved tab did not return.",
    );
    const start = Date.now();
    await runCauseEffect(second.activate(tab.id));
    const response = await stalledLoad.promise;
    if (!response.destroyed) await once(response, "close");
    const snapshot = await runCauseEffect(second.snapshot(tab.id));
    assert.equal(snapshot.tabId, tab.id);
    assert.equal(second.listTabs().find((candidate) => candidate.id === tab.id)?.loading, false);
    const restoreMs = Date.now() - start;

    await runCauseEffect(second.loadUrl(tab.id, `${url}/after`));
    const after = await runCauseEffect(second.snapshot(tab.id));
    assert.equal(after.url, `${url}/after`);
    await writeFile(
      report,
      `${JSON.stringify({ runId: id, stoppedLoading: true, snapshotTaken: true, url: after.url, restoreMs }, null, 2)}\n`,
    );
  } catch (error) {
    process.stderr.write(`${redactText(String(error))}\n`);
    status = 1;
  } finally {
    server.closeAllConnections();
    server.close();
    if (host) await runCauseEffect(host.destroy());
    for (const window of BrowserWindow.getAllWindows()) window.destroy();
    app.exit(status);
  }
}
