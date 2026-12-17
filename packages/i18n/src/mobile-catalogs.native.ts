import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { type AppMobileMessages, enMobile } from "./messages/en/mobile";

export function mobileCatalog(locale: TranslatedLocale): PartialTranslation<AppMobileMessages> {
  switch (locale) {
    case "vi": {
      const catalog: typeof import("./messages/vi/mobile") = require("./messages/vi/mobile");
      return catalog.viMobile;
    }
    case "en":
      return enMobile;

    case "zh": {
      const catalog: typeof import("./messages/zh/mobile") = require("./messages/zh/mobile");
      return catalog.zhMobile;
    }
  }
}
