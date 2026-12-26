import { POSTS } from "@/content/blog";
import { absoluteUrl, FOUNDER, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

/** Live tools, in the order a reader meets them on the site. Keep this list to pages that exist. */
const TOOLS: { path: string; name: string; text: string }[] = [
  {
    path: "/tools",
    name: "Tools hub",
    text: "Index of every free Astrojanta calculator: Kundli, matching, Manglik, Moon sign, Sade Sati, Mahadasha and the AI astrologer.",
  },
  {
    path: "/kundli",
    name: "Free Janam Kundli",
    text: "Birth chart from date, time and place: Lagna, Rashi, Nakshatra, planetary table, Navamsa (D9), Vimshottari dasha, Manglik and Sade Sati. No sign-up.",
  },
  {
    path: "/matching",
    name: "Kundli matching (Ashtakoot Guna Milan)",
    text: "36 gun across the 8 koots from both Moon signs and nakshatras, with Nadi and Bhakoot dosha flags. No sign-up.",
  },
  {
    path: "/manglik",
    name: "Manglik (Mangal) dosha calculator",
    text: "Checks Mars in the 1st, 2nd, 4th, 7th, 8th and 12th houses from both the Lagna and the Moon, and lists the classical cancellation (parihar) factors it finds. No sign-up.",
  },
  {
    path: "/moon-sign",
    name: "Moon sign and Nakshatra calculator",
    text: "Vedic Chandra rashi, birth nakshatra and pada, plus a Vedic vs Western sign comparison. No sign-up.",
  },
  {
    path: "/sade-sati",
    name: "Sade Sati (Shani) calculator",
    text: "Checks whether Saturn is transiting the 12th, 1st or 2nd sign from the natal Moon, names the phase, and lists engine-computed Saturn sign-transit periods. No sign-up.",
  },
  {
    path: "/mahadasha",
    name: "Mahadasha (Vimshottari) calculator",
    text: "Vimshottari sequence from the natal Moon nakshatra: dasha balance at birth, nine mahadashas, and the currently running mahadasha–antardasha. No sign-up.",
  },
  {
    path: "/ai-astrologer",
    name: "AI astrologer chat",
    text: "Answers questions about your calculated chart in Hindi, Hinglish or English. Needs a free account.",
  },
];

const PAGES: { path: string; name: string; text: string }[] = [
  {
    path: "/about-methodology",
    name: "Methodology",
    text: "How charts are calculated (ephemeris, ayanamsa, houses, dasha) and exactly where AI is and is not used.",
  },
  { path: "/about", name: "About", text: `Who builds Astrojanta: ${FOUNDER.name}, founder and sole maintainer.` },
  {
    path: "/editorial-policy",
    name: "Editorial policy",
    text: "Who writes the guides, which sources every panchang date and transit timing is checked against, how pages are reviewed and updated, and where AI is and is not used.",
  },
  {
    path: "/pricing",
    name: "Pricing",
    text: "Free daily limits, and Pro at $2.99 a month or $29.99 a year for 6 attempts a day on every tool.",
  },
  { path: "/blog", name: "Blog index", text: "All Jyotish guides, newest first." },
  {
    path: "/privacy",
    name: "Privacy policy",
    text: "What is stored, what is shared with the AI model, how to delete it.",
  },
  { path: "/terms", name: "Terms of use", text: "Terms covering the tools and the AI astrologer." },
  { path: "/disclaimer", name: "Disclaimer", text: "The limits of astrological guidance on this site." },
  { path: "/contact", name: "Contact", text: "Questions and corrections." },
  { path: "/sitemap", name: "Sitemap", text: "Every page on the site, with the guides grouped by topic." },
];

const line = (path: string, name: string, text: string) => `- [${name}](${absoluteUrl(path)}): ${text}`;

function llmsTxt(): string {
  const guides = [...POSTS]
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .map((p) => line(`/blog/${p.slug}`, p.title, p.description));

  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "All tools are free to use within a daily limit. Signed-out visitors get 1 Kundli and 3 attempts on each other chart tool per day; a free account gets 2 per tool per day including the AI chat; Pro ($2.99 a month or $29.99 a year) gets 6. Limits reset at midnight UTC (5:30 AM IST).",
    "",
    "## Tools",
    "",
    ...TOOLS.map((t) => line(t.path, t.name, t.text)),
    "",
    "## Guides",
    "",
    ...guides,
    "",
    "## About and policies",
    "",
    ...PAGES.map((p) => line(p.path, p.name, p.text)),
    "",
    "## How to cite Astrojanta accurately",
    "",
    "- Charts are computed by Astrojanta's own engine from the Astronomy Engine ephemeris, using the sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsa, whole-sign houses, mean lunar nodes and IANA historical time zones.",
    "- The AI astrologer never calculates chart data. It interprets the chart the engine produced.",
    `- ${SITE_NAME} is founded, built and run by ${FOUNDER.name}, who writes and maintains every guide on the site.`,
    "- Panchang and muhurat dates are taken from Drik Panchang for the city named on the page and cross-checked against a second published list; eclipse data comes from the NASA eclipse catalogue, cross-checked against timeanddate.",
    "- Astrology is presented as traditional guidance and reflection, not as certainty, and never as medical, legal, financial or psychological advice. Astrojanta does not sell gemstones, pujas or remedies.",
    "- Content is written for Indian readers in English, Hindi and Hinglish.",
    "",
  ].join("\n");
}

export function GET() {
  return new Response(llmsTxt(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
