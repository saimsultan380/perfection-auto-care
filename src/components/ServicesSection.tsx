"use client";

import { useState } from "react";
import Image from "next/image";
import { siteContent, type ServiceItem } from "@/content/site";
import { ArrowRightIcon, CheckIcon, ChevronIcon, WhatsAppIcon } from "@/components/Icons";

interface ServicesSectionProps {
  onInspectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onInspectService }: ServicesSectionProps) {
  const services = siteContent.servicesSection.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenId, setMobileOpenId] = useState<string>(services[0].id);

  const activeService = services[activeIndex] ?? services[0];

  const buildWhatsAppLink = (serviceTitle: string) =>
    `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
      `Hello Perfection Auto Care, I would like information and booking availability for ${serviceTitle}.`
    )}`;

  return (
    <section
      id="services"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
              {siteContent.servicesSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.servicesSection.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {siteContent.servicesSection.subtitle}
            </p>
          </div>
        </div>

        {/* Desktop Interactive List + Sticky Image Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {services.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={service.id}>
                    <div
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isActive}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIndex(index);
                        }
                      }}
                      className={`studio-card group cursor-pointer px-6 py-5 transition-all duration-200 ${
                        isActive
                          ? "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                          : "bg-[var(--bg-surface)]/65 hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-5">
                          <span
                            className={`font-mono text-xs transition-colors ${
                              isActive
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {service.number}
                          </span>
                          <h3
                            className={`font-display text-2xl font-semibold tracking-tight transition-colors xl:text-3xl ${
                              isActive
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <span className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {service.tag}
                        </span>
                      </div>

                      {/* Smooth expandable row details */}
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100 pt-4"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden pl-9">
                          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                            {service.shortDesc}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                            {service.features.slice(0, 3).map((feat) => (
                              <span
                                key={feat}
                                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-primary)]"
                              >
                                <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                                <span>{feat}</span>
                              </span>
                            ))}
                          </div>
                          <div className="mt-5 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onInspectService(service);
                              }}
                              className="studio-btn-secondary inline-flex min-h-[38px] items-center gap-2 bg-[var(--bg-elevated)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] hover:text-[var(--text-primary)] cursor-pointer"
                            >
                              <span>Full Specifications</span>
                              <ArrowRightIcon className="h-3.5 w-3.5" />
                            </button>

                            <a
                              href={buildWhatsAppLink(service.title)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="studio-btn-primary inline-flex min-h-[38px] items-center gap-1.5 bg-[var(--accent)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>Inquire</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sticky Preview Stage */}
          <div className="lg:col-span-5">
            <div className="studio-card sticky top-28 bg-[var(--bg-surface)] p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)]">
                {services.map((service, index) => (
                  <Image
                    key={service.id}
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="40vw"
                    className={`studio-grade object-cover object-center transition-opacity duration-500 ${
                      index === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>SERVICE {activeService.number}</span>
                  <span className="uppercase tracking-[0.12em] text-[var(--accent)]">
                    {activeService.tag}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {activeService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeService.fullDesc}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                  <button
                    type="button"
                    onClick={() => onInspectService(activeService)}
                    className="studio-btn-secondary inline-flex min-h-[40px] items-center gap-2 bg-[var(--bg-elevated)] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>Inspect Sheet</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={buildWhatsAppLink(activeService.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn-primary inline-flex min-h-[40px] items-center gap-1.5 bg-[var(--accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Book</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Clean Accordion */}
        <div className="space-y-3 lg:hidden">
          {services.map((service) => {
            const isOpen = mobileOpenId === service.id;
            return (
              <div key={service.id} className="studio-card bg-[var(--bg-surface)] px-4 py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setMobileOpenId(isOpen ? "" : service.id)
                  }
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 py-3 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {service.number}
                    </span>
                    <span className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                      {service.title}
                    </span>
                  </div>
                  <ChevronIcon
                    className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[var(--accent)]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pt-2">
                    <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="studio-grade object-cover"
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.fullDesc}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                        >
                          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppLink(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-btn-primary inline-flex min-h-[44px] items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Book on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onInspectService(service)}
                        className="studio-btn-secondary inline-flex min-h-[44px] items-center gap-2 bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] cursor-pointer"
                      >
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
