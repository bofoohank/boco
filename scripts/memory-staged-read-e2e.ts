import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AgentMemories } from "../src/backend/agent/agent-memories";
import { ConversationRuntime } from "../src/backend/agent/conversation-runtime";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const OUT = resolve(import.meta.dirname, "../.boco-build/memory-staged-read-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-memory-staged-"));
const database = new OpenBotDatabase(join(root, "data"));
const store = new AgentStore(join(root, "data"), join(root, "home"), database);
const conversation = new ConversationRuntime(
  store,
  () => undefined,
  () => store.list(),
);
const errors: unknown[] = [];
const options = {
  store,
  conversation,
  emit: () => undefined,
  emitError: (_code: string, error: unknown) => errors.push(error),
};
let memories = new AgentMemories(options);
const report: { passed: boolean; checks: string[]; error?: string } = { passed: false, checks: [] };
let callId = 0;

try {
  await runCauseEffect(store.initialize());
  const agent = await runCauseEffect(
    store.createAgent({
      name: "Memory reader",
      description: "Checks staged memory reads.",
      avatarSeed: "memory-reader",
      avatarHue: null,
    }),
  );
  const call = (tool: string, args: unknown, turnId: string, running = true) => {
    const result = memories.handleTool(
      { threadId: "fixture-thread", turnId, callId: `call-${++callId}`, namespace: "openbot", tool, arguments: args },
      agent.id,
      undefined,
      running,
    );
    assert.ok(result?.success, JSON.stringify(result));
    const text = result.contentItems[0]?.text;
    assert.ok(text);
    return { text, value: JSON.parse(text) };
  };
  const staged = (tool: string, args: unknown, turnId: string) => {
    const result = call(tool, args, turnId);
    assert.equal(result.value.status, "staged");
    assert.match(result.value.takesEffect ?? "", /Only if this turn completes/);
    assert.match(result.value.takesEffect, /list_memories and search_memories show only saved memories/);
    assert.match(result.value.takesEffect, /Do not repeat this same call/);
    return result.value;
  };
  const fact = "The user works in Helsinki.";
  staged("remember", { text: fact }, "save");
  assert.deepEqual(memories.list(agent.id), []);
  assert.ok(!call("list_memories", {}, "save").text.includes(fact));
  assert.ok(!call("search_memories", { query: "Helsinki" }, "save").text.includes(fact));
  report.checks.push("A staged save explains why list and search do not show it in this turn.");

  memories.finishTurn("save", "completed");
  assert.equal(memories.list(agent.id)[0]?.text, fact);
  assert.ok(call("search_memories", { query: "Helsinki" }, "next").text.includes(fact));
  report.checks.push("A completed turn saves the fact and the next search finds it.");

  memories = new AgentMemories(options);
  const memoryId = memories.list(agent.id)[0]?.id;
  assert.ok(memoryId);
  report.checks.push("A new domain instance reads the saved fact from SQLite.");

  staged("remember", { memoryId, text: "The user works in Lisbon." }, "edit");
  assert.ok(call("list_memories", {}, "edit").text.includes(fact));
  memories.finishTurn("edit", "interrupted");
  assert.equal(memories.list(agent.id)[0]?.text, fact);
  report.checks.push("An interrupted edit keeps the saved fact.");

  staged("forget_memory", { memoryId }, "remove");
  assert.ok(call("list_memories", {}, "remove").text.includes(fact));
  memories.finishTurn("remove", "completed");
  assert.deepEqual(memories.list(agent.id), []);
  assert.ok(!call("search_memories", { query: "Helsinki" }, "later").text.includes(fact));
  report.checks.push("A staged removal explains the old read and removes the fact only after completion.");

  staged("remember", { text: fact }, "failed-save");
  memories.finishTurn("failed-save", "failed");
  assert.deepEqual(memories.list(agent.id), []);
  report.checks.push("A failed save keeps no fact.");

  const immediate = call("remember", { text: fact }, "immediate", false).value;
  assert.equal(immediate.status, "saved");
  assert.equal(immediate.takesEffect, undefined);
  assert.equal(memories.list(agent.id)[0]?.text, fact);
  report.checks.push("A call outside a running turn saves now and has no staged guidance.");
  assert.deepEqual(errors, []);
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? error.message : String(error);
  process.exitCode = 1;
} finally {
  database.close();
  await rm(root, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  const text = `${JSON.stringify(report, null, 2)}\n`;
  await writeFile(join(OUT, "report.json"), text);
  process.stdout.write(text);
}
