import { describe, expect, it } from "vitest";
import { codexToolViewShown, TOOL_VIEW_NOTE_TAG, toolViewNote } from "../src/backend/agent/prompts";
import { messagesFromThreadItems } from "../src/backend/conversation-snapshots";
import type { ThreadItem } from "../src/backend/protocol";

describe("Codex MCP tool view", () => {
  it("detects a completed tool view and warns that BO&CO did not display it", () => {
    expect(codexToolViewShown({ type: "mcpToolCall", status: "completed", mcpAppResourceUri: "ui://chart" })).toBe(
      true,
    );
    expect(codexToolViewShown({ type: "mcpToolCall", status: "failed", mcpAppResourceUri: "ui://chart" })).toBe(false);
    expect(toolViewNote("diagram", "draw").startsWith(TOOL_VIEW_NOTE_TAG)).toBe(true);
  });

  it("does not show the host note as a user message", () => {
    const item: ThreadItem = {
      type: "userMessage",
      id: "note",
      content: [{ type: "text", text: toolViewNote("diagram", "draw") }],
    };
    expect(
      messagesFromThreadItems(
        "agent",
        { id: "turn", baseTime: 0 },
        [item],
        0,
        () => null,
        () => null,
      ),
    ).toEqual([]);
  });
});
