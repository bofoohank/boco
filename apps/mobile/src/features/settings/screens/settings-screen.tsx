import { router } from "expo-router";
import { Typography } from "heroui-native";
import { mobileUserName } from "@/features/auth/api/mobile-user-name";
import { useMobileSession } from "@/features/auth/context/mobile-session-context";
import { useFollowUpServers } from "@/features/servers/model/use-follow-ups";
import { SettingsContent, SettingsRow, SettingsSection } from "@/features/settings/components/settings-content";
import { RowIcon } from "@/features/settings/components/settings-row-icon";
import { assistant } from "@/features/shortcuts/assistant-native";
import { shortcutsSupported } from "@/features/shortcuts/shortcuts-native";
import { useSavedCustomWidgets } from "@/features/widgets/model/custom-widget-cache";
import { useMobileWorkspaceSelector } from "@/features/workspace/context/mobile-workspace-context";
import { ProfileAvatar } from "@/shared/components/profile-avatar";
import { useText } from "@/shared/lib/text";
import {
  Bell,
  Hand,
  Info,
  Languages,
  Layers2,
  LayoutGrid,
  Lock,
  MessageCircleQuestionMark,
  MessagesSquare,
  Mic,
  Palette,
  Shield,
  Sparkles,
  SquareMenu,
  Vibrate,
  WandSparkles,
} from "@/shared/ui/icons";

export function SettingsScreen() {
  const followUps = useFollowUpServers().length > 0;
  const { session } = useMobileSession();
  const { t } = useText();
  const displayName = session ? mobileUserName(session.user) : t("mobile.settings.home.profile");
  const widgetsSupported = useMobileWorkspaceSelector((workspace) =>
    workspace.servers.some((server) => workspace.canUseCustomWidgets(server.id)),
  );
  const widgetsSaved = useSavedCustomWidgets((state) => Object.keys(state.servers).length > 0);
  return (
    <SettingsContent>
      <SettingsSection>
        <SettingsRow
          onPress={() => router.push("/settings/profile")}
          supportingText={session?.user.email}
          leading={
            <ProfileAvatar
              neutral
              name={displayName}
              imageUrl={session?.user.avatarUrl ? new URL(session.user.avatarUrl, session.apiUrl).toString() : null}
              size={40}
            />
          }
        >
          <Typography.Paragraph>{displayName}</Typography.Paragraph>
        </SettingsRow>
      </SettingsSection>
      <SettingsSection title={t("mobile.settings.home.preferences")}>
        <SettingsRow leading={<RowIcon icon={Palette} />} onPress={() => router.push("/settings/appearance")}>
          <Typography.Paragraph>{t("mobile.settings.appearance.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={WandSparkles} />} onPress={() => router.push("/settings/animations")}>
          <Typography.Paragraph>{t("mobile.settings.animations.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Hand} />} onPress={() => router.push("/settings/gestures")}>
          <Typography.Paragraph>{t("mobile.settings.gestures.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Vibrate} />} onPress={() => router.push("/settings/haptics")}>
          <Typography.Paragraph>{t("mobile.settings.feedback.haptics")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Languages} />} onPress={() => router.push("/settings/language")}>
          <Typography.Paragraph>{t("mobile.settings.language.title")}</Typography.Paragraph>
        </SettingsRow>
      </SettingsSection>
      <SettingsSection>
        <SettingsRow leading={<RowIcon icon={MessagesSquare} />} onPress={() => router.push("/settings/conversations")}>
          <Typography.Paragraph>{t("mobile.settings.conversations.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Mic} />} onPress={() => router.push("/settings/voice")}>
          <Typography.Paragraph>{t("mobile.settings.voice.title")}</Typography.Paragraph>
        </SettingsRow>
        {followUps ? (
          <SettingsRow leading={<RowIcon icon={Sparkles} />} onPress={() => router.push("/settings/proactivity")}>
            <Typography.Paragraph>{t("followUps.title")}</Typography.Paragraph>
          </SettingsRow>
        ) : null}
        <SettingsRow leading={<RowIcon icon={Bell} />} onPress={() => router.push("/settings/notifications")}>
          <Typography.Paragraph>{t("mobile.settings.notifications.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={SquareMenu} />} onPress={() => router.push("/settings/quick-actions")}>
          <Typography.Paragraph>{t("mobile.settings.quickActions.title")}</Typography.Paragraph>
        </SettingsRow>
        {shortcutsSupported || assistant ? (
          <SettingsRow
            leading={<RowIcon icon={assistant ? Sparkles : Layers2} />}
            onPress={() => router.push("/settings/shortcuts")}
            supportingText={shortcutsSupported ? t("mobile.settings.shortcuts.setup") : undefined}
          >
            <Typography.Paragraph>
              {assistant ? t("mobile.settings.assistant.title") : t("mobile.settings.shortcuts.title")}
            </Typography.Paragraph>
          </SettingsRow>
        ) : null}
        {widgetsSupported || widgetsSaved ? (
          <SettingsRow leading={<RowIcon icon={LayoutGrid} />} onPress={() => router.push("/settings/widgets")}>
            <Typography.Paragraph>{t("mobile.widget.custom.settings.title")}</Typography.Paragraph>
          </SettingsRow>
        ) : null}
      </SettingsSection>
      <SettingsSection>
        <SettingsRow leading={<RowIcon icon={Shield} />} onPress={() => router.push("/settings/privacy")}>
          <Typography.Paragraph>{t("mobile.settings.privacy.title")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Lock} />} onPress={() => router.push("/settings/app-lock")}>
          <Typography.Paragraph>{t("mobile.appLock.title")}</Typography.Paragraph>
        </SettingsRow>
      </SettingsSection>
      <SettingsSection>
        <SettingsRow
          leading={<RowIcon icon={MessageCircleQuestionMark} />}
          onPress={() => router.push("/settings/support")}
          supportingText={t("mobile.settings.home.supportHint")}
        >
          <Typography.Paragraph>{t("mobile.settings.home.support")}</Typography.Paragraph>
        </SettingsRow>
        <SettingsRow leading={<RowIcon icon={Info} />} onPress={() => router.push("/settings/about")}>
          <Typography.Paragraph>{t("mobile.settings.home.about")}</Typography.Paragraph>
        </SettingsRow>
      </SettingsSection>
    </SettingsContent>
  );
}
