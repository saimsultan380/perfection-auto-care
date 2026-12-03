"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteContent, type GalleryItem } from "@/content/site";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  WhatsAppIcon,
} from "@/components/Icons";

interface WorkSectionProps {
  onOpenBooking: () => void;
}

const FILTERS: Array<{
  key: "all" | "ppf" | "ceramic" | "detailing";
  label: string;
}> = [
  { key: "all", label: "All Work (6)" },
  { key: "ppf", label: "Paint Protection Film" },
  { key: "ceramic", label: "Ceramic Coating" },
  { key: "detailing", label: "Detailing & Tint" },
];

export function WorkSection({ onOpenBooking }: WorkSectionProps) {
  const [filter, setFilter] = useState<"all" | "ppf" | "ceramic" | "detailing">(
    "all"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const gallery = siteContent.workSection.gallery;
  const visibleItems: GalleryItem[] =
    filter === "all"
      ? gallery
      : gallery.filter((item) => item.categoryKey === filter);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, gallery.length]);

  const activeLightbox =
    lightboxIndex !== null ? gallery[lightboxIndex] : null;

  return (
    <section
      id="work"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header & Filter Bar */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
              {siteContent.workSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-[1.03] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.workSection.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {siteContent.workSection.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by service"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`min-h-[38px] rounded-md border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--border-btn)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Studio Reel (Prado Walkaround) */}
        <div className="studio-card reveal-item mb-12 bg-[var(--bg-surface)] p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[10/11] w-full overflow-hidden rounded-lg border border-[var(--border-card)] bg-black">
                <video
                  ref={videoRef}
                  src={siteContent.workSection.featuredReel.videoSrc}
                  poster={siteContent.workSection.featuredReel.posterSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="rounded-md border border-white/25 bg-black/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f0f3f5] transition-colors hover:border-[#00d4e6] cursor-pointer"
                  >
                    {isPlaying ? "Pause" : "Play"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="rounded-md border border-white/25 bg-black/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f0f3f5] transition-colors hover:border-[#00d4e6] cursor-pointer"
                  >
                    {isMuted ? "Muted" : "Audio On"}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                {siteContent.workSection.featuredReel.badge}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {siteContent.workSection.featuredReel.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {siteContent.workSection.featuredReel.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-2">
                {siteContent.workSection.featuredReel.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-primary)] sm:text-sm"
                  >
                    <CheckIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="studio-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book This Treatment</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Photo Archive Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const globalIndex = gallery.findIndex((g) => g.id === item.id);
            const isLead = idx === 0 && filter === "all";
            return (
              <figure
                key={item.id}
                className={`studio-card group overflow-hidden bg-[var(--bg-surface)] hover:-translate-y-1 ${
                  isLead ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  aria-label={`Open full view of ${item.title}`}
                  className="block w-full text-left cursor-pointer"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[var(--media-bg)] ${
                      isLead ? "aspect-[16/10]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 100vw, 64vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                      }
                      className="studio-grade object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-45" />
                  </div>

                  <figcaption className="flex items-start justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {item.category} &middot; {item.vehicle}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Studio Lightbox Dialog */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-primary)] lg:flex-row"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close vehicle preview"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-black/80 text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-black p-3 sm:min-h-[420px]">
              <Image
                src={activeLightbox.image}
                alt={activeLightbox.title}
                width={768}
                height={1024}
                className="max-h-[55vh] w-auto max-w-full object-contain lg:max-h-[82vh]"
              />
              <div className="absolute bottom-3 left-3 flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + gallery.length) % gallery.length
                    )
                  }
                  aria-label="Previous vehicle"
                  className="border border-white/25 bg-black/80 px-3 py-1.5 text-xs uppercase tracking-widest text-white hover:border-[var(--accent)] cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % gallery.length)
                  }
                  aria-label="Next vehicle"
                  className="border border-white/25 bg-black/80 px-3 py-1.5 text-xs uppercase tracking-widest text-white hover:border-[var(--accent)] cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="flex w-full flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:w-80 lg:border-l lg:border-t-0">
              <div>
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="uppercase tracking-[0.14em] text-[var(--accent)]">
                    {activeLightbox.category}
                  </span>
                  <span className="font-mono">
                    0{lightboxIndex + 1} / 0{gallery.length}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {activeLightbox.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {activeLightbox.vehicle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeLightbox.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeLightbox.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <a
                  href={`https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Perfection Auto Care, I saw the ${activeLightbox.title} in your studio gallery and would like to inquire for my vehicle.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
