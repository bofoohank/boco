import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { sourceText } from "@openbot/i18n/source";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { decodeModelListResponse } from "../src/backend/protocol";
import { requireProviderDriver } from "../src/backend/provider-drivers";

const driver = requireProviderDriver("acp");
const cli = await runCauseEffect(driver.resolveCli());
const command = join(tmpdir(), `boco-missing-${randomUUID()}`);
const client = driver.createClient(cli, 5_000, {
  apiKey: () => null,
  customProviders: () => [],
  mcpServers: () => [],
  customAgents: () => [
    {
      id: "missing-program",
      name: "Missing test agent",
      command,
      args: [],
      env: [],
      usagePrompt: null,
    },
  ],
});
const diagnostics: string[] = [];
client.on("diagnostic", (message) => diagnostics.push(message));
try {
  client.start();
  await runCauseEffect(client.request("model/list", {}, decodeModelListResponse));
  await runCauseEffect(client.request("model/list", {}, decodeModelListResponse));
  assert.deepEqual(diagnostics, [
    sourceText("error.provider.customAgentProgramMissing", { agent: "Missing test agent" }),
  ]);
  process.stdout.write("Passed: a missing custom agent program gives one actionable diagnostic across refreshes.\n");
} finally {
  await runCauseEffect(client.stop());
}
