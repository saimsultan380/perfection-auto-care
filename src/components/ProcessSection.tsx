"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Interaction #5: Clean 4-stage Studio Workflow rail with a
 * continuous scroll-driven hairline progress bar and interactive stage focus.
 */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = siteContent.processSection.steps;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      end: "bottom 55%",
      onUpdate: (self) => {
        const idx = Math.min(
          steps.length - 1,
          Math.floor(self.progress * steps.length)
        );
        setActiveStep(idx);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [steps.length]);

  const progressRatio = (activeStep + 1) / steps.length;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              <span className="inline-block h-px w-8 bg-[var(--accent)]" />
              <span>{siteContent.processSection.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl font-semibold leading-[1.03] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.processSection.title}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {siteContent.processSection.subtitle}
            </p>
          </div>
        </div>

        {/* Continuous Progress Track + Quick Stage Stepper */}
        <div className="mb-8 hidden lg:block">
          <div className="relative mb-5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div
              className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--accent)] transition-transform duration-300"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-5">
            {steps.map((item, idx) => {
              const reached = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="flex items-center justify-between text-left cursor-pointer group"
                >
                  <span
                    className={`font-mono text-xs font-semibold tracking-widest transition-colors ${
                      reached
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                    }`}
                  >
                    STEP {item.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full border transition-all ${
                      isCurrent
                        ? "scale-125 border-[var(--accent)] bg-[var(--accent)]"
                        : reached
                          ? "border-[var(--accent)] bg-[var(--accent)]/50"
                          : "border-[var(--border-btn)] bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Synchronized Studio Workflow Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const isCurrent = idx === activeStep;
            return (
              <article
                key={item.step}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className={`studio-card reveal-item group flex flex-col justify-between p-6 sm:p-7 cursor-pointer ${
                  isCurrent
                    ? "border-[var(--border-strong)] bg-[var(--bg-surface)] -translate-y-1"
                    : "bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors ${
                        isCurrent
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--border-btn)] bg-[var(--bg-surface)] text-[var(--accent)]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Stage 0{idx + 1}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {item.summary}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span>I-10/3 BAY</span>
                  <span className={isCurrent ? "text-[var(--accent)] font-semibold" : ""}>
                    {isCurrent ? "ACTIVE" : `0${idx + 1} / 0${steps.length}`}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
