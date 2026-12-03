import Image from "next/image";
import { siteContent } from "@/content/site";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

interface WhyPacSectionProps {
  onOpenBooking: () => void;
}

export function WhyPacSection({ onOpenBooking }: WhyPacSectionProps) {
  return (
    <section
      id="why-pac"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Top Asymmetric Split: Studio Proof Image + Editorial Manifesto */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <figure className="studio-card reveal-item bg-[var(--bg-surface)] p-3">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)]">
                <Image
                  src={siteContent.aboutSection.studioImage.src}
                  alt={siteContent.aboutSection.studioImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="studio-grade object-cover object-[50%_46%] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1.5 pt-3 text-xs">
                <span className="font-semibold text-[var(--text-primary)]">
                  {siteContent.aboutSection.studioImage.caption}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {siteContent.brand.shortArea}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              <span className="inline-block h-px w-8 bg-[var(--accent)]" />
              <span>{siteContent.aboutSection.eyebrow}</span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.aboutSection.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
              {siteContent.aboutSection.lead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {siteContent.aboutSection.note}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenBooking}
                className="studio-btn-primary inline-flex min-h-[48px] items-center gap-2.5 bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <span>Consult Our Specialists</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Architectural Pillar Ledger */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {siteContent.aboutSection.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="studio-card reveal-item group flex flex-col justify-between bg-[var(--bg-surface)] p-6 hover:-translate-y-1"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent)]">
                    {pillar.number}
                  </span>
                  <CheckIcon className="h-4 w-4 text-[var(--accent)] opacity-80 transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-6 h-[2px] w-8 bg-[var(--border-strong)] transition-all duration-300 group-hover:w-full group-hover:bg-[var(--accent)]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
