import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { Options } from "@anthropic-ai/claude-agent-sdk";
import type { McpServerConfig } from "@openbot/contracts/ipc";
import { ClaudeAgentClient } from "../src/backend/claude-client";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { getString } from "../src/backend/protocol";

const root = await mkdtemp(join(tmpdir(), "boco-claude-pending-mcp-"));
const out = resolve(import.meta.dirname, "../.boco-build/claude-pending-mcp-e2e");
const server: McpServerConfig = {
  id: "pending-fixture",
  name: "pending-fixture",
  transport: "http",
  enabled: true,
  command: "",
  args: [],
  env: [],
  envPassthrough: [],
  workingDirectory: "",
  url: "http://127.0.0.1:1/mcp",
  headers: [],
};
const checks: string[] = [];
for (const finalStatus of ["failed", "connected"] as const) {
  let options: Options | undefined;
  let close = () => {};
  let reads = 0;
  const updates: unknown[] = [];
  const client = new ClaudeAgentClient(
    { executable: "unused-fake-claude", version: "2.1.346" },
    (params) => {
      options = params.options;
      return {
        async *[Symbol.asyncIterator]() {
          yield { type: "system", subtype: "init", mcp_servers: [{ name: server.name, status: "pending" }] };
          await new Promise<void>((done) => {
            close = done;
          });
        },
        interrupt: async () => undefined,
        supportedModels: async () => [],
        setModel: async () => undefined,
        setPermissionMode: async () => undefined,
        applyFlagSettings: async () => undefined,
        mcpServerStatus: async () => {
          reads += 1;
          return [
            {
              name: server.name,
              status: finalStatus,
              error: finalStatus === "failed" ? "fixture startup failure" : "",
            },
          ];
        },
        close: () => close(),
      };
    },
    undefined,
    10_000,
    () => [server],
  );
  client.on("notification", (message) => {
    if (message.method === "mcpServer/startupStatus/updated") updates.push(message.params);
  });
  client.start();
  try {
    await runCauseEffect(client.request("thread/start", { cwd: root, model: "claude-haiku-5-5" }, (value) => value));
    assert.equal(options?.env?.CLAUDE_CODE_MCP_STARTUP_WAIT_MS, "5000");
    assert.equal(options?.env?.MCP_CONNECTION_NONBLOCKING, undefined);
    const deadline = Date.now() + 8_000;
    while (reads === 0 && Date.now() < deadline) await new Promise((done) => setTimeout(done, 10));
    assert.ok(reads > 0, "Pending MCP status must be checked after init.");
    if (finalStatus === "failed") {
      assert.ok(
        updates.some(
          (row) => getString(row, "name") === server.name && getString(row, "error") === "fixture startup failure",
        ),
      );
    } else assert.equal(updates.length, 0);
    const settled = reads;
    await new Promise((done) => setTimeout(done, 5_100));
    assert.equal(reads, settled, "A settled MCP server must stop the pending poll.");
    checks.push(`${finalStatus}: startup wait, pending status, notification and poll cleanup`);
  } finally {
    await runCauseEffect(client.stop());
  }
}
await rm(root, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
process.stdout.write(`${JSON.stringify({ passed: true, checks })}\n`);
