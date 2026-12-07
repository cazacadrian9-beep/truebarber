import { Phone, MapPin, Clock } from "lucide-react";
import founderImage from "../assets/founder.png";
import founderDenisImage from "../assets/founderDenis.webp";
import { useLanguage } from "../contexts/LanguageContext";
import { BookButton } from "./BookButton";

export function AboutSection() {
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
      id="about"
      className="section-screen flex flex-col justify-center bg-black"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-4 py-3 sm:px-10 sm:py-16 lg:px-14 xl:px-20">
        <div className="mb-3 text-center sm:mb-4 lg:mb-5">
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.28em] text-brand sm:mb-2 sm:text-xs">
            {t.about.title}
          </p>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] sm:text-5xl">
            True Men
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 lg:gap-5 lg:items-stretch">
          <div className="soft-panel-dark flex flex-col justify-center px-3 py-3.5 sm:px-7 sm:py-7 lg:col-span-5">
            <div className="flex items-center justify-center gap-4 sm:gap-7">
              <div className="flex flex-col items-center">
                <div className="mb-1.5 h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-[#6F3417]/70 sm:mb-2 sm:h-28 sm:w-28">
                  <img
                    src={founderImage}
                    alt="Adrian"
                    className="h-full w-full object-cover grayscale transition duration-500 hover:grayscale-0"
                  />
                </div>
                <p className="text-xs font-medium text-white sm:text-sm">
                  {t.about.founderName1}
                </p>
                <p className="mt-1 rounded-full bg-brand px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.14em] text-white sm:px-2.5 sm:text-[9px]">
                  {t.about.founderTitle}
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="mb-1.5 h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-[#6F3417]/70 sm:mb-2 sm:h-28 sm:w-28">
                  <img
                    src={founderDenisImage}
                    alt="Denis"
                    className="h-full w-full object-cover object-[50%_5%] grayscale transition duration-500 hover:grayscale-0"
                  />
                </div>
                <p className="text-xs font-medium text-white sm:text-sm">
                  {t.about.founderName2}
                </p>
                <p className="mt-1 rounded-full bg-brand px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.14em] text-white sm:px-2.5 sm:text-[9px]">
                  {t.about.founderTitle}
                </p>
              </div>
            </div>
            <p className="mx-auto mt-2.5 hidden max-w-sm text-center text-sm leading-relaxed text-white/50 italic sm:mt-5 sm:block">
              {t.about.founderQuote}
            </p>
          </div>

          <div className="soft-panel flex flex-col px-3 py-3.5 sm:px-7 sm:py-7 lg:col-span-7">
            <p className="text-xs leading-snug text-black/65 sm:text-sm sm:leading-relaxed">
              <strong className="text-black">True Men Barber</strong>{" "}
              <span className="hidden sm:inline">{t.about.text1}</span>
              <span className="sm:hidden">{t.hero.tagline}.</span>
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
              {Object.values(t.about.features).map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-black bg-transparent px-2 py-1 text-[8px] font-medium uppercase tracking-[0.08em] text-black transition-all duration-300 hover:bg-black hover:text-white active:bg-black active:text-white sm:border-2 sm:px-3 sm:py-1.5 sm:text-[10px]"
                >
                  {feature}
                </span>
              ))}
            </div>

            <div className="mt-2.5 grid flex-1 grid-cols-1 gap-2.5 rounded-[1.25rem] bg-black p-3 text-white sm:mt-4 sm:grid-cols-2 sm:gap-4 sm:rounded-[1.5rem] sm:p-5">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand sm:h-8 sm:w-8">
                    <MapPin className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5" />
                  </span>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-white/35 sm:text-[9px]">
                      {t.about.address}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm">{t.map.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand sm:h-8 sm:w-8">
                    <Phone className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5" />
                  </span>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-white/35 sm:text-[9px]">
                      {t.about.phone}
                    </p>
                    <a
                      href="tel:069019141"
                      className="mt-0.5 block text-xs transition-colors hover:text-brand sm:text-sm"
                    >
                      0690 19 141
                    </a>
                  </div>
                </div>
                <BookButton label={t.hero.bookButton} />
              </div>

              <div className="flex items-start gap-2.5 border-t border-white/10 pt-2.5 sm:gap-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand sm:h-8 sm:w-8">
                  <Clock className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5" />
                </span>
                <div className="flex-1">
                  <p className="mb-1 text-[8px] uppercase tracking-[0.16em] text-white/35 sm:mb-2 sm:text-[9px]">
                    {t.about.schedule}
                  </p>
                  {/* Mobile: compact hours */}
                  <div className="space-y-0.5 text-[11px] sm:hidden">
                    <div className="flex justify-between gap-2">
                      <span className="text-white/45">
                        {t.schedule.tuesday}–{t.schedule.saturday}
                      </span>
                      <span>{t.info.hours}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-white/45">
                        {t.schedule.monday}/{t.schedule.sunday}
                      </span>
                      <span className="text-white/30">{t.schedule.closed}</span>
                    </div>
                  </div>
                  <div className="hidden space-y-1 text-sm sm:block">
                    {schedule.map((s) => (
                      <div
                        key={s.day}
                        className="flex items-center justify-between gap-2"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
