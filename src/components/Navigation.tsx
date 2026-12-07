import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logo from "../assets/logo.png";

const links = [
  { href: "#prices", key: "services" as const },
  { href: "#about", key: "barbers" as const },
  { href: "#works", key: "gallery" as const },
  { href: "#reviews", key: "reviews" as const },
  { href: "#map", key: "map" as const },
];

export function Navigation() {
  const { t, language } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.querySelector(".scroll-snap-y");
    const onScroll = () => {
      const y = root ? (root as HTMLElement).scrollTop : window.scrollY;
      setIsScrolled(y > 40);
    };
    root?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      root?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const label = (key: (typeof links)[number]["key"]) => {
    if (key === "barbers") return t.hero.tabs.barbers;
    if (key === "services") return t.hero.tabs.services;
    if (key === "gallery") return t.hero.tabs.gallery;
    if (key === "reviews") return t.reviews.title;
    if (language === "ru") return "Карта";
    if (language === "ro") return "Hartă";
    return "Map";
  };

  const go = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    const root = document.querySelector(".scroll-snap-y") as HTMLElement | null;
    if (target && root) {
      root.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] w-full transition-colors duration-500 ${
          isScrolled || open ? "bg-black/90 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="relative mx-auto flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-3 sm:min-h-[72px] sm:px-8 lg:px-12">
          <a
            href="#"
            className="relative z-[110] flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <img
              src={logo}
              alt="True Men Barber"
              className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
              draggable="false"
            />
            <span className="font-display text-xl uppercase tracking-[0.08em] text-white sm:text-2xl">
              True Men
            </span>
          </a>

          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 xl:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white"
              >
                {label(l.key)}
              </a>
            ))}
          </div>

          <div className="relative z-[110] flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher />

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 xl:hidden"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-full bg-white transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[2px] w-full bg-white transition-all duration-300 ${
                    open ? "scale-x-0 opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-[2px] w-full bg-white transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[90] bg-black/95 transition-all duration-500 xl:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-2 px-8 pt-16">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
              className={`font-display text-4xl font-semibold uppercase tracking-[-0.03em] text-white transition-all duration-500 sm:text-5xl ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              {label(l.key)}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
