/**
 * Business details for the whole site, kept in one place.
 *
 * Replace every {{PLACEHOLDER}} below with the real value. Until then, that line is
 * hidden on the site. These details are
 * checked during Meta (WhatsApp Business) and payment-provider verification,
 * so they must match your Udyam certificate and each other exactly.
 */
export const site = {
  /** Brand name. Always written exactly like this. */
  name: "Practice Up",

  /** Legal name of the business (a proprietorship). */
  legalName: "Practice Up",

  /** Full postal address. Must match the Udyam certificate exactly. */
  address: "{{ADDRESS}}",

  /** Contact email shown across the site. */
  email: "Practiceuphyd@gmail.com",

  /** Contact phone number, written the way you want it shown, e.g. +91 98765 43210 */
  phone: "+91 95504 83993",

  /** WhatsApp number for Practice Up itself, e.g. +91 98765 43210 */
  whatsappNumber: "{{WHATSAPP_NUMBER}}",

  /** Udyam registration number. Optional: shown in the footer once filled in. */
  udyamNumber: "{{UDYAM_NUMBER}}",

  /** Name of the Grievance Officer named in the Privacy Policy. */
  grievanceOfficerName: "{{GRIEVANCE_OFFICER_NAME}}",

  /** The website's domain without https://, e.g. practiceup.in */
  domain: "{{DOMAIN}}",

  /** Shown as "Last updated" on the Privacy Policy, Terms and WhatsApp policy. */
  legalLastUpdated: "12 December 2026",

  tagline: "Beyond Consultation",
  description:
    "Practice Up lets patients book, reschedule and cancel appointments on your clinic's WhatsApp, at any hour. Your front desk and doctors work from one live queue. Built for small clinics in India.",
};

/** True while a value is still an unfilled {{PLACEHOLDER}} or empty. */
export function isPlaceholder(value: string): boolean {
  return value.trim() === "" || /^\{\{.*\}\}$/.test(value.trim());
}

/** Absolute site URL, used for metadata, sitemap and robots.txt. */
export function siteUrl(): URL {
  if (!isPlaceholder(site.domain)) return new URL(`https://${site.domain}`);
  // Before the domain is set: SITE_URL (e.g. a workers.dev address), or Vercel's own URL.
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

/** Digits only (with country code), for tel: and wa.me links. */
export function phoneDigits(value: string): string {
  return isPlaceholder(value) ? "" : value.replace(/[^\d+]/g, "");
}

export const nav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
