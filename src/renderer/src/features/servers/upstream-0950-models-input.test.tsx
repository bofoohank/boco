import type { AgentStatus } from "@openbot/contracts/ipc";
import { OtpInput } from "@openbot/ui/features/account/OtpInput";
import {
  type AgentModelsAgent,
  agentRuntimeKey,
  restoreAgentModel,
  splitByTarget,
  withAgentModelChange,
} from "@openbot/ui/features/settings/agent-models";
import { cleanup, fireEvent, render, waitFor } from "@solidjs/testing-library";
import { createSignal } from "solid-js";
import { afterEach, expect, it, vi } from "vitest";
import type { SidebarProps } from "../../../../../packages/ui/src/features/sidebar/sidebar-types";
import { saveSidebarFolder } from "../../../../../packages/ui/src/features/sidebar/stores/layout-actions";
import { sendAgentModelChanges } from "./agent-model-writes";

afterEach(cleanup);

const agent: AgentModelsAgent = {
  id: "agent",
  name: "Agent",
  title: "Agent",
  avatarSeed: "agent",
  avatarHue: 100,
  avatarUrl: null,
  provider: "codex",
  model: "old",
  reasoningEffort: "medium",
  providerAccountId: "account-a",
};

it("restores the pending runtime and account without undoing a later change", () => {
  const pending = withAgentModelChange(agent, { agentId: agent.id, model: "queued", provider: "codex" });
  const before = restoreAgentModel(pending);
  expect(before?.model).toBe("queued");
  expect(before?.providerAccountId).toBe("account-a");
  const changed = withAgentModelChange(pending, { agentId: agent.id, model: "new", provider: "claude" });
  expect(changed.pendingRuntime?.providerAccountId).toBeUndefined();
  const written = agentRuntimeKey(changed);
  const later = withAgentModelChange(changed, { agentId: agent.id, reasoningEffort: "high" });
  expect(agentRuntimeKey(later)).not.toBe(written);
  expect(agent.model).toBe("old");
});

it("excludes agents that already use the target", () => {
  const status: AgentStatus = {
    phase: "ready",
    cliVersion: null,
    auth: { kind: "unknown" },
    capabilities: { chat: "ready", browser: "ready", computerUse: "ready" },
    message: null,
    fullAccess: true,
  };
  const result = splitByTarget(
    [agent],
    { provider: "codex", model: "old", reasoningEffort: "medium" },
    { models: [], status },
  );
  expect(result).toEqual({ changing: [], unchanged: 1, blocked: 0 });
});

it("keeps folder-only agents out of an incompatible provider change", () => {
  const status: AgentStatus = {
    phase: "ready",
    cliVersion: null,
    auth: { kind: "unknown" },
    capabilities: { chat: "ready", browser: "ready", computerUse: "ready" },
    message: null,
    fullAccess: true,
  };
  const restricted: AgentModelsAgent = { ...agent, id: "restricted", access: "workspace" };
  const models = [
    {
      provider: "claude" as const,
      id: "folderless",
      name: "Folderless",
      description: "Test model",
      defaultReasoningEffort: "medium" as const,
      supportedReasoningEfforts: ["medium" as const],
      workspaceOnlyUnavailable: true,
    },
  ];
  const result = splitByTarget(
    [restricted, agent],
    { provider: "claude", model: "folderless", reasoningEffort: "medium" },
    { models, status },
  );
  expect(result.blocked).toBe(1);
  expect(result.changing.map((item) => item.id)).toEqual([agent.id]);
});

it("bounds bulk writes and reports partial failures without stopping other agents", async () => {
  let active = 0;
  let peak = 0;
  const changes = Array.from({ length: 9 }, (_, index) => ({
    agentId: String(index),
    reasoningEffort: "medium" as const,
  }));
  const result = await sendAgentModelChanges(changes, async ({ agentId }) => {
    active++;
    peak = Math.max(peak, active);
    await Promise.resolve();
    active--;
    if (agentId === "3") throw new Error("denied");
  });
  expect(peak).toBe(4);
  expect(result.changed.sort()).toEqual(["0", "1", "2", "4", "5", "6", "7", "8"]);
  expect(result.errors).toHaveLength(1);
  expect(changes).toHaveLength(9);
});

function sidebar(
  onMutateLayout: SidebarProps["onMutateLayout"],
  onUnpin = vi.fn(),
): Pick<SidebarProps, "layout" | "pinnedItems" | "onMutateLayout" | "onUnpin"> {
  const props: Pick<SidebarProps, "layout" | "pinnedItems" | "onMutateLayout" | "onUnpin"> = {
    layout: {
      revision: 1,
      sections: [{ id: "folder", name: "Folder" }],
      order: ["folder"],
      agentAssignments: { agent: "folder" },
      agentOrder: [],
    },
    pinnedItems: [
      { kind: "agent", id: "agent" },
      { kind: "person", id: "person" },
    ],
    onMutateLayout,
    onUnpin,
  };
  return props;
}

it("unpins only after a folder move succeeds", async () => {
  let finish = () => {};
  const unpin = vi.fn();
  const props = sidebar(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
    unpin,
  );
  const moved = saveSidebarFolder(props, { type: "assign", agentId: "agent", sectionId: null });
  expect(unpin).not.toHaveBeenCalled();
  finish();
  await moved;
  expect(unpin).toHaveBeenCalledWith({ kind: "agent", id: "agent" });
});

it("keeps pins when a move fails, stays in the same folder, or renames a folder", async () => {
  const unpin = vi.fn();
  await expect(
    saveSidebarFolder(
      sidebar(async () => {
        throw new Error("offline");
      }, unpin),
      { type: "assign", agentId: "agent", sectionId: null },
    ),
  ).rejects.toThrow("offline");
  const props = sidebar(async () => {}, unpin);
  await saveSidebarFolder(props, { type: "assign", agentId: "agent", sectionId: "folder" });
  await saveSidebarFolder(props, { type: "rename", sectionId: "folder", name: "Renamed" });
  await saveSidebarFolder(props, { type: "assign", agentId: "person", sectionId: null });
  expect(unpin).not.toHaveBeenCalled();
});

it("starts an empty code at the first slot even after a click and End", async () => {
  const changed = vi.fn();
  const view = render(() => <OtpInput value="" numeric length={6} onChange={changed} />);
  const input = view.container.querySelector("input");
  if (!input) throw new Error("Missing code input");
  const slot = view.container.querySelector('[data-otp-index="4"]');
  if (!slot) throw new Error("Missing slot");
  await fireEvent.pointerDown(slot);
  await fireEvent.keyDown(input, { key: "End" });
  await fireEvent.keyDown(input, { key: "1" });
  expect(view.container.querySelector('[data-otp-index="0"]')?.textContent).toBe("1");
  expect(view.container.querySelector('[data-otp-index="4"]')?.textContent).toBe("");
  expect(changed).toHaveBeenLastCalledWith("1");
});

it("keeps pasted, masked and externally changed code in sync", async () => {
  let replace = (_value: string) => {};
  let resize = (_length: number) => {};
  const complete = vi.fn();
  function Harness() {
    const [value, setValue] = createSignal("");
    const [length, setLength] = createSignal(6);
    replace = setValue;
    resize = setLength;
    return <OtpInput value={value()} numeric masked length={length()} onChange={setValue} onComplete={complete} />;
  }
  const view = render(() => <Harness />);
  const input = view.container.querySelector("input");
  if (!input) throw new Error("Missing code input");
  await fireEvent.paste(input, { clipboardData: { getData: () => "123456" } });
  expect(complete).toHaveBeenCalledWith("123456");
  expect(input.value).toBe("");
  expect(view.queryAllByText("•")).toHaveLength(6);
  replace("12");
  resize(4);
  await waitFor(() => expect(view.container.querySelectorAll("[data-otp-index]")).toHaveLength(4));
  await fireEvent.keyDown(input, { key: "End" });
  await fireEvent.keyDown(input, { key: "3" });
  await fireEvent.keyDown(input, { key: "Backspace" });
  expect(view.queryAllByText("•")).toHaveLength(2);
});
