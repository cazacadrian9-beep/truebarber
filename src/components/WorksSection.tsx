import { useEffect, useRef, useState } from "react";
import { Instagram, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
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
  const viewerVideoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  const openViewer = (index: number) => {
    setViewerIndex(index);
    requestAnimationFrame(() => setViewerOpen(true));
  };

  const closeViewer = () => {
    setViewerOpen(false);
    window.setTimeout(() => setViewerIndex(null), 280);
  };

  const goPrev = () => {
    setViewerIndex((i) =>
      i === null ? i : (i - 1 + clientsStories.length) % clientsStories.length
    );
  };

  const goNext = () => {
    setViewerIndex((i) =>
      i === null ? i : (i + 1) % clientsStories.length
    );
  };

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
            if (video && viewerIndex === null) {
              void video.play().catch(() => undefined);
            }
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
  }, [viewerIndex]);

  useEffect(() => {
    if (viewerIndex === null) return;

    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [viewerIndex]);

  useEffect(() => {
    const video = viewerVideoRef.current;
    if (!video || viewerIndex === null) return;
    const story = clientsStories[viewerIndex];
    if (story?.type !== "video") return;
    video.currentTime = 0;
    void video.play().catch(() => undefined);
  }, [viewerIndex, viewerOpen]);

  const current =
    viewerIndex !== null ? clientsStories[viewerIndex] : null;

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
          <button
            key={story.id}
            type="button"
            data-story-item
            data-index={index}
            onClick={() => openViewer(index)}
            className={`group relative h-[38vh] max-h-[340px] w-[30vw] max-w-[140px] shrink-0 snap-start overflow-hidden rounded-xl text-left transition-all duration-300 sm:h-[42vh] sm:max-h-[420px] sm:w-[min(18vw,220px)] sm:max-w-none sm:rounded-2xl ${
              active === index ? "opacity-100" : "opacity-80"
            } hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand`}
          >
            {story.type === "video" ? (
              <video
                src={story.src}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                muted
                playsInline
                loop
                preload="metadata"
              />
            ) : (
              <img
                src={story.src}
                alt={`True Men Barber work ${story.id}`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                draggable="false"
              />
            )}
            {story.type === "video" && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
                  <span className="ml-0.5 border-y-[7px] border-l-[12px] border-y-transparent border-l-black" />
                </span>
              </span>
            )}
          </button>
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

      {/* Lightbox viewer */}
      {viewerIndex !== null && current && (
        <div
          className={`fixed inset-0 z-[140] flex items-center justify-center transition-all duration-300 ${
            viewerOpen
              ? "bg-black/90 opacity-100 backdrop-blur-md"
              : "bg-black/0 opacity-0 backdrop-blur-0"
          }`}
          onClick={closeViewer}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={closeViewer}
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className={`relative mx-4 aspect-[9/16] h-[min(82svh,720px)] max-w-[min(92vw,420px)] overflow-hidden rounded-[1.5rem] bg-black shadow-2xl transition-all duration-300 sm:rounded-[2rem] ${
              viewerOpen
                ? "scale-100 opacity-100"
                : "scale-90 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {current.type === "video" ? (
              <video
                key={current.id}
                ref={viewerVideoRef}
                src={current.src}
                className="h-full w-full object-cover"
                playsInline
                controls
                autoPlay
                loop
              />
            ) : (
              <img
                key={current.id}
                src={current.src}
                alt={`True Men Barber work ${current.id}`}
                className="h-full w-full object-cover"
                draggable="false"
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent" />
            <p className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.2em] text-white/70">
              {viewerIndex + 1} / {clientsStories.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
