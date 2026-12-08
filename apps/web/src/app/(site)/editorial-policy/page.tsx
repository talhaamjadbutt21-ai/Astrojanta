import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalArticle } from "@/components/legal-article";
import { absoluteUrl, breadcrumbJsonLd, FOUNDER, FOUNDER_ID, ORGANIZATION_ID, pageOpenGraph } from "@/lib/site";

const PATH = "/editorial-policy";
const TITLE = "Editorial Policy — How Astrojanta Writes and Updates Its Guides";
const DESCRIPTION =
  "Who writes Astrojanta, which sources every panchang date and transit time is checked against, how guides are reviewed and updated, and where AI is and is not used.";

export const metadata: Metadata = {
  // Absolute: the brand is already in the title, so skip the "· Astrojanta" template suffix.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESCRIPTION),
};

export default function EditorialPolicyPage() {
  return (
    <LegalArticle
      eyebrow="Company"
      title="Editorial policy: how we write"
      updated="8 December 2026"
      breadcrumb={{ current: "Editorial policy" }}
    >
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: TITLE,
            description: DESCRIPTION,
            url: absoluteUrl(PATH),
            about: { "@id": ORGANIZATION_ID },
            mentions: { "@id": FOUNDER_ID },
          },
          breadcrumbJsonLd([
            { path: "/", name: "Home" },
            { path: "/about", name: "About" },
            { path: PATH, name: "Editorial policy" },
          ]),
        ]}
      />
      <p>
        Astrojanta publishes Jyotish guides, panchang dates and yearly transit readings that people use to make real
        plans — a shaadi ki tareekh, a griha pravesh, a decision about a rishta. This page says exactly who writes them,
        which sources every date is checked against, how often pages are revisited, and where AI is used and where it is
        not. If something here is not being followed on a page, that is a bug — please{" "}
        <Link href="/contact">tell us</Link>.
      </p>

      <h2>Who writes Astrojanta</h2>
      <p>
        Every guide on this site is written and checked by <strong>{FOUNDER.name}</strong>, who founded Astrojanta and
        runs it as a one-person project. There is no content team, no outside agency and no syndicated or republished
        articles. The byline on each guide links here, and the publish and update dates shown on it are the real dates
        that page changed. More about the person behind the site is on <Link href="/about">About Astrojanta</Link>.
      </p>
      <p>
        Nothing is published automatically. No page on this site is mass-generated from a keyword list, a spun template
        or a data feed, and there are no pages that exist only to hold a tool with no explanation around it.
      </p>

      <h2>Where the numbers come from</h2>
      <p>
        Astrology writing goes wrong when numbers are copied without being checked. These are the sources behind each
        kind of figure we publish.
      </p>
      <ul>
        <li>
          <strong>Charts, planet positions and dasha dates:</strong> Astrojanta&rsquo;s own calculation engine — the
          same code that powers the <Link href="/kundli">Kundli</Link>, <Link href="/matching">matching</Link>,{" "}
          <Link href="/manglik">Manglik</Link> and <Link href="/moon-sign">Moon sign</Link> tools. It uses the Astronomy
          Engine ephemeris, the sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsa, whole-sign houses, mean lunar
          nodes and IANA historical time zones. Full details are on our{" "}
          <Link href="/about-methodology">methodology page</Link>.
        </li>
        <li>
          <strong>Panchang, muhurat and shubh dates:</strong> Drik Panchang for the city named on the page (usually New
          Delhi), cross-checked against at least one more published list such as GaneshaSpeaks, ProKerala or AstroSage.
          Where two lists disagree, we say so on the page and name which panchang gives which timing, instead of quietly
          picking one.
        </li>
        <li>
          <strong>Eclipses:</strong> the NASA eclipse catalogue, with timings cross-checked against timeanddate.
        </li>
        <li>
          <strong>Jyotish rules:</strong> the classical Parashari framework used in North Indian practice — the eight
          kootas of Ashtakoot milan, the six Manglik houses, the Vimshottari cycle. Where traditions genuinely differ
          (Manglik counted from Venus, the popular belief that Manglik dosha ends at 28, the Nadi and Bhakoot parihara
          lists), the page says that they differ rather than presenting one tradition as the only one.
        </li>
      </ul>

      <h2>How a guide is written and checked</h2>
      <ul>
        <li>Every date, time and number in a draft is read off the source above, not from another astrology blog.</li>
        <li>
          Time-sensitive figures are checked on the day of writing, and the page records the city and the date of that
          check — for example &ldquo;Drik Panchang (New Delhi) figures, re-checked on 1 December 2026&rdquo;.
        </li>
        <li>
          Where two sources agree, we publish the date as clean. Where they do not, both readings are shown with the
          source named, so you can take the disagreement to your own purohit.
        </li>
        <li>
          Claims we cannot support are left out. We do not invent accuracy percentages, user counts, ratings or
          testimonials, and there are none anywhere on this site.
        </li>
        <li>
          Every guide links to the free tool that calculates the thing it describes, so you can check the idea against
          your own chart instead of taking our word for it.
        </li>
      </ul>

      <h2>How pages are kept up to date</h2>
      <ul>
        <li>
          Every guide shows a visible <em>Published</em> date and, once it has been revised, an <em>Updated</em> date.
          Tool pages show the date their explanatory guide last changed.
        </li>
        <li>
          Transit pages are revisited as the sky moves. When Saturn or Jupiter changes sign, or a retrograde ends, the
          affected Sade Sati, rashifal and gochar guides are rewritten to describe the current position rather than left
          in the past tense of an old year.
        </li>
        <li>
          Year pages (muhurat lists, rashifal, grahan) are re-checked against the panchang before that year begins, and
          again if a source corrects itself.
        </li>
        <li>
          The update date is only bumped when the content genuinely changed. A redesign or a deployment does not count
          as an update, and the sitemap follows the same rule.
        </li>
      </ul>

      <h2>How AI is used — and where it is not</h2>
      <p>
        The <Link href="/ai-astrologer">AI astrologer</Link> is a product feature, not a writer. It never calculates
        anything: the Lagna, planets, houses, dashas and doshas it talks about all come from the calculation engine
        above, and the model may only interpret what the engine produced. It is instructed to follow the Parashari
        tradition, to use only your chart data, and to point at the houses, lords and dashas behind each answer.
      </p>
      <p>
        AI answers are machine-generated and can be wrong, incomplete or badly worded, so please use your own judgement.
        The model is provided by a third party; what is shared with it is set out in our{" "}
        <Link href="/privacy">Privacy Policy</Link>. Messages that suggest a crisis are not answered with astrology — we
        show helpline details instead, such as Tele-MANAS (14416, India, 24×7, free).
      </p>
      <p>
        The written guides are a separate thing from the chat. They are checked line by line against the sources listed
        above before publishing, and a guide is never shipped as raw generated text.
      </p>

      <h2>Corrections</h2>
      <p>
        If a date, a calculation or a rule on this site is wrong, we want to know. Email{" "}
        <a href={`mailto:${FOUNDER.email}`}>{FOUNDER.email}</a> or use the <Link href="/contact">contact page</Link>,
        and include the page and what looks wrong. A confirmed mistake is corrected on the page itself, the update date
        is bumped, and where a published date or timing changes we say what changed rather than editing it away
        silently.
      </p>

      <h2>Independence, money and advertising</h2>
      <ul>
        <li>
          Astrojanta is funded by the optional <Link href="/pricing">Pro plan</Link> and by advertising. Ads on this
          site are served automatically by Google; we do not choose which advertiser appears, and no advertiser has any
          say over what a guide says.
        </li>
        <li>
          There are no sponsored posts, no paid placements and no affiliate links. Our guides link to our own tools and
          to each other, and nothing else.
        </li>
        <li>
          We do not sell gemstones, yantras, pujas or paid remedies, and we never will. Upay mentioned in a guide are
          described as cultural practice, never as something you must buy.
        </li>
        <li>No fear-based predictions. Shani, Rahu and Manglik dosha are explained, not used to frighten anyone.</li>
      </ul>

      <h2>What astrology on this site is for</h2>
      <p>
        Jyotish is a traditional system for reflection and guidance. It is not a science, it cannot predict events with
        certainty, and nothing here — including AI answers — is medical, legal, financial or psychological advice. The
        full statement is on our <Link href="/disclaimer">disclaimer page</Link>, alongside our{" "}
        <Link href="/terms">Terms of Use</Link>.
      </p>
    </LegalArticle>
  );
}
