import { describe, expect, it } from "vitest";
import { isCompactCommand, slashCommandName } from "../slash-command";
import { type DeliveryInputItem, joinCompactCommand, prependPromptText } from "./delivery-content";

describe("Claude typed command input", () => {
  it("keeps a skill command separate from the handoff note", () => {
    const input: DeliveryInputItem[] = [{ type: "text", text: "/ship", command: true }];
    expect(prependPromptText(input, "handoff\n")).toEqual([
      { type: "text", text: "handoff" },
      { type: "text", text: "/ship", command: true },
    ]);
    expect(input[0]).toEqual({ type: "text", text: "/ship", command: true });
  });

  it("joins compact context before a handoff while preserving attachments", () => {
    const input: DeliveryInputItem[] = [
      { type: "text", text: "Notes" },
      { type: "text", text: "/compact Keep decisions", command: true },
      { type: "localImage", path: "/tmp/fixture.png" },
    ];
    expect(joinCompactCommand(input)).toEqual([
      { type: "text", text: "Notes\n/compact Keep decisions" },
      { type: "localImage", path: "/tmp/fixture.png" },
    ]);
  });

  it("keeps ordinary prompts and non-compact commands unchanged", () => {
    const command: DeliveryInputItem[] = [{ type: "text", text: "/ship", command: true }];
    expect(joinCompactCommand(command)).toBe(command);
    expect(prependPromptText([{ type: "text", text: "Hello" }], "Note\n")).toEqual([
      { type: "text", text: "Note\nHello" },
    ]);
    expect(isCompactCommand("/compactness")).toBe(false);
    expect(slashCommandName("Hello /compact")).toBeNull();
  });
});
