import { useI18n } from "../i18n";

export function LanguageToggle() {
  const { language, t, toggleLanguage } = useI18n();
  const label = t(
    language === "en" ? "Switch to Chinese" : "Switch to English",
  );
  return (
    <button
      className="button quiet language-button"
      onClick={toggleLanguage}
      aria-label={label}
      title={label}
    >
      <span lang={language === "en" ? "zh-CN" : "en"}>
        {language === "en" ? "中文" : "English"}
      </span>
    </button>
  );
}
