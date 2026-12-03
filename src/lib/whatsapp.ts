import { siteContent } from "@/content/site";

export interface AppointmentPayload {
  name?: string;
  phone?: string;
  carModel?: string;
  service: string;
}

export function buildWhatsAppAppointmentUrl({
  name,
  phone,
  carModel,
  service,
}: AppointmentPayload): string {
  const lines = [
    "Hello Perfection Auto Care (PAC), I would like to book an appointment:",
    `- Service: ${service}`,
    `- Name: ${name?.trim() || "Not specified"}`,
    `- Phone: ${phone?.trim() || "Not specified"}`,
    `- Vehicle: ${carModel?.trim() || "Not specified"}`,
  ];
  return `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/**
 * Opens WhatsApp with the composed message; falls back to same-tab navigation
 * if a mobile or desktop browser blocks window.open inside form submission.
 */
export function openWhatsAppUrl(url: string): void {
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) {
    window.location.href = url;
  }
}
