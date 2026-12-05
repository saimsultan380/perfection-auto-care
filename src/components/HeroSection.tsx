"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { siteContent } from "@/content/site";
import { MagneticButton } from "@/components/MagneticButton";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sweepCanvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle GPU-friendly studio light sweep across a glossy paint surface (pauses offscreen)
  useEffect(() => {
    const canvas = sweepCanvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const draw = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const theme = document.documentElement.getAttribute("data-theme") || "dark";
      const elapsed = (now - startTime) * 0.00018;
      const cycle = elapsed % 1; // slow 5.5-second studio light pass
      const sweepX = -0.35 * width + cycle * (width * 1.7);

      ctx.clearRect(0, 0, width, height);

      // Subtle glossy panel contour sheen
      const angleOffset = height * 0.28;
      const grad = ctx.createLinearGradient(
        sweepX - 180,
        0,
        sweepX + 180,
        angleOffset
      );

      if (theme === "light") {
        grad.addColorStop(0, "rgba(0, 110, 125, 0)");
        grad.addColorStop(0.42, "rgba(255, 255, 255, 0.22)");
        grad.addColorStop(0.5, "rgba(0, 110, 125, 0.08)");
        grad.addColorStop(0.58, "rgba(255, 255, 255, 0.16)");
        grad.addColorStop(1, "rgba(0, 110, 125, 0)");
      } else {
        grad.addColorStop(0, "rgba(0, 212, 230, 0)");
        grad.addColorStop(0.4, "rgba(240, 243, 245, 0.035)");
        grad.addColorStop(0.5, "rgba(0, 212, 230, 0.085)");
        grad.addColorStop(0.6, "rgba(240, 243, 245, 0.03)");
        grad.addColorStop(1, "rgba(0, 212, 230, 0)");
      }

      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sweepX - 240, 0);
      ctx.lineTo(sweepX + 240, 0);
      ctx.lineTo(sweepX + 80, height);
      ctx.lineTo(sweepX - 400, height);
      ctx.closePath();
      ctx.fill();

      // Secondary crisp studio tube reflection line
      ctx.strokeStyle =
        theme === "light"
          ? "rgba(0, 110, 125, 0.12)"
          : "rgba(0, 212, 230, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sweepX, 0);
      ctx.lineTo(sweepX - 160, height);
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-20 sm:pt-24"
    >
      {/* Glossy studio paint surface reflection canvas */}
      <canvas
        ref={sweepCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-[var(--border-hairline)]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-[1380px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
              <span className="inline-block h-px w-8 bg-[var(--accent)]" />
              <span>{siteContent.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-[clamp(2.9rem,7.2vw,6.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[var(--text-primary)]">
              <span className="block">{siteContent.hero.headlineLine1}</span>
              <span className="block text-[var(--accent)]">
                {siteContent.hero.headlineLine2}
              </span>
            </h1>

            <p className="mt-6 font-display text-xl font-medium tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {siteContent.hero.tagline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {siteContent.hero.supporting}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-stretch gap-3">
              <div className="flex flex-row items-center gap-3">
                <MagneticButton
                  onClick={onOpenBooking}
                  className="studio-btn-primary inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 bg-[var(--accent)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-ink)] hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">{siteContent.hero.primaryCta}</span>
                  <span className="sm:hidden">Book Now</span>
                </MagneticButton>

                <a
                  href={siteContent.brand.phoneHref}
                  className="studio-btn-secondary inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 bg-[var(--bg-surface)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <PhoneIcon className="h-4 w-4 text-[var(--accent)]" />
                  <span className="hidden sm:inline">{siteContent.hero.secondaryCta}</span>
                  <span className="sm:hidden">Call Now</span>
                </a>
              </div>

              <a
                href="#services"
                className="studio-btn-secondary inline-flex min-h-[50px] items-center justify-center gap-2 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                <span>Five Services</span>
                <ArrowRightIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
              </a>
            </div>

            {/* Fact-based Studio Ledger */}
            <dl className="mt-12 grid grid-cols-3 border-t border-[var(--border-subtle)] pt-6">
              {siteContent.hero.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={
                    idx > 0
                      ? "border-l border-[var(--border-subtle)] pl-4 sm:pl-6"
                      : "pr-4 sm:pr-6"
                  }
                >
                  <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] sm:text-[11px]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Editorial Photography Plate */}
          <div className="lg:col-span-5">
            <figure className="studio-card bg-[var(--bg-surface)] p-2.5 sm:p-3">
              <div className="relative aspect-[5/4] sm:aspect-[6/5] lg:aspect-[11/10] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)]">
                <Image
                  src={siteContent.hero.featuredImage.src}
                  alt={siteContent.hero.featuredImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="studio-grade object-cover object-[50%_58%] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
