import type { MachineMetrics, MachineResourceBreakdown } from "@openbot/contracts/ipc";
import type { RailServerResourcesData } from "@openbot/ui/features/window/RailServerResources";
import { type Accessor, createMemo, createSignal, untrack } from "solid-js";
import { createUsageRefreshPoll } from "../account/usage-refresh-poll";

const CLOSED_REFRESH_MS = 30_000;
const CLOSED_REFRESH_CHECK_MS = 5_000;
const OPEN_REFRESH_MS = 5_000;
const OPEN_REFRESH_CHECK_MS = 1_000;
const CONTRIBUTION_STORAGE_KEY = "boco.rail.server-resources-contribution";

export interface RailServerResourcesOptions {
  target: Accessor<string | null>;
  title: Accessor<string>;
  read: (serverId: string) => Promise<MachineMetrics | null>;
  readBreakdown: (serverId: string) => Promise<MachineResourceBreakdown | null>;
  canReadBreakdown: Accessor<boolean>;
}

export function createRailServerResources(
  options: RailServerResourcesOptions,
): Accessor<RailServerResourcesData | null> {
  const [reading, setReading] = createSignal<{
    serverId: string;
    metrics: MachineMetrics;
    breakdown: MachineResourceBreakdown | null;
  } | null>(null);
  const [open, setOpen] = createSignal(false);
  const [contribution, setContribution] = createSignal(window.localStorage.getItem(CONTRIBUTION_STORAGE_KEY) === "1");
  let pending: string | null = null;

  const changeContribution = (enabled: boolean) => {
    setContribution(enabled);
    window.localStorage.setItem(CONTRIBUTION_STORAGE_KEY, enabled ? "1" : "0");
    const serverId = options.target();
    if (serverId) refresh(serverId);
  };

  function refresh(serverId: string): void {
    const breakdown = contribution() && options.canReadBreakdown();
    const key = `${serverId}:${breakdown}`;
    if (pending === key) return;
    pending = key;
    (breakdown ? options.readBreakdown(serverId) : options.read(serverId))
      .finally(() => {
        if (pending === key) pending = null;
      })
      .then(
        (value) => {
          const metrics = value && "machine" in value ? value.machine : value;
          if (
            untrack(options.target) === serverId &&
            (untrack(contribution) && untrack(options.canReadBreakdown)) === breakdown
          ) {
            if (metrics) setReading({ serverId, metrics, breakdown: value && "machine" in value ? value : null });
          }
        },
        () => undefined,
      );
  }

  createUsageRefreshPoll({
    target: options.target,
    refresh,
    refreshAtStart: true,
    refreshMs: CLOSED_REFRESH_MS,
    checkMs: CLOSED_REFRESH_CHECK_MS,
  });
  createUsageRefreshPoll({
    target: () => (open() ? options.target() : null),
    refresh,
    refreshAtStart: true,
    refreshMs: OPEN_REFRESH_MS,
    checkMs: OPEN_REFRESH_CHECK_MS,
  });

  const shown = createMemo(() => {
    const current = reading();
    return current && current.serverId === options.target() ? current : null;
  });
  return () => {
    const current = shown();
    return current
      ? {
          title: options.title(),
          metrics: current.metrics,
          breakdown: current.breakdown,
          canShowContribution: options.canReadBreakdown(),
          contribution: contribution() && options.canReadBreakdown(),
          onContributionChange: changeContribution,
          onOpenChange: setOpen,
        }
      : null;
  };
}
