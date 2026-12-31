import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  type ContextUsageView,
  compactsAutomatically,
  contextMeterLevel,
} from "../apps/mobile/src/features/chat/model/context-usage";
import { customAgentFlavor } from "../src/backend/acp-flavor";
import { isNoUpdateToolCall } from "../src/backend/agent/routine-quiet-runs";
import { openBotTool } from "../src/backend/agent/thread-items";
import { claudePreparedCompactionTail } from "../src/backend/claude-prepared-compaction";
import { openCodeGoKeyPlugin, openCodeKeepsOwnGoKey } from "../src/backend/opencode-go-key-plugin";
import { piMcpServerName } from "../src/backend/pi-mcp-names";
import { bridgedToolName } from "../src/backend/protocol";

const mobileContext: ContextUsageView = {
  usedTokens: 400_000,
  windowTokens: 1_000_000,
  autoCompactAt: 0.8,
  nativeManaged: false,
  estimated: false,
  sizeUnknown: false,
  compacting: false,
  lastCompaction: null,
  lastCompactionFellShort: false,
  categories: [],
};
assert.equal(contextMeterLevel(mobileContext), "quiet");
assert.equal(contextMeterLevel({ ...mobileContext, usedTokens: 710_000 }), "warning");
assert.equal(compactsAutomatically(mobileContext), true);
assert.equal(compactsAutomatically({ ...mobileContext, lastCompactionFellShort: true }), false);
assert.equal(contextMeterLevel({ ...mobileContext, autoCompactAt: null, usedTokens: 910_000 }), "danger");

const name = (tool: string) => `mcp__${piMcpServerName("local", "openbot")}__${tool}`;
assert.equal(isNoUpdateToolCall({ type: "dynamicToolCall", tool: name("routine_no_update") }), true);
assert.equal(isNoUpdateToolCall({ type: "dynamicToolCall", tool: "mcp__other__routine_no_update" }), false);
assert.equal(openBotTool({ type: "dynamicToolCall", tool: name("memory_search") }), "memory_search");
assert.equal(
  bridgedToolName({ type: "dynamicToolCall", tool: name("tool_call"), arguments: { name: "openbot.memory_search" } }),
  "openbot.memory_search",
);

const jsonl = (entries: unknown[]) => entries.map((entry) => JSON.stringify(entry)).join("\n");
const usage = { input_tokens: 900, cache_creation_input_tokens: 200, cache_read_input_tokens: 500, output_tokens: 100 };
const original = {
  type: "assistant",
  uuid: "after",
  parentUuid: "cut",
  sessionId: "source",
  message: { role: "assistant", content: "kept reply", usage: { ...usage, service_tier: "standard" } },
};
const lines = claudePreparedCompactionTail({
  source: jsonl([{ type: "user", uuid: "cut", parentUuid: null, sessionId: "source" }, original]),
  copy: jsonl([
    { type: "user", uuid: "copied-cut", parentUuid: null },
    { type: "system", uuid: "boundary", subtype: "compact_boundary", parentUuid: "copied-cut" },
    { type: "user", uuid: "summary", parentUuid: "boundary", isCompactSummary: true },
  ]),
  sourceSessionId: "source",
  copySessionId: "copy",
  cutPoint: "cut",
  copiedCut: "copied-cut",
  newUuid: () => "copied-after",
});
assert.ok(lines);
const copied = JSON.parse(lines[0] ?? "null");
assert.equal(copied.message.content, "kept reply");
assert.equal(copied.parentUuid, "summary");
assert.equal(copied.forkedFrom.messageUuid, "after");
assert.equal(copied.message.usage.service_tier, "standard");
for (const key of Object.keys(usage)) assert.equal(copied.message.usage[key], 0);
assert.equal(original.message.usage.input_tokens, 900);

const notices = [
  [
    "No response was returned because static system messages and tool definitions exceed this model's context budget.",
    "context_too_long",
  ],
  [
    "That content did not pass our automated check. Try asking again — a small rephrase usually helps.",
    "content_blocked",
  ],
] as const;
for (const agent of ["other-agent", "omp", "hermes", "copilot"]) {
  const flavor = customAgentFlavor(agent);
  assert.ok(flavor.failureFromReply);
  for (const [text, cause] of notices) {
    assert.equal(flavor.failureFromReply(text, {}, (value) => value)?.causeCode, cause);
    assert.equal(
      flavor.failureFromReply(`The provider said: ${text}`, {}, (value) => value),
      null,
    );
    assert.equal(flavor.failureFromReply(text, {}, () => "redacted")?.message, "redacted");
  }
}

interface PluginProvider {
  integrationID?: string;
}

const root = await mkdtemp(join(tmpdir(), "boco-go-key-plugin-"));
try {
  assert.equal(openCodeKeepsOwnGoKey("1.9.0"), false);
  assert.equal(openCodeKeepsOwnGoKey("2.4.3"), true);
  assert.equal(openCodeGoKeyPlugin(root, "1.9.0"), null);
  const pluginUrl = openCodeGoKeyPlugin(root, "2.4.3");
  assert.ok(pluginUrl);
  const folder = fileURLToPath(pluginUrl);
  const plugin = (await import(join(folder, "index.js"))).default;
  const goProvider: PluginProvider = {};
  const providers = new Map([
    ["opencode-go", goProvider],
    ["other", {}],
  ]);
  await plugin.setup({
    provider: {
      transform: (change: (value: unknown) => void) =>
        change({
          get: (key: string) => providers.get(key),
          update: (key: string, update: (value: PluginProvider) => void) => update(providers.get(key) ?? {}),
        }),
    },
  });
  assert.equal(goProvider.integrationID, "openbot-go-key");
  assert.deepEqual(providers.get("other"), {});
  assert.equal((await readFile(join(folder, "index.js"), "utf8")).includes("apiKey"), false);
} finally {
  await rm(root, { recursive: true, force: true });
}
process.stdout.write("Passed Pi tool names, Claude compaction, ACP no-work notices and OpenCode key plugin checks.\n");
