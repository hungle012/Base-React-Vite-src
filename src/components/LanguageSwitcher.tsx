import { useTranslation } from "react-i18next";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? i18n.language;

  return (
    <div className="flex gap-2">
      <button
        className={`rounded-xl border px-3 py-2 text-sm ${current.startsWith("en") ? "font-bold" : ""}`}
        onClick={() => i18n.changeLanguage("en")}
        type="button"
      >
        EN
      </button>
      <button
        className={`rounded-xl border px-3 py-2 text-sm ${current.startsWith("vi") ? "font-bold" : ""}`}
        onClick={() => i18n.changeLanguage("vi")}
        type="button"
      >
        VI
      </button>
    </div>
  );
}
