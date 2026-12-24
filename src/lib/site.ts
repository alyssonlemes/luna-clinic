import type { SiteContent } from "@/content/site-content";

/** Endereço público do site, usado em canonical, sitemap e dados estruturados. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export function absoluteUrl(path: string) {
  return /^https?:\/\//.test(path) ? path : `${siteUrl}${path}`;
}

export function phoneDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length <= 11 ? `55${digits}` : digits;
}

export function whatsappLink(geral: SiteContent["geral"], message?: string) {
  const base = `https://wa.me/${phoneDigits(geral.whatsapp)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function shortHour(time: string) {
  const [h, m] = time.split(":");
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

export function openingHours(geral: SiteContent["geral"]) {
  const lines: string[] = [];
  if (geral.weekdayOpen && geral.weekdayClose) {
    lines.push(`Seg–Sex: ${shortHour(geral.weekdayOpen)} às ${shortHour(geral.weekdayClose)}`);
  }
  if (geral.saturdayOpen && geral.saturdayClose) {
    lines.push(`Sáb: ${shortHour(geral.saturdayOpen)} às ${shortHour(geral.saturdayClose)}`);
  }
  return lines;
}

export function fullAddress(geral: SiteContent["geral"]) {
  return `${geral.street}, ${geral.city} - ${geral.state}, ${geral.zip}`;
}

export function mapsLink(geral: SiteContent["geral"]) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(geral))}`;
}

export function mapsEmbed(geral: SiteContent["geral"]) {
  return `https://www.google.com/maps?q=${encodeURIComponent(fullAddress(geral))}&output=embed`;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));
}

/** JSON seguro para <script type="application/ld+json">. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
