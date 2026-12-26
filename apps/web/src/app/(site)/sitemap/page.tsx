import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { formatLongDate, UpdatedOn } from "@/components/updated-on";
import { POSTS } from "@/content/blog";
import { CLUSTERS, postsFor } from "@/content/clusters";
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph, SITE_NAME } from "@/lib/site";

const PATH = "/sitemap";
const TITLE = "Sitemap — Every Page on Astrojanta";
const DESCRIPTION =
  "Every page on Astrojanta in one list: the free Vedic tools, all Jyotish guides grouped by topic with their update dates, and the company and legal pages.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESCRIPTION),
};

const TOOLS = [
  {
    href: "/tools",
    label: "Tools hub",
    text: "All free Vedic calculators in one place.",
  },
  {
    href: "/kundli",
    label: "Free Janam Kundli",
    text: "Lagna, Rashi, Nakshatra, Navamsa, dasha, Manglik and Sade Sati.",
  },
  { href: "/matching", label: "Kundli matching (36 gun)", text: "Ashtakoot Guna Milan with Nadi and Bhakoot flags." },
  {
    href: "/manglik",
    label: "Manglik dosha calculator",
    text: "Mars from the Lagna and the Moon, with cancellations.",
  },
  { href: "/moon-sign", label: "Moon sign & Nakshatra finder", text: "Your Vedic Rashi, birth star and pada." },
  {
    href: "/sade-sati",
    label: "Sade Sati calculator",
    text: "Shani transit vs natal Moon — phase and Saturn sign periods.",
  },
  {
    href: "/mahadasha",
    label: "Mahadasha calculator",
    text: "Vimshottari sequence from natal Moon nakshatra — balance, current maha–antar.",
  },
  { href: "/ai-astrologer", label: "AI astrologer", text: "Ask about your own chart in Hindi, Hinglish or English." },
];

const COMPANY = [
  { href: "/about", label: "About Astrojanta", text: "Who runs the site and what it offers." },
  {
    href: "/about-methodology",
    label: "Methodology",
    text: "How every chart is calculated, and where AI is not used.",
  },
  {
    href: "/editorial-policy",
    label: "Editorial policy",
    text: "Who writes the guides, which sources they are checked against.",
  },
  { href: "/pricing", label: "Pricing", text: "Free daily limits and what Pro changes." },
  { href: "/contact", label: "Contact", text: "Support, corrections, privacy requests." },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy Policy", text: "What is stored, what is shared, how to delete it." },
  { href: "/terms", label: "Terms of Use", text: "The rules for using the tools and the AI chat." },
  { href: "/disclaimer", label: "Disclaimer", text: "What astrology on this site is and is not for." },
];

export default function HtmlSitemapPage() {
  const newest = POSTS.reduce((max, p) => (p.updated > max ? p.updated : max), "");
  const byCluster = CLUSTERS.map((c) => ({ cluster: c, posts: postsFor(c.slugs) }));
  const clustered = new Set(CLUSTERS.flatMap((c) => c.slugs));
  const others = POSTS.filter((p) => !clustered.has(p.slug)).sort((a, b) => b.updated.localeCompare(a.updated));

  const linkClass = "text-gold-200 underline underline-offset-4 hover:text-gold-400";
  const h2 = "mt-14 font-display text-2xl font-semibold tracking-tight sm:text-3xl";

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={breadcrumbJsonLd([
          { path: "/", name: "Home" },
          { path: PATH, name: "Sitemap" },
        ])}
      />
      <Breadcrumbs current="Sitemap" />
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Astrojanta <span className="text-gradient-gold">sitemap</span>
      </h1>
      <p className="mt-4 text-muted">
        Every page on {SITE_NAME} in one place: the free Vedic tools, all {POSTS.length} Jyotish guides grouped by topic
        with the date each was last updated, and the company and legal pages. Guides are revisited as the sky moves —
        how that works is set out in our{" "}
        <Link href="/editorial-policy" className={linkClass}>
          editorial policy
        </Link>
        .
      </p>
      <UpdatedOn date={newest} className="mt-3" />

      <h2 className={h2}>Free tools</h2>
      <ul className="mt-4 space-y-3 text-muted">
        {TOOLS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className={linkClass}>
              {t.label}
            </Link>{" "}
            — {t.text}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Guides by topic</h2>
      <p className="mt-4 text-muted">
        The{" "}
        <Link href="/blog" className={linkClass}>
          blog index
        </Link>{" "}
        lists the same guides newest first.
      </p>
      {byCluster.map(({ cluster, posts }) => (
        <section key={cluster.id} className="mt-8">
          <h3 className="font-display text-xl font-semibold">{cluster.label}</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className={linkClass}>
                  {p.title}
                </Link>{" "}
                <span className="text-sm text-muted/80">
                  — updated <time dateTime={p.updated}>{formatLongDate(p.updated)}</time>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {others.length > 0 && (
        <section className="mt-8">
          <h3 className="font-display text-xl font-semibold">More guides</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className={linkClass}>
                  {p.title}
                </Link>{" "}
                <span className="text-sm text-muted/80">
                  — updated <time dateTime={p.updated}>{formatLongDate(p.updated)}</time>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className={h2}>About Astrojanta</h2>
      <ul className="mt-4 space-y-3 text-muted">
        {COMPANY.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className={linkClass}>
              {c.label}
            </Link>{" "}
            — {c.text}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Legal</h2>
      <ul className="mt-4 space-y-3 text-muted">
        {LEGAL.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>{" "}
            — {l.text}
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-muted/80">
        Sign-in, registration and the signed-in dashboard and chat are deliberately left out of this list and out of{" "}
        <a href={absoluteUrl("/sitemap.xml")} className={linkClass}>
          sitemap.xml
        </a>
        : they are account screens with nothing to read, so they are not indexed.
      </p>
    </div>
  );
}
