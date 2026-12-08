import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalArticle } from "@/components/legal-article";
import {
  absoluteUrl,
  BRAND_PROFILES,
  breadcrumbJsonLd,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_PHONE_SCHEMA,
  FOUNDER,
  pageOpenGraph,
  SITE_NAME,
} from "@/lib/site";

const TITLE = "Contact Astrojanta — Support, Feedback & Data Requests";
const DESCRIPTION =
  "Get in touch with Astrojanta for support, feedback, privacy or data deletion requests and business enquiries.";

export const metadata: Metadata = {
  // Absolute: the brand is already in the title, so skip the "· Astrojanta" template suffix.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph("/contact", TITLE, DESCRIPTION),
};

export default function ContactPage() {
  return (
    <LegalArticle eyebrow="Company" title="Contact us" updated="8 December 2026" breadcrumb={{ current: "Contact" }}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: TITLE,
            url: absoluteUrl("/contact"),
            about: {
              "@type": "Organization",
              name: SITE_NAME,
              url: absoluteUrl("/"),
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: CONTACT_EMAIL,
                telephone: CONTACT_PHONE_SCHEMA,
              },
            },
          },
          breadcrumbJsonLd([
            { path: "/", name: "Home" },
            { path: "/contact", name: "Contact" },
          ]),
        ]}
      />
      <p>We read every message. The best way to reach us is by email:</p>
      <p className="text-lg">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        Phone: <a href={`tel:${CONTACT_PHONE_E164}`}>{CONTACT_PHONE_DISPLAY}</a> (Pakistan time, UTC+5). Email still
        gets the fullest answer, because a chart or a billing question usually needs something written down.
      </p>

      <h2>Who you are writing to</h2>
      <p>
        Astrojanta is a one-person project, founded and run by <strong>{FOUNDER.name}</strong>. Your email goes straight
        to him — there is no support desk, no ticket queue and no chatbot in between. That is also why a reply takes a
        little time rather than minutes.
      </p>
      <p>
        Write in English, Hindi or Hinglish, whichever is easier for you. We aim to reply within a few working days;
        messages about a broken tool or a billing problem are picked up first. If a week has gone by with no reply,
        please send the message again — it is far more likely to have been lost or filtered than ignored.
      </p>

      <h2>What to include</h2>
      <ul>
        <li>
          <strong>Support:</strong> the email on your account and what went wrong (a screenshot helps).
        </li>
        <li>
          <strong>Chart questions:</strong> the tool you used. Please do not email full birth details unless needed.
        </li>
        <li>
          <strong>Privacy or data deletion:</strong> write from your account email. You can also delete your account
          yourself from the dashboard.
        </li>
        <li>
          <strong>Pro plan and payments:</strong> your account email and payment reference.
        </li>
        <li>
          <strong>Business, press or partnerships:</strong> a short note about your request.
        </li>
      </ul>

      <h2>Reporting a mistake in a chart or a guide</h2>
      <p>
        Corrections are the most useful mail we get. If a panchang date, a dasha period or a rule in one of our guides
        looks wrong, send the page link, what you expected and where you checked it (your own panchang, another
        calculator, a family purohit). For a chart that looks wrong, the birth date, time and city — and what you
        believe the Lagna or Rashi should be — is usually enough to reproduce it.
      </p>
      <p>
        Confirmed mistakes are fixed on the page and the update date is bumped. How dates are sourced and checked in the
        first place is set out in our <Link href="/editorial-policy">editorial policy</Link>, and the calculation itself
        is documented on the <Link href="/about-methodology">methodology page</Link>. Small differences between
        panchangs are normal: ephemeris maths and sunrise assumptions vary, so another calculator can show a timing a
        few minutes apart without either being wrong.
      </p>

      <h2>Privacy, data and account deletion</h2>
      <p>
        You can delete your account, with its saved charts and conversations, yourself from the dashboard at any time,
        without emailing anyone — that is the fastest route. If you would rather we did it, or you want to know what is
        stored about you, email us from your account address so we can match the request to the right account. What we
        keep and what is shared with the AI model is described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Pro, payments and refunds</h2>
      <p>
        There is no card checkout on this site. You request Pro from the <Link href="/pricing">pricing page</Link>, pay
        through the link we email you, and the higher limits are switched on for your account. Nothing auto-renews and
        no card is stored, so there is no subscription to cancel — Pro simply lapses at the end of the period you paid
        for. Refunds are handled case by case over email, as set out in our <Link href="/terms">Terms of Use</Link>.
      </p>

      <h2>What we cannot do by email</h2>
      <ul>
        <li>
          We do not give personal readings over email. For questions about your own chart, use the free{" "}
          <Link href="/kundli">Kundli</Link> tool and the <Link href="/ai-astrologer">AI astrologer</Link>.
        </li>
        <li>
          We do not sell or recommend gemstones, yantras, pujas or paid remedies, and we cannot refer you to anyone who
          does.
        </li>
        <li>
          We cannot guarantee an outcome, a wedding date or a prediction. Astrology here is guidance, not certainty.
        </li>
      </ul>

      <h2>Before you write</h2>
      <p>
        Many answers are already on the site: daily limits and what Pro includes are on the{" "}
        <Link href="/pricing">pricing page</Link>, how charts are calculated is on the{" "}
        <Link href="/about-methodology">methodology page</Link>, and the FAQ on the{" "}
        <Link href="/ai-astrologer">AI astrologer</Link> page covers most questions about the chat. See also our{" "}
        <Link href="/privacy">Privacy Policy</Link>, <Link href="/terms">Terms of Use</Link> and{" "}
        <Link href="/disclaimer">disclaimer</Link>.
      </p>
      <p>
        You can also find Astrojanta on{" "}
        {BRAND_PROFILES.map((p, i) => (
          <span key={p.url}>
            {i > 0 && " and "}
            <a href={p.url} rel="me noopener" target="_blank">
              {p.label}
            </a>
          </span>
        ))}
        . Email is still the only channel we watch properly.
      </p>
      <p>
        Astrojanta is not an emergency or counselling service. If you are in distress in India, call Tele-MANAS 14416
        (24×7, free).
      </p>
    </LegalArticle>
  );
}
