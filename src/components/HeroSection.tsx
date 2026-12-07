import heroBarbers from "../assets/hero-barbers.png";
import founder from "../assets/founder.png";
import founderDenis from "../assets/founderDenis.webp";
import { useLanguage } from "../contexts/LanguageContext";
import { BookButton } from "./BookButton";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <header className="section-screen relative flex h-[100svh] max-h-[100svh] flex-col overflow-hidden bg-black pt-[4.25rem] text-white lg:h-auto lg:max-h-none lg:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[14%] z-0 select-none overflow-hidden px-2 lg:top-[12%] lg:px-0"
      >
        {/* Mobile: stacked so it fits + clearly white */}
        <p className="text-center font-display text-[22vw] font-semibold uppercase leading-[0.85] tracking-[-0.04em] text-white/55 lg:hidden">
          <span className="block">TRUE</span>
          <span className="block">MEN</span>
        </p>
        {/* Desktop: one line, softer */}
        <p className="hidden whitespace-nowrap text-center font-display text-[18vw] font-semibold leading-none tracking-[-0.04em] text-white/[0.14] lg:block">
          TRUE MEN
        </p>
      </div>

      {/* —— Mobile: big photo + right-side CTA —— */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-3 pb-4 pt-1 lg:hidden">
        <div className="relative mx-auto flex min-h-0 w-full max-w-md flex-1 items-end justify-center">
          <img
            src={heroBarbers}
            alt="Adrian and Denis — True Men Barber"
            draggable="false"
            className="h-full w-full object-contain object-bottom"
          />

          {/* Right thumb zone */}
          <div className="absolute bottom-3 right-1 z-10 flex flex-col items-end gap-3">
            <p className="max-w-[5.5rem] text-right font-display text-[11px] font-semibold uppercase leading-[1.15] tracking-[0.06em] text-white/70">
              {t.hero.line1}
              <br />
              {t.hero.line2}
            </p>
            <BookButton label={t.hero.bookButton} />
          </div>
        </div>
      </div>

      {/* Desktop: vertical edge label */}
      <p
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 z-20 hidden origin-center -translate-y-1/2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.32em] text-white/40 lg:block xl:left-5"
        style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
      >
        Chișinău · {t.hero.tagline}
      </p>

      {/* —— Desktop —— */}
      <div className="relative z-10 mx-auto hidden min-h-[calc(100svh-6rem)] w-full max-w-[1600px] flex-col px-6 pb-20 pt-8 sm:px-10 lg:flex lg:px-14 xl:px-20">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_minmax(0,0.55fr)] lg:gap-14 xl:gap-16">
          <div className="flex flex-col self-center pl-6 xl:pl-8">
            <h1 className="font-display text-[clamp(3.5rem,6.5vw,6.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              <span className="block whitespace-nowrap">{t.hero.line1}</span>
              <span className="mt-4 block whitespace-nowrap sm:mt-5">
                {t.hero.line2}
              </span>
            </h1>

            <p className="mt-12 max-w-[18rem] text-[15px] font-normal leading-[1.7] text-white/45">
              {t.hero.subtitle}
            </p>

            <BookButton label={t.hero.bookButton} className="mt-14" />
          </div>

          <div>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-lg overflow-hidden rounded-[2.5rem] lg:max-h-[75vh] lg:max-w-none lg:rounded-[3rem]">
              <img
                src={heroBarbers}
                alt="Adrian and Denis — True Men Barber, Chișinău"
                draggable="false"
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
          </div>

          <div className="hidden h-full flex-col justify-end py-4 lg:flex">
            <div className="flex gap-3">
              <img
                src={founder}
                alt="Adrian"
                className="h-28 w-20 object-cover grayscale"
              />
              <img
                src={founderDenis}
                alt="Denis"
                className="h-28 w-20 object-cover object-[50%_10%] grayscale"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/25">
            Strada Ivan Zaikin 74
          </p>
          <a
            href="#prices"
            className="text-[11px] uppercase tracking-[0.24em] text-white/40 transition-colors hover:text-white"
          >
            {t.hero.pricesButton}
          </a>
        </div>
      </div>
    </header>
  );
}
