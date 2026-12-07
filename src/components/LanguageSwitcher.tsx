import { useLanguage } from "../contexts/LanguageContext";

const langs = ["ro", "ru", "en"] as const;

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      {langs.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`text-[10px] font-medium uppercase tracking-[0.18em] transition-colors sm:text-[11px] ${
            language === lang
              ? "text-white"
              : "text-white/35 hover:text-white/70"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
