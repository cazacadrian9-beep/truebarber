import { useEffect, useRef, useState } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { INSTAGRAM_URL } from "../constants";
import {
  CLIENTS_HIGHLIGHT_URL,
  clientsStories,
} from "../constants/clientsStories";

export function WorksSection() {
  const titleRef = useScrollAnimation();
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const items = Array.from(
      root.querySelectorAll<HTMLElement>("[data-story-item]")
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          const video = el.querySelector("video");
          const index = Number(el.dataset.index || 0);

          if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
            setActive(index);
            if (video) void video.play().catch(() => undefined);
          } else if (video) {
            video.pause();
            video.currentTime = 0;
          }
        });
      },
      { root, threshold: [0.55] }
    );

    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="works"
      className="section-screen flex flex-col justify-center bg-black py-4 sm:py-12"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-10 lg:px-14 xl:px-20">
        <div
          ref={titleRef.ref}
          className={`mb-3 text-center transition-all duration-1000 sm:mb-7 ${
            titleRef.isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <p className="section-label !mb-1 sm:!mb-2">Clients · Instagram</p>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] sm:text-4xl md:text-5xl">
            {t.works.title}
          </h2>
          <p className="mx-auto mt-2 hidden max-w-md text-sm leading-relaxed text-white/45 sm:block">
            {t.works.description}
          </p>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3 sm:px-10 lg:px-14 xl:px-20 [&::-webkit-scrollbar]:hidden"
      >
        {clientsStories.map((story, index) => (
          <article
            key={story.id}
            data-story-item
            data-index={index}
            className={`relative h-[38vh] max-h-[340px] w-[30vw] max-w-[140px] shrink-0 snap-start overflow-hidden rounded-xl transition-opacity duration-300 sm:h-[42vh] sm:max-h-[420px] sm:w-[min(18vw,220px)] sm:max-w-none sm:rounded-2xl ${
              active === index ? "opacity-100" : "opacity-80"
            }`}
          >
            {story.type === "video" ? (
              <video
                src={story.src}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                playsInline
                loop
                preload="metadata"
              />
            ) : (
              <img
                src={story.src}
                alt={`True Men Barber work ${story.id}`}
                className="absolute inset-0 h-full w-full object-cover"
                draggable="false"
              />
            )}
          </article>
        ))}
      </div>

      <div className="mx-auto mt-4 flex w-full max-w-[1600px] flex-col items-center gap-2 px-4 sm:mt-6 sm:gap-3 sm:px-10 lg:px-14 xl:px-20">
        <a
          href={CLIENTS_HIGHLIGHT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-book group"
        >
          <span className="inline-flex items-center gap-2 pl-1">
            <Instagram className="h-4 w-4" />
            <span className="btn-book-label !pr-0">Clients on Instagram</span>
          </span>
          <span className="btn-book-arrow">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:rotate-[90deg]" />
          </span>
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-[11px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white sm:inline"
        >
          {t.works.instagramLink} →
        </a>
      </div>
    </section>
  );
}
