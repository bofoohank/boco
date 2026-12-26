import type { ConversationPlan } from "@openbot/contracts/ipc";
import { DynamicIslandCoordinator } from "@openbot/team-client/dynamic-island-coordinator";
import type { DynamicIslandText } from "@openbot/team-client/dynamic-island-presentation";
import { expect, it } from "vitest";
import { finishCheckPrompt } from "../src/backend/agent/finish-check";
import { PlanContinuation } from "../src/backend/agent/plan-continuation";

const plan: ConversationPlan = {
  explanation: null,
  steps: [{ id: "job", text: "Read job result", status: "inProgress" }],
};
const input = {
  agentId: "a",
  taskId: null,
  deliveryIds: ["request"],
  plan,
  earlierPlan: null,
  answer: "Working",
  worked: true,
  finishCheck: "allowed" as const,
};

it("checks an open wait before repeating a plan and can resume independent work", () => {
  const pending = new PlanContinuation({ limit: 3 });
  expect(pending.consider({ ...input, checkFirst: true })).toMatchObject({ kind: "check", replaces: "plan" });
  expect(pending.afterFinishCheck("a", null, "Fix an independent parser bug")).toMatchObject({ kind: "finishCheck" });
  expect(pending.continueReplacedStep("a", null)).toBeNull();
});

it("resumes the replaced plan when the finish check gives no verdict", () => {
  const pending = new PlanContinuation({ limit: 3 });
  pending.consider({ ...input, checkFirst: true });
  expect(pending.continueReplacedStep("a", null)).toMatchObject({ kind: "plan" });
});

it("keeps normal plan continuation when no finish check is available", () => {
  const pending = new PlanContinuation({ limit: 3 });
  expect(pending.consider({ ...input, finishCheck: "no" })).toMatchObject({ kind: "plan" });
});

it("includes earlier tool evidence and permits waiting only with an open wait", () => {
  const base = { request: ["Check the job"], context: [], steps: [], plan: null, answer: "Waiting", continuations: 0 };
  const prompt = finishCheckPrompt({
    ...base,
    awaitsEvent: true,
    earlierSteps: [
      { id: "previous", kind: "tool", command: "test parser", startedAt: "2026-12-25T00:00:00Z", endedAt: null },
    ],
  });
  expect(prompt).toContain("<earlier-steps>");
  expect(prompt).toContain("test parser");
  expect(prompt).toContain('"waiting"');
  expect(prompt).toContain("event that the agent waits for");
  expect(finishCheckPrompt(base)).not.toContain('|"waiting"');
});

it("replaces streaming preview objects so previous presentations stay unchanged", () => {
  const text: DynamicIslandText = {
    taskWorking: "Working",
    questionHeader: "Question",
    questionText: "Question",
    optionFallback: String,
    takeoverTitle: "Takeover",
    takeoverDetail: "Takeover",
    failureTitle: "Failed",
    failureDetail: "Failed",
    approvalCommand: "Command",
    approvalFileChange: "File",
    approvalPermissions: "Permissions",
    errorMessage: (_error, fallback) => fallback,
  };
  const coordinator = new DynamicIslandCoordinator(() => text);
  const original = Object.freeze({ id: "message", author: "agent", body: "First", time: "now" });
  coordinator.replaceServer({
    serverId: "remote",
    agents: [{ id: "a", name: "Agent", avatarSeed: "a", avatarHue: 100, avatarUrl: null, notifications: true }],
    activeTurns: {},
    queues: {},
    unreadReplies: { a: 1 },
    liveMessages: { a: [original] },
    pendingPrompts: {},
    pendingApprovals: {},
    failedTurns: {},
  });
  const previous = coordinator.presentation(["remote"]);
  coordinator.applyEvent(
    {
      serverId: "remote",
      event: {
        type: "conversation-delta",
        agentId: "a",
        threadId: "thread",
        turnId: "turn",
        createdAt: "2026-12-25T00:00:00Z",
        revision: 1,
        messageId: "message",
        delta: " second",
      },
    },
    "local",
  );
  const current = coordinator.presentation(["remote"]);
  expect(previous.mode).toBe("message");
  expect(current.mode).toBe("message");
  if (previous.mode !== "message" || current.mode !== "message") throw new Error("Missing preview");
  expect(JSON.stringify(previous)).toContain("First");
  expect(JSON.stringify(previous)).not.toContain("second");
  expect(JSON.stringify(current)).toContain("First second");
  expect(original.body).toBe("First");
});
