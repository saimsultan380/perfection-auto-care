"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { siteContent, type ServiceItem } from "@/content/site";
import { buildWhatsAppAppointmentUrl, openWhatsAppUrl } from "@/lib/whatsapp";
import {
  CheckIcon,
  CloseIcon,
  PhoneIcon,
  WhatsAppIcon,
  WhatsAppOfficialIcon,
} from "@/components/Icons";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  useEffect(() => {
    document.body.style.overflow = service ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [service]);

  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [service, onClose]);

  if (!service) return null;

  const whatsappHref = `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hello Perfection Auto Care, I am interested in your ${service.title} service. Could you share availability for my vehicle?`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card relative flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden border-[var(--border-strong)] bg-[var(--bg-primary)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service specifications"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-black/80 text-white hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/9] w-full shrink-0 bg-black">
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="studio-grade object-cover"
          />
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {service.number} / {service.tag}
            </span>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {service.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {service.fullDesc}
          </p>

          <div>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical Scope
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-primary)]"
                >
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="studio-btn-secondary min-h-[44px] bg-[var(--bg-surface)] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            Close
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="studio-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--accent)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Book via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  defaultService,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [service, setService] = useState<string>(
    defaultService || siteContent.contactSection.formServiceOptions[0]
  );

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppAppointmentUrl({
      name,
      phone,
      carModel,
      service,
    });
    openWhatsAppUrl(url);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book appointment"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card relative w-full max-w-lg overflow-hidden border-[var(--border-strong)] bg-[var(--bg-primary)]"
      >
        <div className="flex items-start justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              {siteContent.brand.shortArea}
            </span>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
              Book Studio Appointment
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {siteContent.brand.address}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label
              htmlFor="modal-name"
              className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
            >
              Your Name
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="min-h-[44px] w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-phone"
                className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
              >
                Phone Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03xx xxxxxxx"
                className="min-h-[44px] w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-car"
                className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
              >
                Car Model
              </label>
              <input
                id="modal-car"
                type="text"
                required
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                placeholder="e.g. MG HS, Prado"
                className="min-h-[44px] w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-service"
              className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
            >
              Desired Service
            </label>
            <select
              id="modal-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="min-h-[44px] w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
            >
              {siteContent.contactSection.formServiceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="studio-btn-primary mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}

/**
 * Sticky bottom mobile bar with one-tap Call and WhatsApp actions.
 */
export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md md:hidden"
    >
      <a
        href={siteContent.brand.phoneHref}
        className="flex min-h-[52px] items-center justify-center gap-2 border-r border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
      >
        <PhoneIcon className="h-4 w-4 text-[var(--accent)]" />
        <span>Call Studio</span>
      </a>
      <a
        href={siteContent.brand.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[52px] items-center justify-center gap-2 bg-[var(--accent)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
      >
        <WhatsAppOfficialIcon className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

/**
 * Floating official WhatsApp button for quick studio contact on desktop/tablet.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={siteContent.brand.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteContent.brand.name} on WhatsApp`}
      title={`WhatsApp ${siteContent.brand.phoneDisplay}`}
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] active:scale-95 md:inline-flex"
    >
      <WhatsAppOfficialIcon className="h-7 w-7" />
    </a>
  );
}
