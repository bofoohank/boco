import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { type AppMessages, en } from "./messages/en/index";
import { vi } from "./messages/vi/index";
import { zh } from "./messages/zh/index";

const catalogs = { vi, en, zh } as const;

export function appTranslation(locale: TranslatedLocale): PartialTranslation<AppMessages> | undefined {
  return catalogs[locale];
}
