import { useMemo, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { BookButton } from "./BookButton";

type Category = "all" | "cut" | "beard" | "complex";

export function PriceSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Category>("all");

  const categories: Category[] = ["all", "cut", "beard", "complex"];

  const filtered = useMemo(
    () =>
      active === "all"
        ? t.services
        : t.services.filter((s) => s.category === active),
    [active, t.services]
  );

  return (
    <section
      id="prices"
      className="section-screen flex flex-col justify-center overflow-hidden bg-black py-4 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-4 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-3 text-center sm:mb-10">
          <div className="mb-2 hidden items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/30 sm:mb-4 sm:flex sm:text-[11px]">
            <span>True Men · Chișinău</span>
            <span>Ivan Zaikin 74</span>
          </div>
          <h2 className="font-display text-[clamp(2.5rem,14vw,8rem)] font-bold uppercase leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_white] sm:[-webkit-text-stroke:2px_white]">
            {t.prices.title}
          </h2>
          <p className="mt-2 hidden text-[10px] uppercase tracking-[0.4em] text-white/40 sm:mt-5 sm:block sm:text-xs sm:tracking-[0.5em]">
            {t.prices.hint}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.prices.services}
          className="mb-3 flex justify-center sm:mb-10"
        >
          <div className="inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-white/15 bg-white/[0.03] p-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1 sm:p-1.5 [&::-webkit-scrollbar]:hidden">
            {categories.map((id) => {
              const selected = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(id)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] transition-all duration-300 sm:px-6 sm:py-2.5 sm:text-[11px] ${
                    selected
                      ? "bg-white text-black"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  {t.prices.categories[id]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={active}
          className="grid animate-[fadeIn_0.35s_ease] grid-cols-1 gap-x-16 border-t border-white/15 md:grid-cols-2 xl:gap-x-24"
        >
          {filtered.map((service) => (
            <article
              key={`${active}-${service.name}`}
              className="group flex items-center justify-between gap-4 border-b border-white/12 py-2.5 sm:gap-6 sm:py-7"
            >
              <div className="min-w-0">
                <h3 className="font-display text-[clamp(1.15rem,5vw,2.5rem)] font-semibold uppercase leading-none tracking-[-0.02em] text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_rgba(255,255,255,0.85)] group-hover:text-white group-hover:[-webkit-text-stroke:0]">
                  {service.name}
                </h3>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/35 sm:mt-2 sm:text-[11px]">
                  {service.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-[clamp(1.1rem,4vw,2rem)] font-semibold leading-none tracking-[-0.02em] text-white">
                  {service.price}
                </p>
                <p className="mt-0.5 text-[8px] uppercase tracking-[0.18em] text-white/30 sm:mt-1.5 sm:text-[9px]">
                  MDL
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-4 sm:mt-10 sm:flex-row sm:gap-5 sm:pt-8">
          <p className="hidden text-[10px] uppercase tracking-[0.2em] text-white/30 sm:block sm:text-[11px]">
            {t.info.hours} · {t.info.softdrink}
          </p>
          <BookButton label={t.prices.bookButton} />
        </div>
      </div>
    </section>
  );
}
