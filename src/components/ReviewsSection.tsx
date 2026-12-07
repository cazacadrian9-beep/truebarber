import { Star, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { reviews, GOOGLE_REVIEWS_URL } from "../constants";

export function ReviewsSection() {
  const { t, language } = useLanguage();

  return (
    <section
      id="reviews"
      className="section-screen flex flex-col justify-center overflow-hidden bg-black py-4 sm:py-24"
    >
      <div className="mb-4 w-full px-4 text-center sm:mb-14 sm:px-8 lg:px-14 xl:px-20">
        <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-brand sm:mb-3 sm:text-xs">
          Google
        </p>
        <h2 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] sm:text-5xl md:text-6xl">
          {t.reviews.title}
        </h2>
        <div className="mt-2.5 flex items-center justify-center gap-2 sm:mt-5 sm:gap-2.5">
          <Star className="h-4 w-4 fill-brand text-brand sm:h-6 sm:w-6" />
          <span className="text-base font-medium sm:text-2xl">5.0</span>
          <span className="text-xs text-white/35 sm:text-base">
            · 38 {t.reviews.reviews}
          </span>
        </div>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white sm:mt-5 sm:text-[11px]"
        >
          {t.reviews.allOnGoogle}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="relative">
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory sm:gap-6 sm:px-8 lg:px-14 xl:px-20 [&::-webkit-scrollbar]:hidden">
          {reviews.map((review, index) => (
            <article
              key={`${review.name.en}-${index}`}
              className="soft-panel-dark flex min-h-[220px] w-[min(78vw,300px)] shrink-0 snap-start flex-col rounded-[1.5rem] p-5 ring-1 ring-white/10 sm:min-h-[360px] sm:w-[400px] sm:rounded-[2rem] sm:p-9"
            >
              <div className="mb-3 flex items-center justify-between gap-3 sm:mb-6">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-brand text-brand sm:h-4 sm:w-4"
                    />
                  ))}
                </div>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[8px] uppercase tracking-[0.14em] text-white/40 sm:px-2.5 sm:py-1 sm:text-[9px]">
                  {review.source}
                </span>
              </div>
              <p className="line-clamp-5 flex-1 text-sm leading-relaxed text-white/70 sm:line-clamp-none sm:text-base sm:leading-[1.75]">
                {review.text[language]}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3 sm:mt-8 sm:pt-5">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6F3417]/25 text-[10px] font-semibold uppercase text-[#6F3417] sm:h-10 sm:w-10 sm:text-xs">
                    {review.name[language].slice(0, 1)}
                  </span>
                  <span className="font-display text-sm uppercase tracking-[0.04em] text-white sm:text-lg">
                    {review.name[language]}
                  </span>
                </div>
                <span className="text-[10px] text-white/30 sm:text-[11px]">
                  {review.date[language]}
                </span>
              </div>
            </article>
          ))}

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[220px] w-[min(60vw,240px)] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-[1.5rem] border border-dashed border-white/20 bg-white/[0.03] p-6 text-center transition-colors hover:border-[#6F3417]/50 hover:bg-[#6F3417]/10 sm:min-h-[360px] sm:w-[320px] sm:rounded-[2rem] sm:gap-4 sm:p-8"
          >
            <Star className="h-7 w-7 text-brand sm:h-9 sm:w-9" />
            <p className="font-display text-base uppercase tracking-[-0.02em] sm:text-xl">
              {t.reviews.allOnGoogle}
            </p>
            <p className="text-[10px] text-white/40 sm:text-xs">Google Maps</p>
          </a>
        </div>
      </div>
    </section>
  );
}
