import {
  type AgentStatus,
  type ClientAgentModelOption,
  firstChatModel,
  firstSavedChatModel,
  isKnownNonChatModel,
  savedCustomModelId,
} from "@openbot/contracts/ipc";
import { savedDefaultRuns } from "@openbot/ui/features/agents/agent-creation-model";
import { expect, it } from "vitest";

const model: ClientAgentModelOption = {
  provider: "codex",
  id: "chat-model",
  name: "Chat",
  description: "",
  defaultReasoningEffort: "medium",
  supportedReasoningEfforts: ["medium"],
};
const status: AgentStatus = {
  phase: "ready",
  cliVersion: null,
  auth: { kind: "unknown" },
  capabilities: { chat: "ready", browser: "ready", computerUse: "ready" },
  message: null,
  fullAccess: true,
  providers: [{ id: "codex", state: "available", version: "1", message: null }],
};
const choice = { preferredProvider: "codex", preferredModel: "chat-model" } as const;

it("keeps a working provider default while another endpoint is added", () => {
  expect(savedDefaultRuns(choice, [model], status, false)).toBe(true);
  expect(savedDefaultRuns(choice, undefined, status, false)).toBe(true);
  expect(savedDefaultRuns(choice, [model], { ...status, providers: [] }, false)).toBe(true);
});

it("keeps the default while its catalog loads, but not when it is off or failed", () => {
  for (const state of ["checking", "not-started"] as const) {
    expect(
      savedDefaultRuns(
        choice,
        [],
        { ...status, providers: [{ id: "codex", state, version: null, message: null }] },
        false,
      ),
    ).toBe(true);
  }
  for (const row of [
    { id: "codex", state: "available", off: true, version: null, message: null },
    { id: "codex", state: "sign-in-required", version: null, message: null },
  ] as const) {
    expect(savedDefaultRuns(choice, [model], { ...status, providers: [row] }, false)).toBe(false);
  }
  expect(savedDefaultRuns(choice, [], status, false)).toBe(false);
  expect(savedDefaultRuns(choice, [{ ...model, listing: "kept" }], status, false)).toBe(false);
});

it("keeps a saved endpoint or custom agent without replacing its default", () => {
  expect(
    savedDefaultRuns(
      { preferredProvider: "pi", preferredModel: "local/chat" },
      [],
      { ...status, providers: [{ id: "pi", state: "sign-in-required", version: null, message: null }] },
      true,
    ),
  ).toBe(true);
  expect(savedDefaultRuns({ preferredProvider: "acp", preferredModel: "custom/chat" }, [], status, false)).toBe(true);
});

it("prefers a chat model over known speech, embedding and image model names", () => {
  for (const id of ["whisper-1", "text-embedding-3-small", "speech-tts", "vendor/image-1"])
    expect(isKnownNonChatModel(id)).toBe(true);
  const models = [{ id: "text-embedding-3-small" }, { id: "whisper-1" }, { id: "chat-model" }];
  expect(firstChatModel(models)?.id).toBe("chat-model");
  expect(firstChatModel([])).toBeUndefined();
  expect(firstChatModel([{ id: "whisper-1" }])?.id).toBe("whisper-1");
});

it("chooses a chat across saved endpoints and keeps the endpoint encoding", () => {
  const models = [
    { id: "text-embedding-3-small", name: "Embedding" },
    { id: "chat-model", name: "Chat" },
  ];
  expect(firstSavedChatModel([{ id: "local", harness: "pi", models }])).toBe(
    savedCustomModelId("local", "pi", "chat-model"),
  );
  expect(firstSavedChatModel([])).toBeNull();
});
