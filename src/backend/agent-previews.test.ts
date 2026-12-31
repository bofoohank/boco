import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { ConversationMessage } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import { afterEach, beforeEach, expect, it } from "vitest";
import { refreshRenamedAgentPreviews } from "./agent/agent-previews";
import { ConversationRuntime } from "./agent/conversation-runtime";
import { agentNamesById, requestPreview } from "./agent/delivery-content";
import { AgentStore } from "./agent-store";
import { OpenBotDatabase } from "./openbot-database";

let root: string;
let database: OpenBotDatabase;
let store: AgentStore;
let conversation: ConversationRuntime;
let threadId: string;
const message: ConversationMessage = {
  id: "request",
  author: "user",
  source: "user",
  text: "Ask @[Research](agent:research) to check.",
  status: "completed",
  createdAt: "2026-12-22T00:00:00.000Z",
};

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "boco-rename-"));
  database = new OpenBotDatabase(join(root, "data"));
  store = new AgentStore(join(root, "data"), join(root, "home"), database);
  await Effect.runPromise(store.initialize());
  await Effect.runPromise(store.getOrCreate("chief", "Chief", "Chief"));
  await Effect.runPromise(store.getOrCreate("research", "Research", "Research"));
  threadId = await Effect.runPromise(store.ensureThreadId("chief"));
  database.appendConversationMessage({
    agentId: "chief",
    threadId,
    activeTurnId: null,
    message,
    eventType: "fixture.message",
  });
  await Effect.runPromise(store.updatePreview("chief", requestPreview(message.text, [], agentNamesById(store.list()))));
  conversation = new ConversationRuntime(
    store,
    () => {},
    () => store.list(),
  );
});

afterEach(async () => {
  database?.close();
  if (root) await rm(root, { recursive: true, force: true });
});

it.each([false, true])(
  "updates a renamed mention with a loaded snapshot: %s, without rewriting history",
  async (loaded) => {
    if (loaded) conversation.ensureSnapshot("chief", threadId);
    const saved = store.get("research");
    if (!saved) throw new Error("Missing fixture agent.");
    const previous = { ...saved };
    const before = database.readConversation("chief", threadId).messages;
    await Effect.runPromise(store.updateAgent({ agentId: "research", name: "Scout" }));
    refreshRenamedAgentPreviews(store, conversation, previous);
    expect(store.get("chief")?.preview).toBe("Ask @Scout to check.");
    expect(database.readConversation("chief", threadId).messages).toEqual(before);
    await Effect.runPromise(store.updateAgent({ agentId: "research", name: "Research" }));
    refreshRenamedAgentPreviews(store, conversation, { id: "research", name: "Scout" });
    expect(store.get("chief")?.preview).toBe("Ask @Research to check.");
  },
);

it("keeps a newer sidebar preview that no longer represents the old mention", async () => {
  await Effect.runPromise(store.updatePreview("chief", "A newer message is ready."));
  await Effect.runPromise(store.updateAgent({ agentId: "research", name: "Scout" }));
  refreshRenamedAgentPreviews(store, conversation, { id: "research", name: "Research" });
  expect(store.get("chief")?.preview).toBe("A newer message is ready.");
});
