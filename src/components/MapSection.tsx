import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { MAPS_EMBED_URL, MAPS_DIRECTIONS_URL } from "../constants";
import { BookButton } from "./BookButton";

export function MapSection() {
  const { t } = useLanguage();

  const schedule = [
    { day: t.schedule.monday, hours: t.schedule.closed },
    { day: t.schedule.tuesday, hours: t.info.hours },
    { day: t.schedule.wednesday, hours: t.info.hours },
    { day: t.schedule.thursday, hours: t.info.hours },
    { day: t.schedule.friday, hours: t.info.hours },
    { day: t.schedule.saturday, hours: t.info.hours },
    { day: t.schedule.sunday, hours: t.schedule.closed },
  ];

  return (
    <section
      id="map"
      className="section-screen relative flex min-h-[100svh] flex-col overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0">
        <iframe
          src={MAPS_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full scale-[1.02] grayscale-[15%] contrast-[1.05]"
          title="True Men Barber map"
        />
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-[1] cursor-pointer max-lg:hidden"
          aria-label="Open directions in Google Maps"
          style={{ left: "42%" }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black via-black/80 to-black/55 lg:bg-gradient-to-r lg:from-black lg:via-black/75 lg:to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-[2] hidden w-[55%] bg-gradient-to-r from-black via-black/60 to-transparent lg:block"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-6 pt-[4.5rem] sm:px-8 sm:pb-12 sm:pt-24 lg:px-14 xl:px-20">
        <div className="max-w-xl text-center lg:text-left">
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.28em] text-brand sm:mb-2 sm:text-xs">
            {t.about.address}
          </p>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] sm:text-5xl md:text-6xl">
            {t.map.title}
          </h2>
        </div>

        <div className="mt-4 grid max-w-xl gap-3 sm:mt-10 sm:gap-7 lg:mt-0">
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-2.5 transition-colors hover:text-brand sm:gap-3"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand sm:h-9 sm:w-9">
              <MapPin className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
            </span>
            <span>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40 sm:text-[10px]">
                {t.about.address}
              </span>
              <span className="mt-0.5 block font-display text-base font-semibold uppercase tracking-[-0.02em] sm:mt-1 sm:text-2xl">
                {t.map.address}
              </span>
            </span>
          </a>

          <div className="flex items-start gap-2.5 sm:gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand sm:h-9 sm:w-9">
              <Phone className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
            </span>
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-white/40 sm:text-[10px]">
                {t.about.phone}
              </p>
              <a
                href="tel:069019141"
                className="mt-0.5 block text-base transition-colors hover:text-brand sm:mt-1 sm:text-lg"
              >
                0690 19 141
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand sm:h-9 sm:w-9">
              <Clock className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
            </span>
            <div className="flex-1">
              <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-white/40 sm:mb-2 sm:text-[10px]">
                {t.about.schedule}
              </p>
              <div className="max-w-xs space-y-0.5 text-xs sm:hidden">
                <div className="flex justify-between gap-3">
                  <span className="text-white/45">
                    {t.schedule.tuesday}–{t.schedule.saturday}
                  </span>
                  <span>{t.info.hours}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/45">
                    {t.schedule.monday}/{t.schedule.sunday}
                  </span>
                  <span className="text-white/30">{t.schedule.closed}</span>
                </div>
              </div>
              <div className="hidden max-w-xs space-y-1.5 text-sm sm:block">
                {schedule.map((s) => (
                  <div
                    key={s.day}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-white/45">{s.day}</span>
                    <span
                      className={
                        s.hours === t.schedule.closed
                          ? "text-white/30"
                          : "text-white"
                      }
                    >
                      {s.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
            <BookButton label={t.hero.bookButton} />
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white sm:text-[11px]"
            >
              Open in Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
