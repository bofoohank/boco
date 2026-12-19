import type { WidgetPropsSet } from "./model/widget-props";

export const WIDGET_NAMES = {
  needsYou: "BocoNeedsYou",
  favoriteAgents: "BocoFavoriteAgents",
  recentChats: "BocoRecentChats",
  routines: "BocoRoutines",
  agentActions: "BocoAgentActions",
} as const;

export interface WidgetKitConfiguration {
  agents: { name: string; value: string }[];
}

export interface WidgetKit {
  dir: string;
  update(set: Partial<WidgetPropsSet>, now: number): void;
  configure(options: WidgetKitConfiguration): void;
}

export type WidgetKitLoader = () => WidgetKit | null;
