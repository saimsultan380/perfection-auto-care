"use client";

import React, { useState } from "react";
import { siteContent } from "@/content/site";
import { MagneticButton } from "@/components/MagneticButton";
import { buildWhatsAppAppointmentUrl, openWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowUpRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [service, setService] = useState<string>(
    siteContent.contactSection.formServiceOptions[0]
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppAppointmentUrl({
      name,
      phone,
      carModel,
      service,
    });
    openWhatsAppUrl(url);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
              {siteContent.contactSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-[1.03] text-[var(--text-primary)] sm:text-5xl">
              {siteContent.contactSection.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {siteContent.contactSection.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* WhatsApp Booking Form */}
          <div className="studio-card reveal-item bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-6">
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Appointment Request
              </h3>
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                Direct to WhatsApp
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bilal Ahmed"
                    className="min-h-[46px] w-full rounded-md border border-[var(--border-btn)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03xx xxxxxxx"
                    className="min-h-[46px] w-full rounded-md border border-[var(--border-btn)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-car"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Car Make &amp; Model
                  </label>
                  <input
                    id="contact-car"
                    type="text"
                    required
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="e.g. Toyota Prado, MG HS"
                    className="min-h-[46px] w-full rounded-md border border-[var(--border-btn)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Service
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="min-h-[46px] w-full rounded-md border border-[var(--border-btn)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                  >
                    {siteContent.contactSection.formServiceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  wrapperClassName="w-full"
                  className="studio-btn-primary flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Open WhatsApp with Details</span>
                </MagneticButton>
                {submitted && (
                  <p
                    role="status"
                    className="mt-2.5 text-xs font-medium text-[var(--accent)]"
                  >
                    Opening WhatsApp with your selected details ({service})...
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Studio Details & Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={siteContent.brand.phoneHref}
                className="studio-card flex items-start gap-3.5 bg-[var(--bg-surface)] p-5"
              >
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Direct Phone
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold text-[var(--text-primary)]">
                    {siteContent.brand.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="studio-card flex items-start gap-3.5 bg-[var(--bg-surface)] p-5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Studio Hours
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                    {siteContent.brand.hours}
                  </span>
                </div>
              </div>
            </div>

            <div className="studio-card overflow-hidden bg-[var(--bg-surface)]">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4">
                <div className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                    {siteContent.brand.address}
                  </span>
                </div>
                <a
                  href={siteContent.brand.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  <span>Directions</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="relative h-64 w-full bg-[var(--media-bg)] sm:h-72">
                <iframe
                  title="Perfection Auto Care I-10/3 Islamabad Location Map"
                  src={siteContent.brand.mapEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
