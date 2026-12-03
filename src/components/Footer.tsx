"use client";

import { siteContent } from "@/content/site";
import { BrandLogo } from "@/components/BrandLogo";
import { useTheme } from "@/components/ThemeProvider";
import {
  ArrowUpRightIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ThemeMorphIcon,
} from "@/components/Icons";

export function Footer() {
  const { resolvedTheme, setMode } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <footer className="bg-[var(--bg-primary)] pb-24 pt-14 text-[var(--text-secondary)] md:pb-12 sm:pt-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-subtle)] pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label={`${siteContent.brand.name} back to top`}
              className="inline-block"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {siteContent.hero.supporting}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              {siteContent.brand.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteContent.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteContent.servicesSection.items.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              Studio Desk
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={siteContent.brand.phoneHref}
                className="flex items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <PhoneIcon className="h-4 w-4 text-[var(--accent)]" />
                <span>{siteContent.brand.phoneDisplay}</span>
              </a>
              <a
                href={siteContent.brand.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{siteContent.brand.address}</span>
              </a>
            </div>

            <div className="mt-6">
              <span className="mb-2.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Follow Studio
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {siteContent.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteContent.brand.name} on ${soc.name}`}
                    title={soc.name}
                    className="studio-btn-secondary inline-flex h-10 w-10 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    {soc.name === "Instagram" ? (
                      <InstagramIcon className="h-4 w-4" />
                    ) : (
                      <FacebookIcon className="h-4 w-4" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright, Developer Credit & Smart Rounded Light/Dark Toggle */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-1 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:gap-3">
            <p>{siteContent.copyright}</p>
            <span className="hidden text-[var(--border-btn)] sm:inline">/</span>
            <p>
              Developed by{" "}
              <a
                href={siteContent.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{siteContent.developer.name}</span>
                <ArrowUpRightIcon className="h-3 w-3 text-[var(--accent)]" />
              </a>
            </p>
          </div>

          {/* Smart Rounded Light / Dark Pill Switch */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Theme
            </span>
            <div
              role="radiogroup"
              aria-label="Theme mode"
              className="relative inline-grid grid-cols-2 rounded-full border border-[var(--border-btn)] bg-[var(--bg-elevated)] p-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: isLight ? "translateX(0%)" : "translateX(100%)",
                }}
              />
              <button
                type="button"
                role="radio"
                aria-checked={isLight}
                onClick={() => setMode("light")}
                className={`relative z-10 inline-flex min-h-[32px] items-center justify-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer ${
                  isLight
                    ? "text-[var(--accent-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <ThemeMorphIcon isLight={true} className="h-3.5 w-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={!isLight}
                onClick={() => setMode("dark")}
                className={`relative z-10 inline-flex min-h-[32px] items-center justify-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer ${
                  !isLight
                    ? "text-[var(--accent-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <ThemeMorphIcon isLight={false} className="h-3.5 w-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
