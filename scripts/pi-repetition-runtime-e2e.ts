import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { savedCustomModelId } from "@openbot/contracts/ipc";
import { resolvePiCli } from "../src/backend/cli";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { requireProviderDriver } from "../src/backend/provider-drivers";
import { runTurn, startThread, stopClients } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-pi-repeat-"));
let repeating = true;
let disconnected = false;
const server = createServer(async (request, response) => {
  for await (const _part of request) {
  }
  response.writeHead(200, { "content-type": "text/event-stream" });
  const chunk = (content: string | null) =>
    `data: ${JSON.stringify({
      id: "repeat-test",
      object: "chat.completion.chunk",
      created: 0,
      model: "repeat",
      choices: [
        { index: 0, delta: content === null ? {} : { content }, finish_reason: content === null ? "stop" : null },
      ],
    })}\n\n`;
  if (!repeating) {
    response.end(`${chunk("Recovered normally.")}${chunk(null)}data: [DONE]\n\n`);
    return;
  }
  const timer = setInterval(() => response.write(chunk("Repeated output. ".repeat(100))), 10);
  response.on("close", () => {
    clearInterval(timer);
    disconnected = true;
  });
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
assert.ok(address && typeof address !== "string");
const endpoint = {
  id: "repeat-test",
  name: "Repeat test",
  baseUrl: `http://127.0.0.1:${address.port}/v1`,
  apiKey: "fixture-key",
  headers: [],
  harness: "pi" as const,
  models: [{ id: "repeat", name: "Repeat", contextWindow: 128000, maxOutput: 64000 }],
};
const cli = await runCauseEffect(
  resolvePiCli({
    bundledExecutable: resolve(".boco-build/0960-audit/batch28/runtime/extracted/pi/pi"),
  }),
);
assert.equal(cli.version, "1.1.0");
const client = requireProviderDriver("pi").createClient(cli, 10000, {
  apiKey: () => null,
  customProviders: () => [endpoint],
  mcpServers: () => [],
  providerStateDirectory: join(root, "state"),
});
const diagnostics: string[] = [];
client.on("diagnostic", (value) => diagnostics.push(value));
client.on("notification", (value) => {
  if (value.method.includes("error")) diagnostics.push(JSON.stringify(value));
});
try {
  client.start();
  const model = savedCustomModelId(endpoint.id, "pi", "repeat");
  const thread = await startThread(client, { cwd: root, model });
  const stopped = await runTurn(client, thread, { model, text: "Repeat", timeoutMs: 15000 });
  assert.equal(stopped.status, "failed");
  assert.match(diagnostics.join("\n"), /repeated|lặp/i, JSON.stringify({ stopped, diagnostics }));
  await new Promise((done) => setTimeout(done, 100));
  assert.equal(disconnected, true);
  repeating = false;
  const next = await runTurn(client, thread, { model, text: "Continue", timeoutMs: 15000 });
  assert.equal(next.status, "completed");
  assert.match(next.reply, /Recovered normally/);
  process.stdout.write("PASS Pi 1.1.0 stops repeating output, aborts HTTP stream and continues the same thread.\n");
} finally {
  await stopClients([client]);
  server.closeAllConnections();
  await new Promise<void>((done) => server.close(() => done()));
  await rm(root, { recursive: true, force: true });
}
