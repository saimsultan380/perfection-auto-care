"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/site";
import { BrandLogo } from "@/components/BrandLogo";
import { MagneticButton } from "@/components/MagneticButton";
import { useTheme } from "@/components/ThemeProvider";
import {
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  ThemeMorphIcon,
  WhatsAppIcon,
} from "@/components/Icons";

interface StudioHeaderProps {
  onOpenBooking: () => void;
}

export function StudioHeader({ onOpenBooking }: StudioHeaderProps) {
  const { resolvedTheme, toggleLightDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sectionIds = siteContent.nav.map((item) => item.href.replace("#", ""));

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 180) {
        setActiveId("");
        return;
      }
      const triggerY = window.scrollY + 140;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (triggerY >= el.offsetTop && triggerY < el.offsetTop + el.offsetHeight) {
          setActiveId(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isLight = resolvedTheme === "light";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-10">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            aria-label={`${siteContent.brand.name} home`}
            className="inline-flex shrink-0 items-center gap-3 focus-visible:outline-none"
          >
            <BrandLogo priority size="md" />
          </a>

          {/* Desktop Anchor Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {siteContent.nav.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-[var(--accent)] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions + Theme Morph Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={siteContent.brand.phoneHref}
              className="studio-btn-secondary hidden items-center gap-2 bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium tracking-wider text-[var(--text-primary)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{siteContent.brand.phoneDisplay}</span>
            </a>

            <div className="hidden md:block">
              <MagneticButton
                onClick={onOpenBooking}
                className="studio-btn-primary inline-flex min-h-[40px] items-center gap-2 bg-[var(--accent)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </MagneticButton>
            </div>

            {/* Custom-drawn SVG sun/moon morph toggle */}
            <button
              type="button"
              onClick={toggleLightDark}
              aria-label={
                isLight ? "Switch to dark studio theme" : "Switch to light studio theme"
              }
              aria-pressed={isLight}
              title={isLight ? "Dark theme" : "Light theme"}
              className="studio-btn-secondary inline-flex h-10 w-10 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer"
            >
              <ThemeMorphIcon isLight={isLight} className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-sidebar"
              className="studio-btn-secondary inline-flex h-10 w-10 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden cursor-pointer"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Left-to-Right Slide-Over Sidebar rendered outside <header> so backdrop-blur never clips fixed positioning */}
      <div
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[90] lg:hidden transition-visibility duration-300 ${
          menuOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Slide-Over Panel (Left -> Right) */}
        <aside
          className={`fixed inset-y-0 left-0 flex w-[84%] max-w-[340px] flex-col justify-between overflow-y-auto border-r border-[var(--border-card)] bg-[var(--bg-primary)] px-6 py-6 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label={`${siteContent.brand.name} home`}
              >
                <BrandLogo size="sm" />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="studio-btn-secondary inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex flex-col divide-y divide-[var(--border-hairline)]"
            >
              {siteContent.nav.map((item, idx) => {
                const id = item.href.replace("#", "");
                const isActive = activeId === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[52px] items-center justify-between py-3 font-display text-xl font-semibold tracking-tight transition-colors ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tracking-widest text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 space-y-3 border-t border-[var(--border-subtle)] pt-6">
            <a
              href={siteContent.brand.phoneHref}
              className="studio-btn-secondary flex min-h-[48px] w-full items-center justify-center gap-2 bg-[var(--bg-surface)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
            >
              <PhoneIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>Call {siteContent.brand.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="studio-btn-primary flex min-h-[48px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book via WhatsApp</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
