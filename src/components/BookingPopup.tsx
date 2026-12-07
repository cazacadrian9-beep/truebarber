import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { BookButton } from "./BookButton";

export function BookingPopup() {
  const [show, setShow] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    const lastShown = localStorage.getItem("lastBookingPopup");
    const now = Date.now();
    const threeMinutes = 3 * 60 * 1000;

    const checkPopup = () => {
      const lastShownTime = lastShown ? parseInt(lastShown) : 0;
      if (!lastShown || now - lastShownTime > threeMinutes) {
        setShow(true);
        localStorage.setItem("lastBookingPopup", now.toString());
      }
    };

    checkPopup();
    const interval = setInterval(() => {
      const currentTime = Date.now();
      const lastShownTime = localStorage.getItem("lastBookingPopup");
      if (
        !lastShownTime ||
        currentTime - parseInt(lastShownTime) > threeMinutes
      ) {
        setShow(true);
        localStorage.setItem("lastBookingPopup", currentTime.toString());
      }
    }, threeMinutes);

    return () => clearInterval(interval);
  }, []);

  if (!show) return null;

  const texts = {
    ro: {
      title: "Rezervă o tunsoare",
      subtitle: "Nu rata ocazia de a arăta perfect!",
    },
    en: {
      title: "Book a haircut",
      subtitle: "Don't miss the chance to look perfect!",
    },
    ru: {
      title: "Записаться на стрижку",
      subtitle: "Не упустите возможность выглядеть идеально!",
    },
  };

  const text = texts[language];

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6">
      <div className="relative w-full max-w-md animate-fade-in rounded-[2.5rem] bg-[#141414] p-7 shadow-dock sm:p-10">
        <button
          type="button"
          aria-label="Close"
          onClick={() => setShow(false)}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-brand">
            True Men Barber
          </p>
          <h3 className="mb-3 font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-white sm:text-5xl">
            {text.title}
          </h3>
          <p className="mb-8 text-base text-white/55 sm:text-lg">
            {text.subtitle}
          </p>

          <div onClick={() => setShow(false)}>
            <BookButton label={t.prices.bookButton} fullWidth className="justify-between" />
          </div>
        </div>
      </div>
    </div>
  );
}
