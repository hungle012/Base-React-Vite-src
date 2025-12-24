import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import en from "@src/i18n/locales/en.json";
import vi from "@src/i18n/locales/vi.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en", "vi"],
    interpolation: { escapeValue: false },
    resources: {
      en: { translation: en },
      vi: { translation: vi }
    }
  });

export default i18n;
