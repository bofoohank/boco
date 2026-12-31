import type { ChannelPageMeta, ConversationPageMeta } from "@openbot/contracts/team-protocol/sync-logs";
import { describe, expect, it } from "vitest";
import {
  channelPageFromSync,
  channelSyncWindowStale,
  conversationPageFromSync,
  conversationSyncWindowStale,
} from "../packages/team-client/src/sync-pages";

describe("sync pages after history deletion", () => {
  it("rejects an old channel window and accepts the empty channel", () => {
    const meta: ChannelPageMeta = {
      channel: {
        id: "channel",
        name: "Channel",
        title: "Channel",
        instructions: "",
        members: [],
        leadAgentId: null,
        archived: false,
        revision: 1,
        createdAt: "2026-12-25T00:00:00.000Z",
      },
      olderCursor: null,
      throughSequence: 0,
      tasks: [],
    };
    const oldWindow = { olderCursor: "101" };
    expect(channelSyncWindowStale(meta, oldWindow)).toBe(true);
    expect(channelPageFromSync([], meta, oldWindow)).toBeNull();
    expect(channelSyncWindowStale(meta, { olderCursor: null })).toBe(false);
    expect(channelPageFromSync([], meta, { olderCursor: null })?.messages).toEqual([]);
  });

  it("rejects an old conversation window after its history is empty", () => {
    const meta: ConversationPageMeta = {
      agentId: "agent",
      threadId: null,
      activeTurnId: null,
      revision: 2,
      messageCount: 0,
      oldestAt: null,
      historyExtent: false,
    };
    const oldWindow = { olderCursor: "old-message" };
    expect(conversationSyncWindowStale([], meta, oldWindow)).toBe(true);
    expect(conversationPageFromSync([], meta, new Map(), oldWindow)).toBeNull();
    expect(conversationSyncWindowStale([], meta, { olderCursor: null })).toBe(false);
    expect(conversationPageFromSync([], meta, new Map(), { olderCursor: null })?.messages).toEqual([]);
  });
});
