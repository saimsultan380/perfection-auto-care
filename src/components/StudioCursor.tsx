"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Minimal studio precision cursor for fine-pointer desktop screens only.
 * Hidden automatically on touch devices and when prefers-reduced-motion is active.
 */
export function StudioCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("pac-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], [data-cursor="interactive"], input, select, textarea'
      );
      const dragTarget = target?.closest('[data-cursor="drag"]');
      if (dragTarget) {
        targetScale = 1.65;
      } else if (interactive) {
        targetScale = 1.45;
      } else {
        targetScale = 1;
      }
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      scale += (targetScale - scale) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? "0.7" : "0";
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("pac-cursor-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div
        ref={ringRef}
        style={{ opacity: 0, transform: "translate3d(-200px, -200px, 0)" }}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-[var(--accent)] will-change-transform"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, transform: "translate3d(-200px, -200px, 0)" }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)] will-change-transform"
      />
    </div>
  );
}
