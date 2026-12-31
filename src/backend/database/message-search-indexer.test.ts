// @vitest-environment node

import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { expect, it } from "vitest";
import { migrateOpenBotDatabase } from "../openbot-database-schema";
import { MessageSearchIndexer } from "./message-search-indexer";

it("drains a saved search queue across a close and restart and indexes later changes", async () => {
  const root = await mkdtemp(join(tmpdir(), "boco-search-worker-"));
  const path = join(root, "openbot.db");
  let db = new DatabaseSync(path);
  let worker: MessageSearchIndexer | undefined;
  try {
    db.exec("PRAGMA journal_mode = WAL");
    migrateOpenBotDatabase(db);
    db.exec(`INSERT INTO projection_threads
      (thread_id, agent_id, title, active_turn_id, created_at, updated_at, last_event_sequence)
      VALUES ('fixture', 'fixture', '', NULL, '2026-01-01', '2026-01-01', 1)`);
    const add = db.prepare(`INSERT INTO projection_thread_messages
      (thread_id, message_id, turn_id, author, status, item_type, created_at, ordinal, message_json, last_event_sequence)
      VALUES ('fixture', ?, NULL, 'assistant', 'completed', NULL, '2026-01-01', ?, ?, 1)`);
    for (let n = 0; n < 200; n++) add.run(`message-${n}`, n, JSON.stringify({ text: `quokka ${n}` }));
    worker = new MessageSearchIndexer({ path, connection: db });
    worker.close();
    db.close();
    db = new DatabaseSync(path);
    worker = new MessageSearchIndexer({ path, connection: db });
    await worker.idle();
    const hits = (word: string) =>
      db.prepare("SELECT COUNT(*) AS n FROM thread_message_search WHERE text MATCH ?").get(word)?.n;
    expect(hits("quokka")).toBe(200);
    expect(db.prepare("SELECT COUNT(*) AS n FROM thread_message_search_pending").get()?.n).toBe(0);
    db.exec(`UPDATE projection_thread_messages SET message_json = '{"text":"wombat"}' WHERE message_id = 'message-0'`);
    worker.noteCommit();
    await worker.idle();
    expect(hits("wombat")).toBe(1);
    expect(hits("quokka")).toBe(199);
    db.exec("DELETE FROM projection_thread_messages WHERE message_id = 'message-0'");
    expect(hits("wombat")).toBe(0);
    worker.close();
    worker = undefined;
    db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
    db.exec("INSERT INTO thread_message_search(thread_message_search) VALUES ('integrity-check')");
  } finally {
    worker?.close();
    db.close();
    await rm(root, { recursive: true, force: true });
  }
});
