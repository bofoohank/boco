import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const parse = JSON.parse;
const stringify = JSON.stringify;
const calls = { parse: 0, stringify: 0 };
let counting = false;
JSON.parse = (text, reviver) => {
  if (counting) calls.parse += 1;
  return parse(text, reviver);
};
JSON.stringify = (value, replacer, space) => {
  if (counting) calls.stringify += 1;
  return typeof replacer === "function" ? stringify(value, replacer, space) : stringify(value, replacer, space);
};
const { teamHttpCodec } = await import("@openbot/contracts/team-protocol/http-codecs");
const { hiddenAgentView, legacyProviderView } = await import("../src/main/team-api/provider-visibility");
const rows: { protocol: number; path: string; wire: string }[] = [];
const projections: { protocol: number; case: number; value: unknown }[] = [];
const options = {
  preserveSemanticTags: true,
  historyExtent: true,
  uiBlocks: true,
  subagents: true,
  promptMultiSelect: true,
  videoGeneration: true,
  memoryChanges: true,
  turnStartedAt: true,
  usageTertiary: true,
  usageGroups: true,
  usageReadFailed: true,
  usageReadFailedReason: true,
  agentPendingRuntime: true,
  agentSetupGuide: true,
  queueHold: true,
  queueHoldSignIn: true,
  queueWelcome: true,
};
const fixtures = resolve(import.meta.dirname, "../packages/contracts/src/team-protocol/fixtures/v8");
const cases: { path: string; value: unknown }[] = [];
for (const [path, file] of [
  ["/v1/agents", "host-http-response.json"],
  ["/v1/agents/status", "host-status-response.json"],
  ["/v1/agents/models", "host-models-response.json"],
] as const)
  cases.push({ path, value: parse(await readFile(resolve(fixtures, file), "utf8")) });
cases.push({
  path: "/v1/agents/agent-fixture/conversation-page",
  value: {
    agentId: "agent-fixture",
    threadId: "thread-fixture",
    activeTurnId: null,
    revision: 1,
    messages: Array.from({ length: 100 }, (_, index) => ({
      id: `m${index}`,
      author: "assistant",
      text: `reply ${index}`,
      turnId: "turn-fixture",
      createdAt: "2026-12-01T00:00:00.000Z",
      status: "completed",
      reactions: [],
      reaction: null,
    })),
    references: {},
    pageInfo: { hasOlder: false, olderCursor: null },
  },
});
try {
  for (const protocol of [8, 9, 10]) {
    const codec = teamHttpCodec(protocol);
    for (const entry of cases) {
      const before = stringify(entry.value);
      const wire = codec.encodeResponse("GET", entry.path, 200, entry.value, options);
      const responseValue = codec.encodeResponseValue?.("GET", entry.path, 200, entry.value, options) ?? parse(wire);
      assert.deepEqual(responseValue, parse(wire));
      assert.equal(stringify(entry.value), before);
      rows.push({ protocol, path: entry.path, wire });
      assert.throws(() => codec.encodeResponse("GET", entry.path, 200, { invalid: true }, options));
      if (codec.encodeResponseValue)
        assert.throws(() => codec.encodeResponseValue?.("GET", entry.path, 200, { invalid: true }, options));
    }
  }
  const hidden = new Set(["hidden"]);
  const values: unknown[] = [
    {
      agents: [
        { id: "hidden", provider: "codex" },
        { id: "visible", provider: "pi" },
      ],
      agentIds: ["hidden", "visible"],
      typingAgentId: "hidden",
      leadAgentId: "hidden",
      snapshot: { agentId: "hidden" },
    },
    {
      providers: [
        { id: "antigravity", state: "available" },
        { id: "codex", state: "available" },
      ],
      auth: { kind: "antigravity" },
      cliVersion: "fixture",
      message: "fixture",
    },
    {
      missing: undefined,
      nonfinite: Number.NaN,
      date: new Date("2026-12-01T00:00:00.000Z"),
      values: [undefined, Number.POSITIVE_INFINITY, null, () => 1],
    },
    { keyed: { toJSON: (key: string) => key }, values: [{ toJSON: (key: string) => key }, { toJSON: () => null }] },
  ];
  for (const protocol of [1, 4, 5, 6, 7, 8] as const) {
    for (const [index, value] of values.entries())
      projections.push({
        protocol,
        case: index,
        value: protocol === 1 ? legacyProviderView(value, hidden) : hiddenAgentView(value, hidden, protocol),
      });
    assert.throws(() =>
      protocol === 1 ? legacyProviderView({ value: 1n }, hidden) : hiddenAgentView({ value: 1n }, hidden, protocol),
    );
  }
  const page = cases.at(-1);
  assert.ok(page);
  counting = true;
  teamHttpCodec(10).encodeResponse("GET", page.path, 200, page.value, options);
  counting = false;
  process.stdout.write(`${stringify({ passed: true, rows, projections, calls })}\n`);
} finally {
  JSON.parse = parse;
  JSON.stringify = stringify;
}
