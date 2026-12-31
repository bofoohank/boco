import assert from "node:assert/strict";
import type { SyncLogReference, SyncLogRow } from "@openbot/contracts/team-protocol/sync-v1";
import { createSyncClient } from "@openbot/team-client/sync-client";
import { RemoteServerSync } from "../src/main/remote-server-sync";

const errors: unknown[] = [];
const client = createSyncClient({ send: async () => {}, onError: (error) => errors.push(error) });
const sync = new RemoteServerSync({
  supports: () => true,
  send: async () => {},
  onChanged: () => {},
  focused: () => true,
});
const scope = "fixture";
const agentId = "agent-fixture";
const message = (id: string, text: unknown, replyToMessageId?: string) => ({
  id,
  author: "assistant",
  text,
  turnId: "turn-fixture",
  createdAt: "2026-12-01T00:00:00.000Z",
  status: "completed",
  ...(replyToMessageId ? { replyToMessageId } : {}),
});
const row = (id: string, text: unknown, reply?: string): SyncLogRow => ({
  key: id,
  order: id,
  value: message(id, text, reply),
});
const reference = (id: string, text: unknown): SyncLogReference => ({ key: id, value: message(id, text) });
let revision = 0;
let stale = 0;
sync.agentPages.onStale(() => {
  stale += 1;
});
sync.agentPages.open(
  scope,
  client,
  () => {},
  () => true,
);
sync.agentPages.latest(scope, agentId);
client.resubscribe();
async function receive(rows: SyncLogRow[], references: SyncLogReference[] = [], reset = false) {
  revision += 1;
  client.receive({
    type: "sync-log-changes",
    log: `agent-messages.v1:${agentId}`,
    rows,
    references,
    deletes: [],
    cursor: `cursor${revision}`,
    reset,
    olderCursor: null,
    synced: true,
    meta: {
      agentId,
      threadId: "thread-fixture",
      activeTurnId: null,
      revision,
      messageCount: 2,
      oldestAt: "2026-12-01T00:00:00.000Z",
      historyExtent: true,
    },
  });
  await Promise.resolve();
}
try {
  await receive([row("a", "first"), row("b", "second", "r")], [reference("r", "reply target")], true);
  const first = sync.agentPages.latest(scope, agentId);
  assert.ok(first);
  assert.deepEqual(
    first.messages.map((entry) => entry.text),
    ["first", "second"],
  );
  assert.equal(first.references?.r?.text, "reply target");
  await receive([row("a", 42)]);
  assert.equal(sync.agentPages.latest(scope, agentId), null);
  assert.equal(stale, 1);
  await receive([row("a", "fixed")]);
  assert.equal(sync.agentPages.latest(scope, agentId)?.messages[0]?.text, "fixed");
  await receive([], [reference("r", 42)]);
  assert.equal(sync.agentPages.latest(scope, agentId), null);
  assert.equal(stale, 2);
  await receive([], [reference("r", "recovered target")]);
  assert.equal(sync.agentPages.latest(scope, agentId)?.references?.r?.text, "recovered target");
  await receive([], [reference("unused", 42)]);
  assert.ok(sync.agentPages.latest(scope, agentId));
  assert.equal(errors.length, 0);
  await receive([{ key: "a", order: "a", value: message("wrong", "mismatched") }]);
  assert.equal(sync.agentPages.latest(scope, agentId), null);
  assert.equal(errors.length, 1);
  process.stdout.write(`${JSON.stringify({ passed: true, checks: 7, stale })}\n`);
} finally {
  sync.agentPages.close(scope);
  client.dispose();
}
