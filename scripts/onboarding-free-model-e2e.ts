import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, resolve } from "node:path";
import { OPENCODE_RECOMMENDED_FREE_MODELS } from "@openbot/contracts/agent-providers";
import { type ClientAgentModelOption, isClientAgentModelOption } from "@openbot/contracts/ipc";
import { waitForSetupFreeModel } from "../src/renderer/src/features/onboarding/setup-free-model";

const output = resolve(import.meta.dirname, "../.boco-build/onboarding-free-model-e2e/report.json");
const id = OPENCODE_RECOMMENDED_FREE_MODELS[0];
assert(id, "The catalog must have a recommended free model.");
const model: ClientAgentModelOption = {
  provider: "opencode",
  id,
  name: "Free model",
  description: "Local catalog fixture",
  defaultReasoningEffort: "medium",
  supportedReasoningEfforts: ["medium"],
};
const reads = new Map<string, number>();
const server = createServer((request, response) => {
  const route = request.url ?? "/";
  const count = (reads.get(route) ?? 0) + 1;
  reads.set(route, count);
  response.setHeader("Content-Type", "application/json");
  if (route === "/unavailable") {
    response.writeHead(503);
    response.end("[]");
    return;
  }
  const models =
    route === "/delayed"
      ? [count === 1 ? { ...model, listing: "kept" } : model]
      : route === "/paid"
        ? [{ ...model, id: "opencode/paid", name: "Paid model" }]
        : [];
  response.end(JSON.stringify(models));
});
const report: { passed: boolean; cases: string[]; reads: Record<string, number>; error?: string } = {
  passed: false,
  cases: [],
  reads: {},
};
try {
  await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
  const address = server.address();
  assert(address && typeof address !== "string");
  const catalog = (route: string) => async () => {
    const response = await fetch(`http://127.0.0.1:${address.port}${route}`);
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    const value = await response.json();
    assert(Array.isArray(value) && value.every(isClientAgentModelOption));
    return value;
  };
  assert.equal(await waitForSetupFreeModel(catalog("/delayed")), id);
  assert.equal(reads.get("/delayed"), 2);
  report.cases.push("Wait for the loopback catalog and ignore an unavailable saved model.");
  assert.equal(await waitForSetupFreeModel(catalog("/paid")), null);
  report.cases.push("Do not select a paid model for free setup.");
  await assert.rejects(waitForSetupFreeModel(catalog("/unavailable")), /503/u);
  assert.equal(reads.get("/unavailable"), 1);
  report.cases.push("Keep a catalog transport failure available to the setup error handler.");
  assert.equal(await waitForSetupFreeModel(catalog("/empty")), null);
  report.cases.push("Return no model when the real empty-catalog deadline ends.");
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? error.message : String(error);
  process.exitCode = 1;
} finally {
  server.closeAllConnections();
  await new Promise<void>((done) => server.close(() => done()));
  report.reads = Object.fromEntries(reads);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
