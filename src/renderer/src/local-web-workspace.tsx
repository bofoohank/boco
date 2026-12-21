import { DEFAULT_APP_APPEARANCE } from "@openbot/contracts/app-appearance";
import type { AppLanguage } from "@openbot/contracts/app-language";
import type { TranslatedLocale } from "@openbot/i18n";
import type { LocalMobileClient } from "@openbot/team-client/local-mobile-client";
import type { RemoteTeamHost } from "@openbot/team-client/remote-directory";
import { Toaster } from "@openbot/ui";
import { ChatChartProvider } from "./features/conversation/chat-chart";
import { createLocalWebRuntime } from "./features/web-client/local-web-runtime";
import { WebWorkspace } from "./features/web-client/WebWorkspace";
import { StaticI18nProvider } from "./i18n-context";
import "./styles.css";

export default function LocalWebWorkspace(props: {
  client: LocalMobileClient;
  host: RemoteTeamHost;
  language: AppLanguage;
  locale: TranslatedLocale;
  formatLocale: string;
  onLogout: () => Promise<void>;
}) {
  return (
    <StaticI18nProvider locale={props.locale} formatLocale={props.formatLocale}>
      <ChatChartProvider>
        <Toaster />
        <WebWorkspace
          accountId={props.host.membershipId}
          accountName={props.host.name}
          accountFetch={async () => new Response(null, { status: 404 })}
          onSessionCheck={async () => undefined}
          onLogout={props.onLogout}
          createRuntime={createLocalWebRuntime(props.client, props.host)}
          localOnly
          createLocalWebPairing={() => props.client.createWebPairing()}
          language={props.language}
          onChangeLanguage={() => undefined}
          appearance={DEFAULT_APP_APPEARANCE}
          onChangeAppearance={() => undefined}
        />
      </ChatChartProvider>
    </StaticI18nProvider>
  );
}
