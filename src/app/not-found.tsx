import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: `Page Not Found | ${siteContent.brand.name} (${siteContent.brand.shortName})`,
  description: `The requested page could not be found on ${siteContent.brand.name}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 py-16 text-center text-[var(--text-primary)]">
      <div className="studio-card max-w-lg bg-[var(--bg-surface)] p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          404 / Page Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          {siteContent.brand.name}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you requested does not exist or has moved. Return to our
          studio page or jump directly to a section below.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="studio-btn-primary inline-flex min-h-[46px] items-center justify-center bg-[var(--accent)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
          >
            Back to Home
          </Link>
          <a
            href={siteContent.brand.phoneHref}
            className="studio-btn-secondary inline-flex min-h-[46px] items-center justify-center bg-[var(--bg-elevated)] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Call {siteContent.brand.phoneDisplay}
          </a>
        </div>

        <nav
          aria-label="Key studio sections"
          className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[var(--border-hairline)] pt-5 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]"
        >
          <Link href="/#services" className="hover:text-[var(--accent)]">
            Services
          </Link>
          <Link href="/#work" className="hover:text-[var(--accent)]">
            Studio Work
          </Link>
          <Link href="/#reviews" className="hover:text-[var(--accent)]">
            Reviews
          </Link>
          <Link href="/#contact" className="hover:text-[var(--accent)]">
            Contact
          </Link>
        </nav>
      </div>
    </main>
  );
}
