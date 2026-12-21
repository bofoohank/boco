import { isMobileMcpSignInReturn } from "@openbot/contracts/mcp-sign-in-return";
import { redirectIncomingLink } from "@/features/links/model/incoming-links";
import { isLiveActivityLink, liveActivityRoute } from "@/features/live-activity/model/live-activity-link";
import { isMessagingInstallReturn } from "@/features/servers/model/connectors";
import { isIncomingShareLink } from "@/features/share/model/share-link";
import { holdShareSheet } from "@/features/share/model/share-sheet-opener";
import { isVoiceCallLink, voiceCallRoute } from "@/features/voice/model/voice-call-link";
import { isWidgetLink, widgetRoute } from "@/features/widgets/model/widget-links";

export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (isMessagingInstallReturn(path)) return null;
  if (isMobileMcpSignInReturn(path)) return null;
  try {
    if (isLiveActivityLink(path)) return liveActivityRoute(path, initial);
    if (isVoiceCallLink(path)) return voiceCallRoute(initial);
    if (isWidgetLink(path)) return widgetRoute(path, initial);
    if (isIncomingShareLink(path)) {
      holdShareSheet();
      return "/incoming-share";
    }
    return redirectIncomingLink(path, initial);
  } catch {
    return "/incoming-link";
  }
}
