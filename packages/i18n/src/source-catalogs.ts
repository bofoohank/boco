import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { source as en } from "./messages/en/source";
import { source as vi } from "./messages/vi/source";
import { source as zh } from "./messages/zh/source";

const catalogs = { vi, en, zh } as const;

export function sourceTranslation(locale: TranslatedLocale): PartialTranslation<typeof en> | undefined {
  return catalogs[locale];
}
