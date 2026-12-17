import type { TranslatedLocale } from "./locale";
import type { PartialTranslation } from "./message";
import { source as en } from "./messages/en/source";

export function sourceTranslation(locale: TranslatedLocale): PartialTranslation<typeof en> {
  switch (locale) {
    case "vi": {
      const catalog: typeof import("./messages/vi/source") = require("./messages/vi/source");
      return catalog.source;
    }
    case "en":
      return en;

    case "zh": {
      const catalog: typeof import("./messages/zh/source") = require("./messages/zh/source");
      return catalog.source;
    }
  }
}
