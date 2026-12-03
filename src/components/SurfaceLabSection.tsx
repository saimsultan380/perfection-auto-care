"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteContent } from "@/content/site";

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseX: number;
  baseY: number;
}

export function SurfaceLabSection() {
  return (
    <section
      aria-label="PPF film reveal and ceramic surface behavior"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <PpfPeelPanel />
          </div>
          <div className="lg:col-span-6">
            <CeramicBeadPanel />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Signature Interaction #3: Draggable PPF "peel" comparison slider.
 * Uses the real Jetour T2 PPF photograph on the protected side and a clearly
 * marked placeholder simulation for unprotected clear-coat wear on the left.
 */
function PpfPeelPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(54);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(8, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(92, p + 4));
    }
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="mb-5">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
          {siteContent.ppfReveal.eyebrow}
        </p>
        <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          {siteContent.ppfReveal.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {siteContent.ppfReveal.description}
        </p>
      </div>

      <div className="studio-card bg-[var(--bg-surface)] p-3">
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Paint protection film comparison slider"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(position)}
          data-cursor="drag"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)] touch-pan-y cursor-ew-resize"
        >
          {/* Protected TPU PPF Layer (Full Underneath) */}
          <Image
            src={siteContent.ppfReveal.protectedImage}
            alt={siteContent.ppfReveal.protectedAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="studio-grade object-cover object-center pointer-events-none"
          />

          {/* Bare Clear Coat Layer (Clipped to left of slider — marked placeholder simulation) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={siteContent.ppfReveal.protectedImage}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
              style={{
                filter: "brightness(0.84) contrast(0.86) saturate(0.75) blur(0.4px)",
              }}
            />
            {/* Fine hairline swirl-haze texture representing unprotected clear coat */}
            <div
              className="absolute inset-0 opacity-45 mix-blend-screen"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(128deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(48deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 19px)",
              }}
            />
          </div>

          {/* Film Peel Seam Divider */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[var(--accent)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent)] bg-[#04060d]/95 text-[10px] font-mono font-semibold text-[#f0f3f5] shadow-md">
              <span>&harr;</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-2.5 text-[11px] text-[var(--text-muted)]">
          <span>
            Left: Bare Paint (Placeholder) &middot; Right: Self-Healing TPU PPF
          </span>
          <span className="font-mono text-[var(--accent)] shrink-0">
            {Math.round(position)}%
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Signature Interaction #4: Hydrophobic water-bead physics panel.
 * Droplets rest on the ceramic-coated surface and roll away from pointer motion.
 */
function CeramicBeadPanel() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let rafId = 0;
    let isVisible = true;

    const seedDrops = (w: number, h: number) => {
      const count = 42;
      const list: Drop[] = [];
      for (let i = 0; i < count; i++) {
        // Deterministic pseudo-random spacing for clean studio look
        const rx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
        const ry = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
        const rr = ((Math.sin(i * 39.425) * 43758.5453) % 1 + 1) % 1;
        const x = 24 + rx * Math.max(40, w - 48);
        const y = 24 + ry * Math.max(40, h - 48);
        list.push({
          x,
          y,
          vx: 0,
          vy: 0,
          r: 2.4 + rr * 3.8,
          baseX: x,
          baseY: y,
        });
      }
      drops = list;
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedDrops(width, height);
      renderFrame(true);
    };

    const renderFrame = (staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!staticOnly) {
          if (ptr.active) {
            const dx = d.x - ptr.x;
            const dy = d.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 88 && dist > 0.5) {
              const force = ((88 - dist) / 88) * 1.4;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force + 0.35; // gravity roll-off assist
            }
          }

          // Gentle gravity & surface tension
          if (Math.abs(d.vx) > 0.15 || Math.abs(d.vy) > 0.15) {
            d.vy += 0.08;
          }
          d.vx *= 0.94;
          d.vy *= 0.94;
          d.x += d.vx;
          d.y += d.vy;

          // If a droplet rolls past bottom/edges, softly respawn it on the hood
          if (d.y > height + 12 || d.x < -12 || d.x > width + 12) {
            d.x = d.baseX;
            d.y = d.baseY;
            d.vx = 0;
            d.vy = 0;
          }
        }

        // Subtle contact shadow
        ctx.beginPath();
        ctx.arc(d.x + 1, d.y + 1.5, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.fill();

        // Translucent high-contact-angle bead body
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(220, 244, 250, 0.22)";
        ctx.fill();
        ctx.lineWidth = 0.75;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.stroke();

        // Crisp studio light specular catch
        ctx.beginPath();
        ctx.arc(d.x - d.r * 0.32, d.y - d.r * 0.32, Math.max(0.8, d.r * 0.28), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.fill();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion.matches) {
      return () => window.removeEventListener("resize", resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    const loop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      renderFrame(false);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    };
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="mb-5">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
          {siteContent.ceramicPanel.eyebrow}
        </p>
        <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          {siteContent.ceramicPanel.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {siteContent.ceramicPanel.description}
        </p>
      </div>

      <div className="studio-card bg-[var(--bg-surface)] p-3">
        <div
          ref={wrapperRef}
          onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
          onPointerDown={(e) => updatePointer(e.clientX, e.clientY)}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)] select-none"
        >
          <Image
            src={siteContent.ceramicPanel.image}
            alt={siteContent.ceramicPanel.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="studio-grade object-cover object-center pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </div>

        <div className="flex items-center justify-between px-1 pt-2.5 text-[11px] text-[var(--text-muted)]">
          <span>Hydrophobic Surface &middot; Move pointer across hood</span>
          <span className="font-mono text-[var(--accent)]">9H</span>
        </div>
      </div>
    </div>
  );
}
