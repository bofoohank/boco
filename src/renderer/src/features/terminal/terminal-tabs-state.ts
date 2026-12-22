import { createSignal } from "solid-js";

export interface AgentTerminalTab {
  id: string;
  folder: string;
}

interface AgentTerminalTabs {
  tabs: AgentTerminalTab[];
  activeId: string | null;
}

const [states, setStates] = createSignal<Record<string, AgentTerminalTabs>>({});
const empty: AgentTerminalTabs = { tabs: [], activeId: null };

export function agentTerminalTabs(agentId: string): AgentTerminalTabs {
  return states()[agentId] ?? empty;
}

export function addAgentTerminalTab(agentId: string, folder: string): AgentTerminalTab {
  const tab = { id: crypto.randomUUID(), folder };
  const state = agentTerminalTabs(agentId);
  setStates({ ...states(), [agentId]: { tabs: [...state.tabs, tab], activeId: tab.id } });
  return tab;
}

export function selectAgentTerminalTab(agentId: string, id: string): void {
  const state = agentTerminalTabs(agentId);
  if (!state.tabs.some((tab) => tab.id === id)) return;
  setStates({ ...states(), [agentId]: { ...state, activeId: id } });
}

export function removeAgentTerminalTabs(agentId: string, ids: readonly string[]): AgentTerminalTabs {
  const state = agentTerminalTabs(agentId);
  const tabs = state.tabs.filter((tab) => !ids.includes(tab.id));
  const activeId = tabs.some((tab) => tab.id === state.activeId) ? state.activeId : (tabs.at(-1)?.id ?? null);
  const next = { tabs, activeId };
  setStates({ ...states(), [agentId]: next });
  return next;
}

export function moveAgentTerminalTab(agentId: string, id: string, index: number): void {
  const state = agentTerminalTabs(agentId);
  const tab = state.tabs.find((item) => item.id === id);
  if (!tab) return;
  const tabs = state.tabs.filter((item) => item.id !== id);
  tabs.splice(Math.min(Math.max(index, 0), tabs.length), 0, tab);
  setStates({ ...states(), [agentId]: { ...state, tabs } });
}
