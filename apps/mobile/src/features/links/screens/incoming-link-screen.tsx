import type { McpInstallRefusal } from "@openbot/contracts/mcp-install-links";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { usePreventRemove } from "expo-router/react-navigation";
import { Button, Typography } from "heroui-native";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { showFailureAlert } from "@/features/analytics/failure-reports";
import { redeemMobileConnectUrl } from "@/features/auth/api/mobile-auth";
import { useMobileSession } from "@/features/auth/context/mobile-session-context";
import { SignInScreen } from "@/features/auth/screens/sign-in-screen";
import { BlockingSheet } from "@/shared/components/states/blocking-sheet";
import { haptics } from "@/shared/lib/haptics";
import { useText } from "@/shared/lib/text";
import { Link2Off, PlugZap } from "@/shared/ui/icons";
import { forgetIncomingLink, readIncomingLink } from "../model/incoming-links";

const MCP_INSTALL_REFUSAL_KEYS = {
  config: "mobile.link.mcpInstall.refused.config",
  name: "mobile.link.mcpInstall.refused.name",
  stdio: "mobile.link.mcpInstall.refused.stdio",
  transport: "mobile.link.mcpInstall.refused.transport",
  credentials: "mobile.link.mcpInstall.refused.credentials",
  url: "mobile.link.mcpInstall.refused.url",
} as const satisfies Record<McpInstallRefusal, string>;

export function IncomingLinkScreen() {
  const { request } = useLocalSearchParams<{ request?: string }>();
  return <IncomingLinkContent key={request ?? "invalid"} request={request} />;
}

function IncomingLinkContent({ request }: { request?: string }) {
  const { t, errorMessage } = useText();
  const insets = useSafeAreaInsets();
  const { session, connect } = useMobileSession();
  const [link] = useState(() => readIncomingLink(request));
  const [busy, setBusy] = useState(false);
  const [paired, setPaired] = useState(false);
  const locked = useRef(false);
  const opened = useRef(false);
  const mounted = useRef(true);
  usePreventRemove(busy, () => {});

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (paired && !busy) router.replace("/connected");
  }, [paired, busy]);

  useEffect(() => {
    if (link.kind !== "mcpInstall" || link.request.status !== "ready" || !session || opened.current) return;
    opened.current = true;
    router.dismissTo("/connected");
    router.push({ pathname: "/install-mcp-server", params: { request } });
  }, [link, request, session]);

  function close() {
    if (locked.current) return;
    forgetIncomingLink(request);
    if (session) router.dismissTo("/connected");
    else router.replace("/");
  }

  async function pair() {
    if (link.kind !== "pairing" || session || locked.current) return;
    locked.current = true;
    setBusy(true);
    try {
      connect(await redeemMobileConnectUrl(link.url));
      forgetIncomingLink(request);
      void haptics.notification("success");
      if (mounted.current) setPaired(true);
    } catch (cause) {
      showFailureAlert(
        cause,
        "auth",
        t("mobile.auth.scanner.connectFailed"),
        errorMessage(cause, t("mobile.link.connectFailed")),
      );
    } finally {
      locked.current = false;
      if (mounted.current) setBusy(false);
    }
  }

  if (link.kind === "mcpInstall" && link.request.status === "ready") {
    if (session) return null;
    return (
      <SignInScreen
        notice={{
          icon: PlugZap,
          title: t("mobile.link.mcpInstall.signInTitle"),
          description: t("mobile.link.mcpInstall.signInDescription"),
          cancelLabel: t("common.cancel"),
          onCancel: close,
        }}
      />
    );
  }

  if (link.kind === "mcpInstall") {
    const refusal = link.request.status === "refused" ? link.request.reason : "config";
    return (
      <View className="flex-1 bg-background">
        <Stack.Screen options={{ headerShown: false }} />
        <BlockingSheet
          icon={PlugZap}
          title={t("mobile.link.mcpInstall.refused.title")}
          message={t(MCP_INSTALL_REFUSAL_KEYS[refusal])}
          actionLabel={t("common.close")}
          onAction={close}
          backdrop="canvas"
        />
      </View>
    );
  }

  if (link.kind !== "pairing") {
    return (
      <View className="flex-1 bg-background">
        <Stack.Screen options={{ headerShown: false }} />
        <BlockingSheet
          icon={Link2Off}
          title={t("mobile.link.unavailable.title")}
          message={t("mobile.link.unavailable.description")}
          actionLabel={t("mobile.link.unavailable.home")}
          onAction={close}
          backdrop="canvas"
        />
      </View>
    );
  }

  return (
    <View
      className="flex-1 justify-center gap-5 bg-background py-safe-offset-6"
      style={{ paddingLeft: insets.left + 24, paddingRight: insets.right + 24 }}
    >
      <Stack.Screen options={{ gestureEnabled: !busy, headerShown: false }} />
      <Typography.Heading type="h3">{t("mobile.link.pairing.title")}</Typography.Heading>
      <Typography.Paragraph>
        {session ? t("mobile.link.pairing.alreadySignedIn") : t("mobile.link.pairing.description")}
      </Typography.Paragraph>
      {!session ? (
        <Button isDisabled={busy} onPress={() => void pair()}>
          <Button.Label>{busy ? t("common.connecting") : t("mobile.link.pairing.connect")}</Button.Label>
        </Button>
      ) : null}
      <Button variant="ghost" isDisabled={busy} onPress={close}>
        <Button.Label>{t("common.close")}</Button.Label>
      </Button>
    </View>
  );
}
