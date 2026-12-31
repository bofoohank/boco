import { TRANSLATED_LOCALES } from "@openbot/i18n/locale";
import { sourceTranslateOnce } from "@openbot/i18n/source";
import { CANCEL_TEXT, chatFailureReason } from "../messaging-types";
import { whatsAppText } from "./whatsapp-render";

const OLD_SPACER = /\n⠀{8,}\s*$/u;
const OLD_QUEUED = "Waiting: OpenBot is working on another request. The answer comes here.";
export const WHATSAPP_HISTORY_KEEP_MS = 90 * 24 * 60 * 60_000;
export const GROUP_FAILURE_PREFIX = "BO&CO · ";
export const FAILURE_NOTICE_SUFFIX = Buffer.from("OB-Notice").toString("hex").toUpperCase();
const NAMED_POSTS = ["status.messaging.delegatedTo", "status.messaging.delegatedToBusy"] as const;
const SELF_CHAT_SPAN_MS = 10_000;
const SELF_CHAT_LIMITS = [
  { windowMs: 10 * 60_000, maxSpans: 30 },
  { windowMs: 60 * 60_000, maxSpans: 120 },
  { windowMs: 6 * 60 * 60_000, maxSpans: 360 },
] as const;
const SELF_CHAT_KEPT_MS = 6 * 60 * 60_000;
const SELF_CHAT_PAUSE_MS = 10 * 60_000;

let known: {
  posts: ReadonlySet<string>;
  menus: readonly string[];
  named: readonly { start: string; end: string }[];
} | null = null;

function openBotPosts(): NonNullable<typeof known> {
  const named: { start: string; end: string }[] = [];
  const menus = new Set<string>();
  for (const locale of TRANSLATED_LOCALES) {
    const t = sourceTranslateOnce(locale);
    for (const key of NAMED_POSTS) {
      const [start, end] = whatsAppText(t(key, { agent: "{name}" })).split("{name}");
      if (start !== undefined && end !== undefined && (start || end)) named.push({ start, end });
    }
    menus.add(`\n\n${t("status.messaging.whatsappStopMenu")}`);
    menus.add(`\n\n${t("status.messaging.whatsappApprovalMenu")}`);
  }
  known ??= {
    posts: new Set([
      OLD_QUEUED,
      ...TRANSLATED_LOCALES.flatMap((locale) => {
        const t = sourceTranslateOnce(locale);
        return [
          t("status.messaging.stopped"),
          t("status.messaging.queued"),
          t("status.messaging.busy"),
          t("status.messaging.failed"),
          t("status.messaging.stalled"),
          t("status.messaging.noAnswer"),
          t("status.messaging.delegated"),
          t("status.messaging.delegatedBehindOtherWork"),
          t("status.messaging.whatsappNoAgent"),
          t("status.messaging.whatsappGroupFailed"),
          t("status.messaging.whatsappWelcomeOwn"),
          t("status.messaging.whatsappWelcomeDedicated"),
          t("status.messaging.whatsappOtherOpenBot"),
          t("status.messaging.whatsappPaused"),
        ];
      }),
    ]),
    menus: [...menus],
    named,
  };
  return known;
}

export function isFailureNoticeId(id: string): boolean {
  return id.length === 40 && id.startsWith("3EB0") && id.endsWith(FAILURE_NOTICE_SUFFIX);
}

export function isOtherOpenBotPost(text: string): boolean {
  const { posts, menus, named } = openBotPosts();
  const trimmed = text.trim();
  return (
    OLD_SPACER.test(text) ||
    (trimmed.startsWith(GROUP_FAILURE_PREFIX) && trimmed.includes("\n")) ||
    posts.has(trimmed) ||
    named.some(
      ({ start, end }) =>
        trimmed.length > start.length + end.length && trimmed.startsWith(start) && trimmed.endsWith(end),
    ) ||
    chatFailureReason(trimmed) !== null ||
    menus.some((menu) => trimmed.endsWith(menu))
  );
}

export class WhatsAppSelfChatLimit {
  #spans = new Set<number>();
  #pausedUntil = 0;

  check(at: number, text: string): "allow" | "pause" | "paused" {
    if (CANCEL_TEXT.test(text.trim())) return "allow";
    if (at < this.#pausedUntil) return "paused";
    const span = Math.floor(at / SELF_CHAT_SPAN_MS);
    const spanOf = (msAgo: number) => Math.floor((at - msAgo) / SELF_CHAT_SPAN_MS);
    for (const kept of this.#spans) if (kept <= spanOf(SELF_CHAT_KEPT_MS)) this.#spans.delete(kept);
    this.#spans.add(span);
    const over = SELF_CHAT_LIMITS.some(({ windowMs, maxSpans }) => {
      const oldest = spanOf(windowMs);
      let count = 0;
      for (const kept of this.#spans) if (kept > oldest) count += 1;
      return count > maxSpans;
    });
    if (!over) return "allow";
    this.#spans.clear();
    this.#pausedUntil = at + SELF_CHAT_PAUSE_MS;
    return "pause";
  }
}
