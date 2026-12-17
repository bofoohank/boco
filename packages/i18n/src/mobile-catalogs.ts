import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { type AppMobileMessages, enMobile } from "./messages/en/mobile";
import { viMobile } from "./messages/vi/mobile";
import { zhMobile } from "./messages/zh/mobile";

const catalogs = {
  vi: viMobile,
  en: enMobile,
  zh: zhMobile,
} as const;

export function mobileCatalog(locale: TranslatedLocale): PartialTranslation<AppMobileMessages> {
  return catalogs[locale];
}
