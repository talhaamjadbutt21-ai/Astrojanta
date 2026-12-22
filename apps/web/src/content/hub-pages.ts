/**
 * Crawlable hub / landing pages that are not full calculator tools.
 * Copy follows the same FAQ 1:1 JSON-LD rule as blog posts.
 */

export type HubPage = {
  path: string;
  /** Used in <title> with the root "%s · Astrojanta" template — keep rendered title ≤ 60 chars. */
  title: string;
  h1: string;
  description: string;
  shortAnswer: { heading: string; text: string };
  sections: { heading: string; paragraphs: string[] }[];
  cta: { href: string; label: string; text: string };
  related: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
};

export const sadeSatiHub: HubPage = {
  path: "/sade-sati",
  title: "Sade Sati Explained: Check Your Phase Free",
  h1: "Sade Sati — What It Is and How to Check Your Phase",
  description:
    "What Sade Sati is, how it is counted from your Moon sign, and how to see your current phase on a free Vedic Kundli — calm guidance, no gemstone sales.",
  shortAnswer: {
    heading: "Short answer",
    text: "Sade Sati is the roughly seven-and-a-half-year stretch when Saturn (Shani) transits the sign before your Moon sign, your Moon sign, and the sign after it. It is always counted from Chandra rashi, never from the Western sun sign. Make a [free Kundli](/kundli) to see whether Saturn is in those three signs for you right now, then read the year-specific map in [Sade Sati 2027](/blog/sade-sati-2027).",
  },
  sections: [
    {
      heading: "How Sade Sati is counted",
      paragraphs: [
        "Classical Jyotish divides Sade Sati into three phases of about two and a half years each: the rising phase (Saturn in the 12th from the Moon), the peak (Saturn on the Moon sign), and the setting phase (Saturn in the 2nd from the Moon). Related periods such as Ashtama Shani (Saturn in the 8th) and Kantak Shani (Saturn in the 4th) are separate “dhaiya” patterns, not the full Sade Sati arc.",
        "Because Saturn spends about two and a half years per sign, the calendar of who is “in” Sade Sati changes when Saturn changes rashi. In early 2027 Saturn is in Meena (Pisces), so Kumbh, Meen and Mesh Moon signs are in the three Sade Sati phases until Saturn’s later moves — details and dates are on [Sade Sati 2027](/blog/sade-sati-2027).",
      ],
    },
    {
      heading: "What Sade Sati is not",
      paragraphs: [
        "It is not a curse, a medical diagnosis or a reason to buy gemstones or book a puja from a website. Many people work, study and marry during Sade Sati. The transit asks for patience, clearer finances and honest routines; how strongly you feel it depends on your Lagna, natal Saturn and running dasha.",
        "Generic “worst year” lists that ignore your chart are marketing, not Jyotish. Astrojanta’s Kundli flags Sade Sati from your calculated Moon and current Saturn position — the same engine described on our [methodology](/about-methodology) page.",
      ],
    },
    {
      heading: "How to check yours on Astrojanta",
      paragraphs: [
        "Open the [free Janam Kundli](/kundli), enter date, time and place of birth, and read the Sade Sati note alongside your Chandra rashi. If birth time is fuzzy, confirm the Moon sign first with the [moon sign calculator](/moon-sign). For timing of other periods, see [Mahadasha](/mahadasha) and the deep guide [Vimshottari Mahadasha](/blog/vimshottari-mahadasha).",
      ],
    },
  ],
  cta: {
    href: "/kundli",
    label: "Check Sade Sati on free Kundli",
    text: "Your chart shows Chandra rashi, current Saturn gochar and a clear Sade Sati flag — no sign-up required for the first daily Kundli.",
  },
  related: [
    { href: "/blog/sade-sati-2027", label: "Sade Sati 2027 — rashi-wise map" },
    { href: "/blog/shani-sade-sati-2026", label: "Shani Sade Sati 2026 guide" },
    { href: "/moon-sign", label: "Moon sign calculator" },
    { href: "/tools", label: "All tools" },
  ],
  faqs: [
    {
      q: "What is Sade Sati in Vedic astrology?",
      a: "It is Saturn’s transit through the three signs around your natal Moon: the 12th, 1st and 2nd houses from Chandra rashi, lasting about seven and a half years in total.",
    },
    {
      q: "Is Sade Sati based on sun sign or moon sign?",
      a: "Moon sign (Chandra rashi) only. Western sun-sign columns do not define Sade Sati.",
    },
    {
      q: "How do I check if I am in Sade Sati right now?",
      a: "Generate a free Kundli on Astrojanta with your birth details. The result lists your Moon sign and whether current Saturn places you in Sade Sati.",
    },
    {
      q: "Does Astrojanta sell remedies for Sade Sati?",
      a: "No. We do not sell gemstones, pujas or paid remedies. Guides stay practical and calm; decisions stay yours.",
    },
    {
      q: "Where is the 2027 Sade Sati rashi list?",
      a: "On the [Sade Sati 2027](/blog/sade-sati-2027) guide, with phase notes as Saturn moves between Meena and Mesh.",
    },
  ],
};

export const mahadashaHub: HubPage = {
  path: "/mahadasha",
  title: "Vimshottari Mahadasha: Free Timing Guide",
  h1: "Vimshottari Mahadasha — Planetary Periods on Your Kundli",
  description:
    "What Vimshottari Mahadasha is, why dasha timing matters more than a generic rashifal, and how to read your periods on a free Kundli.",
  shortAnswer: {
    heading: "Short answer",
    text: "Vimshottari Mahadasha is the 120-year sequence of planetary periods used in Jyotish to time life themes. Your starting balance comes from the Moon’s nakshatra at birth. A [free Kundli](/kundli) lists your mahadasha and antardasha dates; the worked method is in [mahadasha kaise nikalein](/blog/vimshottari-mahadasha).",
  },
  sections: [
    {
      heading: "Why dasha matters more than a monthly headline",
      paragraphs: [
        "Two people with the same Chandra rashi share the same gochar weather, but they can be in completely different mahadashas. The dasha lord’s strength in the birth chart, the houses it rules, and the antardasha (sub-period) decide which topics feel loud in a given year. That is why a calm reading pairs [Rashifal 2027](/blog/rashifal-2027) with your personal dasha list — not instead of it.",
        "Astrojanta’s engine computes Vimshottari from the Moon’s nakshatra using the standard year lengths for each planet. The AI astrologer may only interpret those computed dates; it never invents dasha math.",
      ],
    },
    {
      heading: "Mahadasha and antardasha in plain language",
      paragraphs: [
        "Mahadasha is the major period (for example Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu or Venus, each with a fixed length in the 120-year cycle). Antardasha is the sub-period inside it. Readers usually start with “which mahadasha am I in now?” and then “which antardasha is running this year?” before judging a job change or marriage window.",
        "If you want to verify the arithmetic yourself — balance at birth, antardasha grids and a full timeline — use the deep guide [Vimshottari Mahadasha](/blog/vimshottari-mahadasha).",
      ],
    },
    {
      heading: "How to see yours on Astrojanta",
      paragraphs: [
        "Open [free Janam Kundli](/kundli), enter accurate birth time when you have it (nakshatra and dasha balance need a good clock), and scroll to the dasha table. Uncertain time? Confirm the Moon sign first on [/moon-sign](/moon-sign); dasha may still shift if the Moon changed nakshatra that day. Then ask the [AI astrologer](/ai-astrologer) about the period you are actually running.",
      ],
    },
  ],
  cta: {
    href: "/kundli",
    label: "See Mahadasha on free Kundli",
    text: "Your Kundli includes the Vimshottari sequence with dates so you can see the period running now — then ask the AI what it emphasises in your chart.",
  },
  related: [
    { href: "/blog/vimshottari-mahadasha", label: "Mahadasha kaise nikalein — full method" },
    { href: "/blog/ai-kundli-reader", label: "Kundli kaise padhein" },
    { href: "/sade-sati", label: "Sade Sati overview" },
    { href: "/tools", label: "All tools" },
  ],
  faqs: [
    {
      q: "What is Vimshottari Mahadasha?",
      a: "It is the main Vedic timing system: a 120-year cycle of planetary periods that begins from the Moon’s nakshatra at birth and splits into mahadasha and antardasha.",
    },
    {
      q: "Why does dasha matter if I already read rashifal?",
      a: "Rashifal from the Moon sign is shared by many people. Dasha is personal timing from your birth nakshatra, so two Mesh natives can have very different years.",
    },
    {
      q: "Do I need exact birth time for Mahadasha?",
      a: "Yes for a reliable start balance. The Moon’s nakshatra can change within a day; a wrong time can shift the opening dasha. Use hospital or certificate time when possible.",
    },
    {
      q: "Where can I calculate Mahadasha free?",
      a: "On Astrojanta’s [free Kundli](/kundli). For the formula and worked example, read [mahadasha kaise nikalein](/blog/vimshottari-mahadasha).",
    },
    {
      q: "Does the AI calculate my dasha?",
      a: "No. The calculation engine produces dasha dates; the AI may only interpret that chart data.",
    },
  ],
};

export const TOOLS_HUB = [
  {
    href: "/kundli",
    label: "Free Janam Kundli",
    text: "Birth chart with Lagna, Rashi, Nakshatra, Navamsa, Vimshottari dasha, Manglik and Sade Sati.",
  },
  {
    href: "/matching",
    label: "Kundli matching",
    text: "Ashtakoot Guna Milan out of 36 gun, with Nadi and Bhakoot flags.",
  },
  {
    href: "/manglik",
    label: "Manglik calculator",
    text: "Mars from Lagna and Moon, plus classical cancellation factors.",
  },
  {
    href: "/moon-sign",
    label: "Moon sign & Nakshatra",
    text: "Vedic Chandra rashi, birth star and pada — Lahiri sidereal.",
  },
  {
    href: "/sade-sati",
    label: "Sade Sati",
    text: "What Sade Sati is and how to check your phase on a free Kundli.",
  },
  {
    href: "/mahadasha",
    label: "Mahadasha",
    text: "Vimshottari periods explained, with a CTA to see yours on Kundli.",
  },
  {
    href: "/ai-astrologer",
    label: "AI astrologer",
    text: "Ask about your calculated chart in Hindi, Hinglish or English.",
  },
] as const;
