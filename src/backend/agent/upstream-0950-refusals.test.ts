import { sourceText } from "@openbot/i18n/source";
import { Schema } from "effect";
import { describe, expect, it } from "vitest";
import { FinishCheckResult, finishCheckGap, finishCheckPrompt, waitsForApproval } from "./finish-check";
import { newAgentRefusal } from "./new-agent-refusal";

describe("approval before automatic continuation", () => {
  it("waits for an unanswered proposal even when the checker asks to continue", () => {
    const result = Schema.decodeUnknownSync(FinishCheckResult)({
      verdict: "continue",
      missing: "Apply the proposed changes",
      asksApproval: true,
      alreadyApproved: false,
    });
    expect(waitsForApproval(result)).toBe(true);
    expect(finishCheckGap(result)).toBeNull();
  });

  it("continues work that the user approved", () => {
    expect(finishCheckGap({ verdict: "continue", missing: "Finish", asksApproval: true, alreadyApproved: true })).toBe(
      "Finish",
    );
  });

  it("keeps the behavior of checker responses without approval fields", () => {
    expect(finishCheckGap({ verdict: "continue", missing: "Finish" })).toBe("Finish");
    expect(finishCheckGap({ verdict: "done", missing: "Finish" })).toBeNull();
  });

  it("requires consent before a timer is replaced by a chat reminder", () => {
    const prompt = finishCheckPrompt({
      request: ["Set a timer"],
      context: [],
      steps: [],
      plan: null,
      answer: "Is a chat reminder OK?",
      continuations: 0,
    });
    expect(prompt).toContain('choose "user". The substitution needs consent.');
    expect(prompt).toContain('"asksApproval":true|false');
  });
});

describe("new agent provider refusals", () => {
  it("keeps the localized reason when the provider cannot run", () => {
    const reason = sourceText("error.provider.off", { provider: "Claude" });
    expect(newAgentRefusal(new Error(reason), null)?.message).toBe(reason);
  });

  it("shows a safe reason when the provider is signed out", () => {
    const refusal = newAgentRefusal(new Error("private driver details"), "claude");
    expect(refusal?.message).toBe(sourceText("error.agent.providerNotConnected", { provider: "Claude" }));
    expect(refusal?.message).not.toContain("private driver details");
  });

  it("does not turn unrelated failures into provider refusals", () => {
    expect(newAgentRefusal(new Error("disk error"), null)).toBeNull();
  });
});
