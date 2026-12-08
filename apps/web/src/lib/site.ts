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

/** `BreadcrumbList` for a page, from the same trail the visible breadcrumbs render. */
export function breadcrumbJsonLd(items: { path: string; name: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "talha.amjadbutt.21@gmail.com";

/** Support phone: `tel:` needs the bare E.164 form, schema.org and humans read the spaced one. */
export const CONTACT_PHONE_E164 = "+923049474328";
export const CONTACT_PHONE_DISPLAY = "+92 304 9474328";
export const CONTACT_PHONE_SCHEMA = "+92-304-9474328";

/** Founder and owner of Astrojanta. Only facts confirmed by the owner — no invented credentials. */
export const FOUNDER = {
  name: "Talha Amjad",
  email: "talha.amjadbutt.21@gmail.com",
  linkedin: "https://www.linkedin.com/in/talha-amjad-43b209340",
} as const;

/** The founder's own profiles, used as the `Person`'s `sameAs` (distinct from the brand's). */
export const FOUNDER_SAME_AS: string[] = [FOUNDER.linkedin];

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
/** The whole app is one schema.org entity, so the home page and /pricing describe the same node. */
export const WEB_APP_ID = `${SITE_URL}/#webapp`;

export const PRO_PRICE_MONTHLY = "2.99";
export const PRO_PRICE_YEARLY = "29.99";

/**
 * Astrojanta is a web app with a free tier and a paid subscription, not a shop product: the plans are
 * `Offer`s on the `WebApplication` entity. `Product` is deliberately not used — Google validates it as a
 * merchant listing and demands image, return policy, shipping and ratings that do not exist here.
 */
const offer = (price: string, name: string, unitCode?: "MON" | "ANN") => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "USD",
  url: absoluteUrl("/pricing"),
  availability: "https://schema.org/InStock",
  ...(unitCode
    ? {
        category: "subscription",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: "USD",
          billingDuration: 1,
          billingIncrement: 1,
          unitCode,
        },
      }
    : {}),
});

/** Shared `WebApplication` node. Emitted on the home page and on /pricing under the same `@id`. */
export const webApplicationJsonLd = {
  "@type": "WebApplication",
  "@id": WEB_APP_ID,
  name: SITE_NAME,
  alternateName: "Astrology for Everyone",
  url: absoluteUrl("/"),
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  inLanguage: ["en-IN", "hi-IN"],
  isAccessibleForFree: true,
  provider: { "@type": "Organization", "@id": ORGANIZATION_ID },
  description:
    "Free Vedic Kundli generator with an AI astrologer that explains your chart in Hindi and English. Astrojanta Pro raises every tool — Janam Kundli, Kundli matching, Manglik, Moon sign and the AI astrologer chat — to 6 attempts a day.",
  offers: [
    offer("0", `${SITE_NAME} Free`),
    offer(PRO_PRICE_MONTHLY, `${SITE_NAME} Pro, monthly`, "MON"),
    offer(PRO_PRICE_YEARLY, `${SITE_NAME} Pro, yearly`, "ANN"),
  ],
} as const;

/** schema.org Person for the founder; referenced by `@id` from the Organization. */
export const founderJsonLd = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER.name,
  email: `mailto:${FOUNDER.email}`,
  sameAs: FOUNDER_SAME_AS,
  jobTitle: "Founder",
  description: `${FOUNDER.name} founded Astrojanta and runs it as a one-person project — the Vedic calculation engine, the website and the AI astrologer. He writes the site's Jyotish guides and publishes the calculation methodology in full.`,
  url: absoluteUrl("/about-methodology"),
  worksFor: { "@id": ORGANIZATION_ID },
} as const;
