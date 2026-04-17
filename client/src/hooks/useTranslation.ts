import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/i18n/translations";

export function useTranslation() {
  const { language } = useLanguage();

  return {
    t: (key: string, replacements?: Record<string, string | number>) =>
      t(key, language, replacements),
    language,
  };
}
