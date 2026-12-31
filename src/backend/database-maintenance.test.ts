import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { afterEach, beforeEach, expect, it } from "vitest";
import { DatabaseCore } from "./database/database-core";
import { ProviderHistoryStore } from "./database/provider-history-store";
import {
  FIRST_RETENTION_PRUNE_CURSOR,
  pruneDatabaseRetentionBatch,
  type RetentionPruneCursor,
} from "./database/retention-pruner";

let directory: string;
let core: DatabaseCore;
let history: ProviderHistoryStore;

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "boco-maintenance-"));
  core = new DatabaseCore({ userDataPath: directory });
  await Effect.runPromise(core.initialize());
  history = new ProviderHistoryStore({ core });
  core.connection
    .prepare(`INSERT INTO projection_threads
    (thread_id, agent_id, title, created_at, updated_at, last_event_sequence)
    VALUES ('thread', 'agent', 'History', '2026-01-01', '2026-01-01', 1)`)
    .run();
});

afterEach(async () => {
  core?.close();
  if (directory) await rm(directory, { recursive: true, force: true });
});

function stage(sessionId: string, provider: string, count: number, complete = true, imported = true) {
  history.ensureImport({ sessionId, threadId: "thread", provider, externalSessionId: sessionId });
  const items = Array.from({ length: count }, (_, index) => ({
    type: "agentMessage" as const,
    id: `item-${index}`,
    text: `${index} ${"界".repeat(128)}`,
  }));
  history.stageProviderHistoryFragment({
    sessionId,
    fragment: { turnId: "turn", startedAt: 1, status: "completed", itemOffset: 0, complete, items },
  });
  if (imported) history.markTurnImported(sessionId, "turn");
  return items;
}

function rows(sessionId: string) {
  return core.connection
    .prepare(`SELECT item_key, item_index, item_json, imported
    FROM provider_history_staging WHERE session_id = ? ORDER BY item_index, item_key`)
    .all(sessionId);
}

it("resumes bounded turn compaction without losing keys and preserves replayed items", () => {
  const items = stage("large", "codex", 700);
  const before = rows("large");
  let cursor = history.compactImportedTurn("large", "turn");
  expect(cursor).not.toBeNull();
  const compacted = () => rows("large").filter((row) => String(row.item_json).startsWith('"sha256:')).length;
  expect(compacted()).toBeGreaterThan(0);
  expect(compacted()).toBeLessThan(700);
  let steps = 1;
  while (cursor) {
    expect(steps++).toBeLessThan(750);
    cursor = history.compactImportedTurn("large", "turn", cursor);
  }
  const after = rows("large");
  expect(compacted()).toBe(700);
  expect(after.map(({ item_key, item_index }) => ({ item_key, item_index }))).toEqual(
    before.map(({ item_key, item_index }) => ({ item_key, item_index })),
  );
  expect(after.every((row) => row.imported === 1)).toBe(true);
  const replay = history.stageProviderHistoryFragment({
    sessionId: "large",
    fragment: { turnId: "turn", startedAt: 1, status: "completed", itemOffset: 0, complete: true, items },
  });
  expect(replay.turnImported).toBe(true);
  expect(replay.rewroteItems).toBe(false);
  expect(rows("large")).toEqual(after);
});

it("global compaction preserves incomplete, unimported and other-provider items", () => {
  stage("incomplete", "codex", 2, false);
  stage("unimported", "claude", 2, true, false);
  stage("other", "opencode", 2);
  stage("ready", "claude", 600);
  const protectedRows = ["incomplete", "unimported", "other"].map(rows);
  let cursor = 0;
  let steps = 0;
  for (;;) {
    expect(steps++).toBeLessThan(650);
    const batch = history.compactImportedItems(cursor);
    expect(batch.rows).toBeLessThanOrEqual(256);
    if (batch.lastRowId === null) break;
    expect(batch.lastRowId).toBeGreaterThan(cursor);
    cursor = batch.lastRowId;
  }
  expect(["incomplete", "unimported", "other"].map(rows)).toEqual(protectedRows);
  expect(rows("ready")).toHaveLength(600);
  expect(rows("ready").every((row) => String(row.item_json).startsWith('"sha256:'))).toBe(true);
});

it("retains the latest 500 activities, recent older activity and current sync changes", () => {
  const activity = core.connection.prepare(`INSERT INTO projection_thread_activities
    (activity_id, thread_id, turn_id, activity_type, payload_json, created_at, last_event_sequence)
    VALUES (?, 'thread', NULL, 'status', '{}', ?, ?)`);
  const recent = new Date().toISOString();
  for (let index = 1; index <= 1_200; index += 1) {
    activity.run(`activity-${index}`, index === 1 ? recent : "2000-01-01", index);
  }
  const change = core.connection.prepare(`INSERT INTO sync_message_changes(scope, owner_id, message_id, deleted)
    VALUES ('thread', 'thread', ?, ?)`);
  for (let index = 1; index <= 1_100; index += 1) change.run(`message-${index}`, index === 1 ? 0 : 1);
  let cursor: RetentionPruneCursor | null = FIRST_RETENTION_PRUNE_CURSOR;
  let removed = 0;
  let steps = 0;
  while (cursor) {
    expect(steps++).toBeLessThan(1_500);
    const batch = pruneDatabaseRetentionBatch(core, cursor);
    removed += batch.threadActivitiesRemoved;
    cursor = batch.next;
  }
  expect(removed).toBe(699);
  const remaining = core.connection
    .prepare("SELECT last_event_sequence AS sequence FROM projection_thread_activities ORDER BY last_event_sequence")
    .all();
  expect(remaining.map((row) => row.sequence)).toEqual([1, ...Array.from({ length: 500 }, (_, index) => index + 701)]);
  const changes = core.connection.prepare("SELECT sequence, deleted FROM sync_message_changes ORDER BY sequence").all();
  expect(changes[0]).toEqual({ sequence: 1, deleted: 0 });
  expect(changes.slice(1).map((row) => row.sequence)).toEqual(Array.from({ length: 1_002 }, (_, index) => index + 99));
  expect(core.connection.prepare("PRAGMA integrity_check").get()).toEqual({ integrity_check: "ok" });
});
