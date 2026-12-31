import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { afterEach, expect, it, vi } from "vitest";
import { REPLY_DELAYS_MS, RoutineStartRetry } from "./agent/routine-start-retry";
import { MailboxStore } from "./mailbox-store";
import { OpenBotDatabase } from "./openbot-database";

const cleanups: (() => Promise<void>)[] = [];
afterEach(async () => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  for (const cleanup of cleanups.splice(0)) await cleanup();
});
async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "boco-unread-reply-"));
  const database = new OpenBotDatabase(root);
  await Effect.runPromise(database.initialize());
  const mailbox = new MailboxStore(root, join(root, "shared"), database);
  await Effect.runPromise(mailbox.initialize());
  cleanups.push(async () => {
    database.close();
    await rm(root, { recursive: true, force: true });
  });
  const request = await Effect.runPromise(
    mailbox.enqueue({ sender: { kind: "agent", agentId: "a" }, recipientAgentIds: ["b"], text: "Give the result." }),
  );
  const reply = await Effect.runPromise(
    mailbox.enqueue({
      sender: { kind: "agent", agentId: "b" },
      recipientAgentIds: ["a"],
      text: "The result.",
      replyToMessageId: request.messageId,
      expectsReply: false,
    }),
  );
  const id = reply.deliveries[0]?.id;
  if (!id) throw new Error("The reply was queued.");
  return { database, mailbox, root, id };
}

it("persists a reply that failed before start, keeps it private and can queue it again", async () => {
  const { mailbox, database, root, id } = await fixture();
  await Effect.runPromise(mailbox.markStarting(id));
  await Effect.runPromise(mailbox.markTerminal(id, "failed", "provider unavailable"));
  expect(mailbox.unreadReplies("a", null).map((reply) => reply.delivery.id)).toEqual([id]);
  expect(mailbox.unreadReply(id)?.delivery.text).toBe("The result.");
  expect(mailbox.getDelivery(id)?.delivery).not.toHaveProperty("unreadReply");
  const restored = new MailboxStore(root, join(root, "shared"), database);
  await Effect.runPromise(restored.initialize());
  expect(restored.unreadReply(id)?.delivery.id).toBe(id);
  await Effect.runPromise(restored.requeueUnreadReply(id));
  expect(restored.getDelivery(id)?.delivery.status).toBe("queued");
  expect(restored.unreadReply(id)).toBeNull();
});

it("keeps an unread marker when clearing it cannot be persisted", async () => {
  const { mailbox, database, id } = await fixture();
  await Effect.runPromise(mailbox.markStarting(id));
  await Effect.runPromise(mailbox.markTerminal(id, "failed"));
  vi.spyOn(database, "applyMailboxChanges").mockImplementationOnce(() => {
    throw new Error("fixture busy");
  });
  await expect(Effect.runPromise(mailbox.setRepliesUnread([id], false))).rejects.toBeDefined();
  expect(mailbox.unreadReply(id)?.delivery.id).toBe(id);
  await Effect.runPromise(mailbox.setRepliesUnread([id], false));
  expect(mailbox.unreadReply(id)).toBeNull();
});

it("does not mark a reply unread after its provider turn started", async () => {
  const { mailbox, id } = await fixture();
  await Effect.runPromise(mailbox.markStarting(id));
  await Effect.runPromise(mailbox.markRunning(id, "started-turn"));
  await Effect.runPromise(mailbox.markTerminal(id, "failed"));
  expect(mailbox.unreadReply(id)).toBeNull();
});

it("retries at one, five and fifteen minutes, then waits for a follow-up, and cancels on dispose", async () => {
  vi.useFakeTimers();
  const retry = vi.fn();
  const policy = new RoutineStartRetry({ retry, delays: REPLY_DELAYS_MS });
  for (const minutes of [1, 5, 15]) {
    expect(policy.schedule("reply", "a", "opencode")).toBe(true);
    await vi.advanceTimersByTimeAsync(minutes * 60_000);
  }
  expect(retry).toHaveBeenCalledTimes(3);
  expect(policy.schedule("reply", "a", "opencode")).toBe(false);
  expect(policy.tried("reply")).toBe(true);
  policy.schedule("other", "a", "opencode");
  policy.dispose();
  await vi.runAllTimersAsync();
  expect(retry).toHaveBeenCalledTimes(3);
});
