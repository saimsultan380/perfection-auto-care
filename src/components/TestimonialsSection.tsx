"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { siteContent } from "@/content/site";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GoogleLogoIcon,
  StarFilledIcon,
} from "@/components/Icons";

type SlideItem =
  | {
      kind: "review";
      id: number;
      name: string;
      vehicle: string;
      rating: number;
      review: string;
      verified: boolean;
    }
  | {
      kind: "studio-prompt";
      id: string;
    };

export function TestimonialsSection() {
  // Combine verified client reviews with a 3rd studio Google prompt card so desktop shows 3 cards per row without inventing fake reviews.
  const slides: SlideItem[] = [
    ...siteContent.testimonialsSection.items.map((r) => ({
      kind: "review" as const,
      ...r,
    })),
    {
      kind: "studio-prompt" as const,
      id: "pac-google-profile",
    },
  ];

  const [perView, setPerView] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerView(3);
      else if (w >= 768) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, slides.length - perView);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goTo = useCallback(
    (idx: number) => {
      if (maxIndex === 0) {
        setActiveIndex(0);
        return;
      }
      if (idx < 0) setActiveIndex(maxIndex);
      else if (idx > maxIndex) setActiveIndex(0);
      else setActiveIndex(idx);
    },
    [maxIndex]
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    el.addEventListener("keydown", onKeyDown);
    return () => el.removeEventListener("keydown", onKeyDown);
  }, [prev, next]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
  };

  const totalStops = maxIndex + 1;

  return (
    <section
      id="reviews"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header + Google Badge + Slider Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 rounded-md border border-[var(--border-card)] bg-[var(--bg-surface)] px-3 py-1.5">
              <GoogleLogoIcon className="h-4 w-4 shrink-0" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                Google Reviews
              </span>
              <span className="flex items-center gap-0.5 text-[#FBBC05]">
                {[...Array(5)].map((_, sIdx) => (
                  <StarFilledIcon key={sIdx} className="h-3 w-3" />
                ))}
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-[1.04] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.testimonialsSection.title}
            </h2>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="mr-1 font-mono text-xs tracking-widest text-[var(--text-muted)]">
              0{activeIndex + 1} / 0{totalStops}
            </span>
            <button
              type="button"
              onClick={prev}
              disabled={maxIndex === 0}
              aria-label="Previous review"
              className="studio-btn-secondary inline-flex h-11 w-11 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] hover:text-[var(--accent)] disabled:opacity-45 cursor-pointer disabled:cursor-default"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={maxIndex === 0}
              aria-label="Next review"
              className="studio-btn-secondary inline-flex h-11 w-11 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] hover:text-[var(--accent)] disabled:opacity-45 cursor-pointer disabled:cursor-default"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Slider Viewport (1-up mobile, 2-up tablet, 3-up desktop) */}
        <div
          ref={viewportRef}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          aria-label="Client reviews slider"
          className="overflow-hidden focus:outline-none touch-pan-y"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] -mx-2.5"
            style={{
              transform: `translate3d(-${(activeIndex * 100) / perView}%, 0, 0)`,
            }}
          >
            {slides.map((item, idx) => {
              if (item.kind === "studio-prompt") {
                return (
                  <div
                    key={item.id}
                    className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3"
                  >
                    <article className="studio-card flex h-full flex-col justify-between bg-[var(--bg-elevated)] p-6 sm:p-7">
                      <div>
                        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]">
                              <GoogleLogoIcon className="h-5 w-5" />
                            </div>
                            <div>
                              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                                {siteContent.brand.name}
                              </h3>
                              <p className="text-xs text-[var(--text-muted)]">
                                {siteContent.brand.shortArea}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          Visited our I-10/3 studio for PPF, ceramic coating, or detailing? Find our location on Google Maps or message our team directly.
                        </p>
                      </div>

                      <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                        <a
                          href={siteContent.brand.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="studio-btn-secondary inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[var(--bg-surface)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)]"
                        >
                          <GoogleLogoIcon className="h-3.5 w-3.5" />
                          <span>View on Google Maps</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                          <span>Verified Studio Location</span>
                          <span>{siteContent.brand.phoneDisplay}</span>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              }

              const initial = item.name.trim().charAt(0).toUpperCase();
              return (
                <div
                  key={item.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Review ${idx + 1}`}
                  className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3"
                >
                  <article className="studio-card flex h-full flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7">
                    <div>
                      {/* Google Card Top Row: Reviewer Profile + Google SVG Logo */}
                      <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                        <div className="flex items-center gap-3">
                          <div
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent-subtle)] font-display text-base font-semibold text-[var(--accent)]"
                          >
                            {initial}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <h3 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                                {item.name}
                              </h3>
                              {item.verified && (
                                <span className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--accent-subtle)] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                                  <CheckIcon className="h-2.5 w-2.5" />
                                  <span>Verified</span>
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {item.vehicle}
                            </p>
                          </div>
                        </div>

                        <div
                          title="Google Review"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        >
                          <GoogleLogoIcon className="h-4 w-4" />
                        </div>
                      </div>

                      {/* Star Rating Row */}
                      <div className="mt-5 flex items-center gap-2">
                        <div
                          className="flex items-center gap-0.5 text-[#FBBC05]"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {[...Array(item.rating)].map((_, sIdx) => (
                            <StarFilledIcon key={sIdx} className="h-4 w-4" />
                          ))}
                        </div>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {item.rating}.0
                        </span>
                      </div>

                      {/* Review Body */}
                      <blockquote className="mt-3.5 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                        &ldquo;{item.review}&rdquo;
                      </blockquote>
                    </div>

                    {/* Google Card Footer */}
                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 text-[11px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <GoogleLogoIcon className="h-3.5 w-3.5" />
                        <span>Google Review</span>
                      </span>
                      <span>{siteContent.brand.shortArea}</span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        {totalStops > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {Array.from({ length: totalStops }).map((_, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show review group ${idx + 1}`}
                  aria-current={isCurrent ? "true" : "false"}
                  className={`h-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-8 border-[var(--accent)] bg-[var(--accent)]"
                      : "w-2.5 border-[var(--border-btn)] bg-[var(--bg-surface)] hover:border-[var(--accent)]"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
