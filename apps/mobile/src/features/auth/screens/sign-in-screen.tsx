import { Typography } from "heroui-native";
import { useThemeColor } from "heroui-native/hooks";
import { useContext, useEffect } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { redeemMobileConnectUrl } from "@/features/auth/api/mobile-auth";
import { QrScanner } from "@/features/auth/components/qr-scanner";
import { useMobileSession } from "@/features/auth/context/mobile-session-context";
import { SplashContentReadyContext } from "@/shared/lib/use-splash-gate";
import { type BocoIcon, X } from "@/shared/ui/icons";

export interface SignInNotice {
  icon: BocoIcon;
  title: string;
  description: string;
  cancelLabel: string;
  onCancel: () => void;
}

export function SignInScreen({ notice }: { notice?: SignInNotice }) {
  const { connect } = useMobileSession();
  const reportContentReady = useContext(SplashContentReadyContext);
  const insets = useSafeAreaInsets();
  const [foreground, muted] = useThemeColor(["foreground", "muted"]);

  useEffect(() => reportContentReady(), [reportContentReady]);

  return (
    <View className="flex-1 bg-background">
      <QrScanner onScan={async (data) => connect(await redeemMobileConnectUrl(data))} />
      {notice ? (
        <View
          className="absolute right-4 left-4 flex-row items-start gap-3 rounded-grouped bg-grouped py-3 pr-2 pl-3"
          style={{ top: insets.top + 12 }}
        >
          <View className="size-9 items-center justify-center rounded-full bg-background">
            <notice.icon size={18} color={foreground} />
          </View>
          <View accessible accessibilityRole="summary" className="min-w-0 flex-1 gap-0.5 py-0.5">
            <Typography.Paragraph className="font-medium">{notice.title}</Typography.Paragraph>
            <Typography.Paragraph type="body-sm" className="text-grouped-secondary">
              {notice.description}
            </Typography.Paragraph>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={notice.cancelLabel}
            hitSlop={8}
            onPress={notice.onCancel}
            className="size-8 items-center justify-center rounded-full"
          >
            <X size={18} color={muted} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
