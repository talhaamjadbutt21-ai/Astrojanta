/**
 * Single source of truth for the public site origin (no trailing slash).
 * NEXT_PUBLIC_SITE_URL overrides this default, so in Vercel it must be https://astrojanta.com (or unset).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://astrojanta.com").replace(/\/+$/, "");
export const SITE_NAME = "Astrojanta";

/**
 * Canonical home URL, in the one form used everywhere (canonical, og:url, sitemap, JSON-LD).
 * No trailing slash: Next.js always renders the root canonical / og:url without one, so the
 * sitemap and structured data follow suit.
 */
export const HOME_URL = SITE_URL;

export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return HOME_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Full Open Graph block for a page (Next merges `openGraph` shallowly, so repeat shared fields). */
export function pageOpenGraph(path: string, title?: string, description?: string) {
  return {
    type: "website" as const,
    siteName: SITE_NAME,
    locale: "en_IN",
    url: path,
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "Astrojanta — Free Kundli & AI Vedic Astrologer" },
    ],
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
  };
}

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "talha.amjadbutt.21@gmail.com";

/** Founder and owner of Astrojanta. Only facts confirmed by the owner — no invented credentials. */
export const FOUNDER = {
  name: "Talha Amjad",
  email: "talha.amjadbutt.21@gmail.com",
} as const;

/**
 * Official Astrojanta profiles, used as the Organization's `sameAs`.
 * Only add a profile the owner actually controls — a wrong one is worse than none.
 */
export const BRAND_PROFILES = [
  { label: "X", url: "https://x.com/astrojanta" },
  { label: "Pinterest", url: "https://www.pinterest.com/astrojanta/" },
] as const;

/** The same profiles as a plain list, for the Organization's `sameAs`. */
export const BRAND_SAME_AS: string[] = BRAND_PROFILES.map((p) => p.url);

export const SITE_DESCRIPTION =
  "Astrojanta is a free Vedic (Jyotish) astrology web app: Janam Kundli, Ashtakoot Kundli matching out of 36 gun, Manglik and Moon sign calculators, and an AI astrologer that explains your own chart in Hindi, Hinglish or English. Charts are computed from an astronomical ephemeris with the Lahiri (Chitrapaksha) ayanamsa and whole-sign houses; the AI interprets that chart and never calculates it.";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

/** schema.org Person for the founder; referenced by `@id` from the Organization. */
export const founderJsonLd = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER.name,
  email: `mailto:${FOUNDER.email}`,
  jobTitle: "Founder",
  description: `${FOUNDER.name} founded Astrojanta and runs it as a one-person project — the Vedic calculation engine, the website and the AI astrologer. He writes the site's Jyotish guides and publishes the calculation methodology in full.`,
  url: absoluteUrl("/about-methodology"),
  worksFor: { "@id": ORGANIZATION_ID },
} as const;
