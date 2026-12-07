import { useState } from "react";
import { Instagram, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { INSTAGRAM_URL, BOOKING_URL } from "../constants";
import logo from "../assets/logo.png";

type LegalTab = "privacy" | "cookies" | "booking" | null;

export function Footer() {
  const { t } = useLanguage();
  const [legal, setLegal] = useState<LegalTab>(null);

  const legalBody =
    legal === "privacy"
      ? t.footer.privacyText
      : legal === "cookies"
        ? t.footer.cookiesText
        : legal === "booking"
          ? t.footer.bookingText
          : "";

  const legalTitle =
    legal === "privacy"
      ? t.footer.privacy
      : legal === "cookies"
        ? t.footer.cookies
        : legal === "booking"
          ? t.footer.booking
          : "";

  return (
    <>
      <footer className="relative z-10 border-t border-white/10 bg-black py-12 sm:py-14">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14 xl:px-20">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="True Men Barber"
                className="h-14 w-14 rounded-full object-cover sm:h-16 sm:w-16"
                draggable="false"
              />
              <p className="font-display text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
                True Men
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/40">
              {t.footer.tagline}
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-brand"
            >
              <Instagram className="h-4 w-4" />
              <span>@true_men_barber</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-3">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">
                {t.footer.navigate}
              </p>
              <ul className="space-y-2 text-sm text-white/55">
                <li>
                  <a href="#about" className="hover:text-white">
                    {t.about.title}
                  </a>
                </li>
                <li>
                  <a href="#prices" className="hover:text-white">
                    {t.hero.tabs.services}
                  </a>
                </li>
                <li>
                  <a href="#works" className="hover:text-white">
                    {t.works.title}
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white">
                    {t.reviews.title}
                  </a>
                </li>
                <li>
                  <a href="#map" className="hover:text-white">
                    {t.map.title}
                  </a>
                </li>
              </ul>
            </div>

            <div id="footer-legal">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">
                {t.footer.legal}
              </p>
              <ul className="space-y-2 text-sm text-white/55">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegal("privacy")}
                    className="hover:text-white"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegal("cookies")}
                    className="hover:text-white"
                  >
                    {t.footer.cookies}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegal("booking")}
                    className="hover:text-white"
                  >
                    {t.footer.booking}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">
                {t.footer.contact}
              </p>
              <ul className="space-y-2 text-sm text-white/55">
                <li>{t.map.address}</li>
                <li>
                  <a href="tel:069019141" className="hover:text-white">
                    0690 19 141
                  </a>
                </li>
                <li>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Alteg.io
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1600px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-xs text-white/30 sm:flex-row sm:px-10 lg:px-14 xl:px-20">
          <p>{t.footer.copyright}</p>
          <p>
            Powered by{" "}
            <a
              href="https://ethoit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand transition-colors hover:text-white"
            >
              EthoIT
            </a>
          </p>
        </div>
      </footer>

      {legal && (
        <div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setLegal(null)}
        >
          <div
            className="relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] bg-[#141414] p-6 ring-1 ring-white/10 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLegal(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="pr-10 font-display text-2xl uppercase tracking-[-0.02em]">
              {legalTitle}
            </h3>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-white/55">
              {legalBody}
            </p>
            {legal === "booking" && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-book mt-6"
              >
                <span className="btn-book-label">{t.hero.bookButton}</span>
                <span className="btn-book-arrow">→</span>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
