import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const accepted = localStorage.getItem("cookiesAccepted");
    if (!accepted) {
      setTimeout(() => setShow(true), 1000);
    }
  }, []);

  if (!show) return null;

  const texts = {
    ro: {
      message:
        "Folosim cookie-uri esențiale pentru limbă și consimțământ. Nu folosim cookie-uri publicitare.",
      accept: "Accept",
      more: "Detalii",
    },
    en: {
      message:
        "We use essential cookies for language and consent. No advertising cookies.",
      accept: "Accept",
      more: "Details",
    },
    ru: {
      message:
        "Используем необходимые cookie для языка и согласия. Рекламные cookie не используем.",
      accept: "Принять",
      more: "Подробнее",
    },
  };

  const text = texts[language];

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[125] sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md">
      <div className="flex flex-col gap-3 rounded-3xl bg-surface-raised/95 p-4 shadow-dock backdrop-blur-xl ring-1 ring-white/10 sm:p-5">
        <p className="text-sm leading-relaxed text-white/70">{text.message}</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              localStorage.setItem("cookiesAccepted", "true");
              setShow(false);
            }}
            className="btn-pill flex-1 py-2.5 text-xs"
          >
            {text.accept}
          </button>
          <a
            href="#footer-legal"
            onClick={() => {
              localStorage.setItem("cookiesAccepted", "true");
              setShow(false);
            }}
            className="rounded-full px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-white"
          >
            {text.more}
          </a>
        </div>
      </div>
    </div>
  );
}
