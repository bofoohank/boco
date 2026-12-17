import { APP_LANGUAGES, type AppLanguage } from "@openbot/contracts/app-language";

export interface AppLanguageOption {
  readonly id: AppLanguage;
  readonly label: string;
  readonly lang?: string;
}

const LABELS: Record<AppLanguage, AppLanguageOption> = {
  system: { id: "system", label: "Theo hệ thống" },
  vi: { id: "vi", label: "Tiếng Việt", lang: "vi" },
  en: { id: "en", label: "English", lang: "en" },
  zh: { id: "zh", label: "简体中文", lang: "zh-CN" },
};

export const APP_LANGUAGE_OPTIONS: readonly AppLanguageOption[] = APP_LANGUAGES.map((id) => LABELS[id]);

export function appLanguageOption(id: AppLanguage): AppLanguageOption {
  return LABELS[id] ?? LABELS.system;
}

export type { AppLanguage };
