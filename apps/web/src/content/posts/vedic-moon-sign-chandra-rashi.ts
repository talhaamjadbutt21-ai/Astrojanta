import type { Post } from "../post-types";

/** English explainer: Vedic moon sign (Chandra rashi) vs Western sun sign. */
export const vedicMoonSignChandraRashi: Post = {
  slug: "vedic-moon-sign-chandra-rashi",
  title: "Vedic Moon Sign: Chandra Rashi Explained",
  h1: "Vedic Moon Sign (Chandra Rashi): How It Differs from Your Western Sun Sign",
  description:
    "What a Vedic moon sign (Chandra rashi) is, how Lahiri sidereal calculation works from birth date, time and place, and why Indian rashifal uses the Moon.",
  keyword: "vedic moon sign chandra rashi",
  published: "2026-12-22",
  updated: "2026-12-22",
  shortAnswer: {
    heading: "Short answer",
    text: "Your Vedic moon sign — Chandra rashi — is the sidereal zodiac sign the Moon occupied at your birth. Indian rashifal, Kundli Milan (Ashtakoot) and Sade Sati use that Moon sign, not the tropical Western sun sign. Calculate it from birth date, time and place with the free [Vedic moon sign calculator](/moon-sign). For a Hinglish how-to, see [rashi kaise pata kare](/blog/rashi-kaise-pata-kare).",
  },
  intro:
    "If you grew up reading newspaper horoscopes, “your sign” almost always meant the tropical Sun sign. In Vedic astrology (Jyotish), the default “rashi” is different: it is the Moon’s sidereal sign at birth — Chandra rashi. This English guide explains that difference, how the calculation works, why matching and Sade Sati depend on the Moon, and what to do when birth time is uncertain. It stays distinct from the Hinglish walkthrough [rashi kaise pata kare](/blog/rashi-kaise-pata-kare), which focuses on practical steps in everyday Indian usage.",
  body: [
    { type: "h2", text: "Chandra rashi vs Western sun sign" },
    {
      type: "p",
      text: "Western popular astrology usually quotes the sign the Sun occupied in the tropical zodiac — tied to the seasons and the March equinox. Vedic astrology uses the sidereal zodiac, tied to the fixed stars, and for everyday “meri rashi” questions it emphasises the Moon. The Moon moves about one sign every two and a half days, so two people born a day apart can have different Chandra rashis even when they share the same Western sun sign.",
    },
    {
      type: "p",
      text: "The gap between tropical and sidereal longitudes is the ayanamsa. Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa, the Government of India / Indian Ephemeris convention. Around 2026–27 that gap is roughly 24°, so a planet often falls about one sign earlier in a Vedic chart than in a tropical one. That is why someone born in late July may be Leo in a Western app and Kark (Cancer) for the Vedic Sun — and their Moon sign may be a third sign entirely.",
    },

    { type: "h2", text: "How Chandra rashi is calculated" },
    {
      type: "p",
      text: "You need three inputs: date of birth, time of birth and place of birth. The date and time fix the Moon’s celestial longitude; the place supplies latitude, longitude and the IANA time zone so local civil time converts correctly to UTC (including historical offsets). The engine then takes the Moon’s tropical longitude, subtracts the Lahiri ayanamsa, and maps the result into one of the twelve 30° sidereal signs — Mesh through Meen.",
    },
    {
      type: "ul",
      items: [
        "Date alone is often enough when the Moon stays in one sign all day.",
        "On a day the Moon changes sign, the birth time decides Chandra rashi and nakshatra.",
        "Nakshatra (one of 27 lunar mansions) and pada refine the Moon’s position further and start the Vimshottari dasha sequence.",
      ],
    },
    {
      type: "p",
      text: "Run the free [Vedic moon sign calculator](/moon-sign) with your details to see Rashi, nakshatra and pada. For Lagna and houses you need a full [Janam Kundli](/kundli), because the ascendant changes roughly every two hours.",
    },

    { type: "h2", text: "Why Indian astrology prefers the Moon sign" },
    {
      type: "h3",
      text: "Rashifal and gochar",
    },
    {
      type: "p",
      text: "Classical gochar (transit) reading counts houses from the natal Moon. Yearly and monthly rashifal on Astrojanta — including [Rashifal 2027](/blog/rashifal-2027) — therefore ask for Chandra rashi, not the sun sign from a magazine.",
    },
    {
      type: "h3",
      text: "Kundli Milan (Ashtakoot)",
    },
    {
      type: "p",
      text: "Ashtakoot Guna Milan scores compatibility from both partners’ Moon signs and nakshatras (Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi). Without Chandra rashi, the 36-gun table cannot be built. Use the free [matching tool](/matching) once both Moon positions are known.",
    },
    {
      type: "h3",
      text: "Sade Sati",
    },
    {
      type: "p",
      text: "Sade Sati is defined when Saturn transits the sign before, the sign of, and the sign after the natal Moon. It is not measured from the Sun. See [Sade Sati 2027](/blog/sade-sati-2027) and the [Sade Sati overview](/sade-sati) for the current picture.",
    },

    { type: "h2", text: "When birth time is uncertain" },
    {
      type: "p",
      text: "If documents are missing, try family memory for a window (“before school”, “after evening aarti”). Enter the start and end of that window in the [Vedic moon sign calculator](/moon-sign). If both ends give the same Chandra rashi, you can trust that rashi for rashifal and Sade Sati even without an exact minute. If the Moon changed sign inside the window, you need a tighter time before relying on house-based results or Lagna. Astrojanta’s Kundli tool uses noon when time is unknown for planet signs, and it withholds Lagna and house results that depend on an accurate clock.",
    },
    {
      type: "p",
      text: "Step-by-step recovery tactics in Hinglish are in [rashi kaise pata kare](/blog/rashi-kaise-pata-kare).",
    },

    { type: "h2", text: "Name rashi and newspaper signs" },
    {
      type: "p",
      text: "A naam-based rashi from the first letter of a name matches Chandra rashi only when the name followed the birth nakshatra’s syllables. Modern given names often do not. Newspaper “Leo” columns are usually tropical Sun sign. Neither replaces a birth-data Moon sign for Jyotish work.",
    },

    { type: "h2", text: "What to do next" },
    {
      type: "ul",
      items: [
        "Confirm Chandra rashi with the [Vedic moon sign calculator](/moon-sign).",
        "Generate a [free Kundli](/kundli) for Lagna, dasha and Sade Sati flags.",
        "Read yearly trends in [Rashifal 2027](/blog/rashifal-2027) under your Moon sign section.",
        "Ask the [AI astrologer](/ai-astrologer) about your own chart once the engine has calculated it.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is a Vedic moon sign (Chandra rashi)?",
      a: "It is the sidereal zodiac sign the Moon occupied at your birth, using an ayanamsa such as Lahiri. In India this is the default “rashi” for rashifal, matching and Sade Sati.",
    },
    {
      q: "Is Chandra rashi the same as my Western sun sign?",
      a: "Usually not. Western columns quote the tropical Sun; Vedic rashi is the sidereal Moon. The ayanamsa gap of about 24° also shifts signs relative to tropical listings.",
    },
    {
      q: "Which ayanamsa does Astrojanta use?",
      a: "Lahiri (Chitrapaksha), the Indian Ephemeris convention also used as Swiss Ephemeris SIDM_LAHIRI (mean value, without nutation).",
    },
    {
      q: "Do I need birth time to find my moon sign?",
      a: "Often the date is enough. If the Moon changed sign on your birth day, the time decides Chandra rashi and nakshatra. Uncertain time: test both ends of a plausible window on the [Vedic moon sign calculator](/moon-sign).",
    },
    {
      q: "Why do Kundli Milan and Sade Sati use the Moon?",
      a: "Ashtakoot scoring is built from both partners’ Moon signs and nakshatras. Sade Sati is Saturn’s transit relative to the natal Moon, not the Sun.",
    },
    {
      q: "Where can I calculate my Chandra rashi for free?",
      a: "Use Astrojanta’s [Vedic moon sign calculator](/moon-sign). For Hindi/Hinglish steps, see [rashi kaise pata kare](/blog/rashi-kaise-pata-kare).",
    },
  ],
};
