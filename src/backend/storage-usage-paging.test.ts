import { DatabaseSync } from "node:sqlite";
import { Effect } from "effect";
import { describe, expect, it, vi } from "vitest";
import { storageThreadSizePage } from "./database/storage-usage-queries";
import { StorageUsageScanner } from "./storage-usage";

function fixture() {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE projection_threads(thread_id TEXT PRIMARY KEY, agent_id TEXT, title TEXT)");
  db.exec("CREATE TABLE projection_channel_contexts(thread_id TEXT)");
  db.exec(
    "CREATE TABLE projection_thread_messages(thread_id TEXT, message_id TEXT, message_json TEXT, PRIMARY KEY(thread_id,message_id))",
  );
  db.exec(
    "CREATE TABLE projection_attachments(attachment_id TEXT PRIMARY KEY, owner_kind TEXT, owner_id TEXT, created_at TEXT)",
  );
  db.exec("INSERT INTO projection_threads VALUES('chat','agent','Long chat')");
  const body = JSON.stringify({ text: "Tiếng Việt 😀".repeat(32) });
  const insert = db.prepare("INSERT INTO projection_thread_messages VALUES('chat',?,?)");
  for (let index = 0; index < 1501; index++) insert.run(String(index).padStart(6, "0"), body);
  const scanner = new StorageUsageScanner({
    database: () => db,
    roots: { database: "missing.db", downloads: "missing", data: "missing", caches: [], logs: [], runtimes: null },
    mailbox: { listStoredFiles: () => [], deleteStoredFile: () => Effect.void },
    agents: () => [],
  });
  return { db, scanner, bytes: Buffer.byteLength(body) * 1501 };
}

describe("storage message size pages", () => {
  it("counts every UTF-8 byte once across keyset pages and handles an empty thread", () => {
    const { db, bytes } = fixture();
    try {
      let nextId: string | null = null;
      let total = 0;
      let messages = 0;
      let pages = 0;
      do {
        const page = storageThreadSizePage(db, "chat", nextId);
        expect(page.messageCount).toBeLessThanOrEqual(500);
        total += page.bytes;
        messages += page.messageCount;
        nextId = page.nextId;
        pages++;
      } while (nextId !== null);
      expect({ total, messages, pages }).toEqual({ total: bytes, messages: 1501, pages: 4 });
      expect(storageThreadSizePage(db, "empty", null)).toEqual({ bytes: 0, messageCount: 0, nextId: null });
      expect(storageThreadSizePage(db, "chat", "001500")).toEqual({ bytes: 0, messageCount: 0, nextId: null });
    } finally {
      db.close();
    }
  });

  it("yields between pages and keeps the conversation size", async () => {
    const { db, scanner, bytes } = fixture();
    const prepare = db.prepare.bind(db);
    let tick = 0;
    let active = true;
    const ticks: number[] = [];
    const pulse = () => {
      if (active) {
        tick++;
        setImmediate(pulse);
      }
    };
    setImmediate(pulse);
    vi.spyOn(db, "prepare").mockImplementation((sql) => {
      if (sql.includes("octet_length")) ticks.push(tick);
      return prepare(sql);
    });
    try {
      const result = await Effect.runPromise(scanner.scan({ scope: "conversation", conversationId: "chat" }));
      expect(result.usage.conversations[0]?.bytes).toBe(bytes);
      expect(ticks).toHaveLength(4);
      expect(new Set(ticks).size).toBe(4);
    } finally {
      active = false;
      vi.restoreAllMocks();
      db.close();
    }
  });

  it("stops scanning after cancellation without changing rows", async () => {
    const { db, scanner } = fixture();
    const prepare = db.prepare.bind(db);
    const controller = new AbortController();
    let pages = 0;
    vi.spyOn(db, "prepare").mockImplementation((sql) => {
      if (sql.includes("octet_length") && ++pages === 1) setImmediate(() => controller.abort());
      return prepare(sql);
    });
    try {
      await expect(
        Effect.runPromise(scanner.scan({ scope: "conversation", conversationId: "chat" }), {
          signal: controller.signal,
        }),
      ).rejects.toBeDefined();
      expect(pages).toBe(1);
      expect(db.prepare("SELECT count(*) AS n FROM projection_thread_messages").get()?.n).toBe(1501);
    } finally {
      vi.restoreAllMocks();
      db.close();
    }
  });
});
