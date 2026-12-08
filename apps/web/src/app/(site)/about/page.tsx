import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalArticle } from "@/components/legal-article";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  CONTACT_EMAIL,
  FOUNDER,
  FOUNDER_ID,
  ORGANIZATION_ID,
  pageOpenGraph,
} from "@/lib/site";

const TITLE = "About Astrojanta — Vedic Astrology Tools and AI Astrologer";
const DESCRIPTION =
  "Astrojanta offers free Vedic astrology tools — Kundli, matching, Manglik and Moon sign — and an AI astrologer that explains your real chart in Hindi or English.";

export const metadata: Metadata = {
  // Absolute: the brand is already in the title, so skip the "· Astrojanta" template suffix.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("/about", TITLE, DESCRIPTION),
};

export default function AboutPage() {
  return (
    <LegalArticle
      eyebrow="Company"
      title="About Astrojanta"
      updated="8 December 2026"
      breadcrumb={{ current: "About" }}
    >
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: TITLE,
            url: absoluteUrl("/about"),
            about: { "@id": ORGANIZATION_ID },
            mentions: { "@id": FOUNDER_ID },
          },
          breadcrumbJsonLd([
            { path: "/", name: "Home" },
            { path: "/about", name: "About" },
          ]),
        ]}
      />
      <p>
        Astrojanta is a web app for Vedic (Jyotish) astrology, founded and owned by {FOUNDER.name}. It combines accurate
        chart calculation with an AI astrologer that explains your chart in plain Hindi, Hinglish or English.
      </p>
      <h2>Who runs Astrojanta</h2>
      <p>
        Astrojanta is built and run by <strong>{FOUNDER.name}</strong> (
        <a href={FOUNDER.linkedin} rel="me noopener" target="_blank">
          LinkedIn
        </a>
        ), as a one-person project. The idea came from a simple gap: there are plenty of kundli calculators, but almost
        nowhere could you actually chat about your chart and ask follow-up questions in your own words. So Talha
        combined traditional Vedic calculations with AI. The chart, dasha and guna scores are calculated with standard
        Vedic methods, and the AI astrologer explains them in plain Hindi, Hinglish or English.
      </p>
      <p>
        For Talha, Astrojanta is a labour of love, built for the self-satisfaction of making something genuinely useful,
        not to sell pujas, gemstones or fear. It is meant for guidance and self-reflection, not fixed predictions.
      </p>
      <h2>What we offer</h2>
      <ul>
        <li>
          <Link href="/kundli">Free Janam Kundli</Link> — Lagna, Rashi, Nakshatra, planets, divisional charts and
          dashas.
        </li>
        <li>
          <Link href="/matching">Kundli matching</Link> — Ashtakoot Guna Milan out of 36.
        </li>
        <li>
          <Link href="/manglik">Manglik calculator</Link> — Mars checked from Lagna and Moon, with classical
          cancellations.
        </li>
        <li>
          <Link href="/moon-sign">Moon sign and Nakshatra finder</Link>.
        </li>
        <li>
          <Link href="/ai-astrologer">AI astrologer chat</Link> that answers questions using your calculated chart.
        </li>
        <li>
          A <Link href="/blog">blog</Link> with practical guides to transits and chart reading.
        </li>
      </ul>
      <h2>How it works</h2>
      <p>
        Charts are computed from an astronomical ephemeris using the sidereal zodiac and the Lahiri ayanamsa, with
        historical time-zone data for your birth place. The AI never invents planet positions: it interprets only what
        was calculated, and shows the chart factors behind its answers. Read the full{" "}
        <Link href="/about-methodology">methodology and calculation details</Link>.
      </p>
      <h2>How the site is written and maintained</h2>
      <p>
        Every guide is written and checked by Talha, and the dates in them are read off a named source rather than
        copied from other astrology sites: panchang and muhurat dates come from Drik Panchang for the city named on the
        page, cross-checked against a second published list, and eclipse timings come from the NASA eclipse catalogue.
        Where two panchangs disagree, the page says so instead of quietly picking one.
      </p>
      <p>
        Pages are not written once and abandoned. Every guide and tool page carries a visible update date, transit
        guides are rewritten as Shani and Guru change sign, and year pages are re-checked before that year starts. The
        whole process — sources, review, corrections and where AI is used — is written out in our{" "}
        <Link href="/editorial-policy">editorial policy</Link>. If you find a mistake, please{" "}
        <Link href="/contact">tell us</Link>; corrections are the most useful mail we get.
      </p>
      <h2>How Astrojanta is funded</h2>
      <p>
        The tools are free because the site is paid for in two ordinary ways: the optional{" "}
        <Link href="/pricing">Pro plan</Link>, which only raises daily limits, and advertising. Ads are served
        automatically by Google — we do not choose the advertiser, there are no sponsored guides, no affiliate links and
        no paid placements, and nothing an advertiser does changes what a guide says. We do not sell gemstones, yantras,
        pujas or paid remedies.
      </p>
      <h2>What we believe</h2>
      <ul>
        <li>
          Astrology is guidance for reflection, not certainty, and never a substitute for medical, legal, financial or
          psychological advice.
        </li>
        <li>No fear-based predictions and no gemstone or puja upselling.</li>
        <li>
          Your birth data is private: it is encrypted at rest and you can delete it at any time. See our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </li>
      </ul>
      <h2>Pricing</h2>
      <p>
        The tools and the AI astrologer can be used free within daily limits. An optional{" "}
        <Link href="/pricing">Pro plan</Link> raises those limits.
      </p>
      <h2>Contact</h2>
      <p>
        Feedback, corrections or questions are welcome — see our <Link href="/contact">contact page</Link> or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalArticle>
  );
}
