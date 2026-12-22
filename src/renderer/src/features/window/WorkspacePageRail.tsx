import { isUpdateActivePhase } from "@openbot/contracts/ipc";
import { AGENT_TASKS_CAPABILITY } from "@openbot/contracts/team-protocol/agent-tasks-v1";
import { CRM_CAPABILITY } from "@openbot/contracts/team-protocol/crm-v1";
import { MACHINE_PROCESS_RESOURCES_CAPABILITY } from "@openbot/contracts/team-protocol/machine-process-resources-v1";
import { MACHINE_RESOURCES_CAPABILITY } from "@openbot/contracts/team-protocol/machine-resources-v1";
import { ServerMenu } from "@openbot/ui/features/servers/ServerMenu";
import { PageRail, type PageRailPage } from "@openbot/ui/features/window/PageRail";
import { useText } from "@openbot/ui/text";
import { createEffect, createMemo, Show } from "solid-js";
import { appPort } from "../../app-port";
import { useLayout } from "../../layout";
import { WorkflowsPage } from "../../lazy-views";
import { usePlatform } from "../../platform";
import { useAuth } from "../account/account-context";
import { useAgents } from "../agents/agents-context";
import { useCustomAgents } from "../custom-agents/custom-agents-context";
import { serverHasDashboard } from "../dashboard/dashboard-access";
import { createDashboardCardCount } from "../dashboard/dashboard-card-count";
import { dashboardPort } from "../dashboard/dashboard-port";
import { serverHasEmail } from "../email/email-access";
import { serverHasStorage } from "../files/storage-usage";
import { prefetchSchedule } from "../schedule/schedule-cache";
import { desktopScheduleSource } from "../schedule/schedule-port";
import { useServerActions } from "../servers/server-actions";
import {
  activeServerHasProviderSettings,
  serverCanAdminister,
  serverSupportsCapability,
} from "../servers/server-capabilities";
import { useServerSettings } from "../servers/server-settings";
import { useServers } from "../servers/servers-context";
import { useSettings } from "../settings/settings-context";
import { useUpdates } from "../updates/updates-context";
import { useWhatsNew } from "../updates/whats-new-context";
import { usePlanLimitRows } from "../usage/plan-limit-rows";
import { useUsage } from "../usage/usage-context";
import { useWrapped } from "../wrapped/wrapped-context";
import { RailHelpMenu } from "./RailHelpMenu";
import { createRailServerResources } from "./rail-server-resources";
import { useWindowPage } from "./window-page-context";

const SCHEDULE_PREFETCH_DELAY_MS = 3_000;

export function WorkspacePageRail(props: { hidden: boolean }) {
  const text = useText();
  const windowPage = useWindowPage();
  const wrapped = useWrapped();
  const { openAppSettings, setSkillsMarketplaceOpen } = useSettings();
  const usage = useUsage();
  const updates = useUpdates();
  const layout = useLayout();
  const whatsNew = useWhatsNew();
  const { activeServer } = useServers();
  const platform = usePlatform();
  const serverActions = useServerActions();
  const { openServerSettings, serverSettingsTarget, serverSettingsShownSection } = useServerSettings();
  const logo = () => {
    const info = platform.appInfo();
    return info && info.platform !== "darwin" ? { variant: info.variant } : undefined;
  };
  const usageRows = usePlanLimitRows();
  const auth = useAuth();
  const { refreshHostAccountUsage } = useAgents();
  async function refreshUsage() {
    const key = auth.accountUsageTargetKey();
    await Promise.all([refreshHostAccountUsage(), key && auth.refreshAccountUsage(key)]);
  }
  const serverResources = createRailServerResources({
    target: () => {
      const server = activeServer();
      return serverCanAdminister(server, MACHINE_RESOURCES_CAPABILITY) &&
        (server.kind === "local" || server.state === "online")
        ? server.id
        : null;
    },
    title: () => activeServer()?.name ?? text.t("sidebar.topbar.localServer"),
    read: (serverId) => window.openbot.storage.getMachineMetrics(serverId),
    readBreakdown: (serverId) => window.openbot.storage.getMachineResourceBreakdown(serverId),
    canReadBreakdown: () => {
      const server = activeServer();
      return !!server && (server.kind === "local" || serverCanAdminister(server, MACHINE_PROCESS_RESOURCES_CAPABILITY));
    },
  });
  const scheduleSource = desktopScheduleSource(() => true);
  createEffect(
    () => {
      const server = activeServer();
      if (platform.secondaryWindow || !server) return null;
      return server.kind === "local" || server.state === "online" ? server.id : null;
    },
    (serverId) => {
      if (!serverId) return;
      const timer = window.setTimeout(() => prefetchSchedule(scheduleSource, serverId), SCHEDULE_PREFETCH_DELAY_MS);
      return () => window.clearTimeout(timer);
    },
  );
  const { customAgentUsage } = useCustomAgents();
  const localAgentUsage = () => (activeServer()?.kind === "local" ? customAgentUsage() : []);
  const sidebarHidden = () =>
    layout.narrowWindow()
      ? windowPage.page() !== "agents" || layout.narrowPane() === "conversation"
      : layout.leftPanelCompact();
  const updateNotice = () => {
    const phase = updates.status().phase;
    if (!sidebarHidden() || !isUpdateActivePhase(phase)) return undefined;
    return text.t(phase === "ready" || phase === "installing" ? "account.update.ready" : "account.update.available");
  };
  const tasksAvailable = () => {
    const server = activeServer();
    return !server || server.kind === "local" || serverSupportsCapability(server, AGENT_TASKS_CAPABILITY);
  };
  const openProviders = () => {
    const server = activeServer();
    if (!server || !activeServerHasProviderSettings(server)) return undefined;
    return (button: HTMLElement) => openServerSettings(server.id, button, "providers");
  };
  const crmShown = () => serverCanAdminister(activeServer(), CRM_CAPABILITY) && usage.crmEnabled() === true;
  function crmRailAction(): ((button: HTMLElement) => void) | undefined {
    return crmShown() ? windowPage.openCrm : undefined;
  }
  function emailRailAction(): ((button: HTMLElement) => void) | undefined {
    return serverHasEmail(activeServer()) && usage.emailEnabled() === true ? windowPage.openEmail : undefined;
  }
  function emailWindowAction(): (() => void) | undefined {
    const server = activeServer();
    if (!server || !emailRailAction() || !platform.appInfo() || platform.secondaryWindow) return undefined;
    return () => void appPort().openEmailWindow({ serverId: server.id });
  }
  function dashboardRailAction(): ((button: HTMLElement) => void) | undefined {
    return serverHasDashboard(activeServer()) ? windowPage.openDashboard : undefined;
  }
  function dashboardWindowAction(): (() => void) | undefined {
    const server = activeServer();
    if (!server || !dashboardRailAction() || !platform.appInfo() || platform.secondaryWindow) return undefined;
    return () => void appPort().openDashboardWindow({ serverId: server.id });
  }
  const dashboardCards = createDashboardCardCount(() => {
    const server = activeServer();
    return serverHasDashboard(server) ? server.id : null;
  }, dashboardPort);
  function crmConnectorsAction(): ((button: HTMLElement) => void) | undefined {
    if (!crmShown()) return undefined;
    return (button) => windowPage.openCrm(button, true);
  }
  const current = (): PageRailPage | null => {
    const page = windowPage.page();
    if (page === "agents") return "agents";
    if (page === "server-settings") {
      const providers =
        serverSettingsShownSection() === "providers" && serverSettingsTarget()?.id === activeServer()?.id;
      return providers ? "providers" : null;
    }
    return page === "pricing" ? null : page;
  };
  const railPinned = createMemo(() =>
    layout.railPinnedWithContent(dashboardCards() > 0 || current() === "dashboard" ? ["dashboard"] : []),
  );
  return (
    <PageRail
      hidden={props.hidden}
      current={current()}
      pinned={railPinned()}
      onPinChange={layout.setRailPinned}
      usageRows={usageRows()}
      onRefreshUsage={refreshUsage}
      usagePace={{ shown: layout.usagePaceShown(), onChange: layout.setUsagePaceShown }}
      customAgentUsage={localAgentUsage()}
      serverResources={serverResources()}
      onAgents={() => {
        if (layout.narrowWindow()) {
          windowPage.toggleAgentList();
          return;
        }
        windowPage.showAgents();
        if (layout.sidebarClosed()) layout.setSidebarClosed(false);
      }}
      onDashboard={dashboardRailAction()}
      onDashboardWindow={dashboardWindowAction()}
      onWorkflows={() => windowPage.openWorkflows(null)}
      onPreloadWorkflows={() => void WorkflowsPage.preload()}
      onSchedule={windowPage.openSchedule}
      onTasks={tasksAvailable() ? windowPage.openTasks : undefined}
      onUsage={windowPage.openUsage}
      onLibrary={serverHasStorage(activeServer()) ? windowPage.openLibrary : undefined}
      onProviders={openProviders()}
      onCrm={crmRailAction()}
      onCrmConnectors={crmConnectorsAction()}
      onEmail={emailRailAction()}
      onEmailWindow={emailWindowAction()}
      onMarketplace={() => setSkillsMarketplaceOpen(true)}
      hiddenItems={layout.railHidden()}
      onHiddenChange={layout.setRailHidden}
      onSettings={(button) => (updateNotice() ? openAppSettings(button, "updates") : windowPage.openSettings(button))}
      settingsNotice={updateNotice()}
      logo={logo()}
      server={
        <Show when={platform.appInfo()}>
          <ServerMenu
            rail
            serverName={activeServer()?.name ?? text.t("sidebar.topbar.localServer")}
            servers={serverActions.orderedServers()}
            view={layout.serverView()}
            onViewChange={layout.setServerView}
            onSelect={serverActions.select}
            hiddenServers={serverActions.hiddenServers()}
            wrapped={wrapped.entry()}
            {...serverActions.callbacks}
          />
        </Show>
      }
      help={
        <RailHelpMenu
          version={whatsNew.state.version}
          onOpenWhatsNew={whatsNew.reopen}
          onOpenLink={(destination) => void appPort().openExternal(destination)}
          onOpenUrl={appPort().openUrl}
          showCredits={false}
        />
      }
    />
  );
}
