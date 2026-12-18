import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { POSTS } from "@/content/blog";
import { CLUSTERS, postsFor } from "@/content/clusters";
import { absoluteUrl, FOUNDER, pageOpenGraph, SITE_NAME } from "@/lib/site";

const PATH = "/blog";
const TITLE = "Astrology Blog: Kundli Milan, Dosh & Rashifal";
const DESCRIPTION =
  "Saral Vedic astrology guides: kundli milan aur 36 gun, Nadi, Bhakoot, Manglik aur Kaal Sarp dosh, Sade Sati, mahadasha, rashifal aur 2027 muhurat.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESCRIPTION),
};

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** How many entries the "Recently updated" changelog shows. */
const CHANGELOG_LENGTH = 8;

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  const newest = POSTS.reduce((max, p) => (p.updated > max ? p.updated : max), "");
  // Visible curation record, built from the posts' own dates: most recently touched first,
  // and honest about whether a date is a revision or the original publication.
  const changelog = [...POSTS]
    .sort((a, b) => b.updated.localeCompare(a.updated) || b.published.localeCompare(a.published))
    .slice(0, CHANGELOG_LENGTH)
    .map((p) => ({ post: p, revised: p.updated > p.published }));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(PATH) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${SITE_NAME} Blog`,
      url: absoluteUrl(PATH),
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: absoluteUrl(`/blog/${p.slug}`),
        datePublished: p.published,
        dateModified: p.updated,
      })),
    },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs current="Blog" />
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Astrojanta <span className="text-gradient-gold">Blog</span>
      </h1>
      <p className="mt-4 text-muted">{DESCRIPTION}</p>
      <p className="mt-4 text-sm text-muted">
        {posts.length} guides, all written by{" "}
        <Link href="/about-methodology" className="underline underline-offset-4 hover:text-ink">
          {FOUNDER.name}
        </Link>
        , founder of {SITE_NAME}. Panchang dates and transit timings are checked against the sources named in our{" "}
        <Link href="/editorial-policy" className="underline underline-offset-4 hover:text-ink">
          editorial policy
        </Link>
        , and each guide carries the date it was last revised. Newest update:{" "}
        <time dateTime={newest}>{fmt(newest)}</time>.
      </p>
      <section aria-labelledby="recently-updated" className="mt-10">
        <h2 id="recently-updated" className="font-display text-2xl font-semibold tracking-tight">
          Recently updated
        </h2>
        <p className="mt-3 text-sm text-muted">
          Guides are revised when a panchang source changes, a date passes, or a reader reports a mistake. These are the{" "}
          {CHANGELOG_LENGTH} most recently touched, with the date each one was last worked on.
        </p>
        <ol className="glass mt-4 divide-y divide-white/8 rounded-2xl px-5 py-2">
          {changelog.map(({ post, revised }) => (
            <li key={post.slug} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3">
              <time
                dateTime={post.updated}
                className="w-32 shrink-0 text-xs uppercase tracking-wider text-muted tabular-nums"
              >
                {fmt(post.updated)}
              </time>
              <Link
                href={`/blog/${post.slug}`}
                className="min-w-0 flex-1 text-gold-200 underline underline-offset-4 hover:text-gold-400"
              >
                {post.title}
              </Link>
              <span className="text-xs text-muted">{revised ? "Revised" : "New guide"}</span>
            </li>
          ))}
        </ol>
      </section>
      <nav aria-labelledby="topics" className="mt-10">
        <h2 id="topics" className="font-display text-2xl font-semibold tracking-tight">
          Topic se padhein
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {CLUSTERS.map((c) => (
            <section key={c.id} className="glass rounded-2xl px-5 py-5">
              <h3 className="font-display text-lg font-semibold">{c.label}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {postsFor(c.slugs).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-gold-200 underline underline-offset-4 hover:text-gold-400"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Free tools:{" "}
          <Link href="/kundli" className="underline underline-offset-4 hover:text-ink">
            Janam Kundli
          </Link>{" "}
          ·{" "}
          <Link href="/matching" className="underline underline-offset-4 hover:text-ink">
            Kundli milan
          </Link>{" "}
          ·{" "}
          <Link href="/manglik" className="underline underline-offset-4 hover:text-ink">
            Manglik check
          </Link>{" "}
          ·{" "}
          <Link href="/moon-sign" className="underline underline-offset-4 hover:text-ink">
            Rashi finder
          </Link>{" "}
          ·{" "}
          <Link href="/ai-astrologer" className="underline underline-offset-4 hover:text-ink">
            AI astrologer
          </Link>
        </p>
      </nav>
      <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Latest guides</h2>
      <ul className="mt-4 space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="glass rounded-2xl px-5 py-5">
            <p className="text-xs uppercase tracking-wider text-muted">
              {p.updated > p.published ? `Updated ${fmt(p.updated)}` : fmt(p.published)}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold">
              <Link href={`/blog/${p.slug}`} className="hover:text-gold-200">
                {p.title}
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
