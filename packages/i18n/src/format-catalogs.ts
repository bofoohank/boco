import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { messages as en } from "./messages/en/format";
import { messages as vi } from "./messages/vi/format";
import { messages as zh } from "./messages/zh/format";

const catalogs = { vi, en, zh } as const;

export function formatTranslation(locale: TranslatedLocale): PartialTranslation<typeof en> | undefined {
  return catalogs[locale];
}
