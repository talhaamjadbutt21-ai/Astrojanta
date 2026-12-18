import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorBox } from "@/components/author-box";
import { BlogText } from "@/components/blog-text";
import { DataTable } from "@/components/data-table";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { GunMilanExample, KundliExample } from "@/components/worked-example";
import { type Block, getPost, POSTS } from "@/content/blog";
import { relatedPosts } from "@/content/clusters";
import { absoluteUrl, FOUNDER, FOUNDER_ID, ORGANIZATION_ID, SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: post.title,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [{ url: `${path}/og-image`, width: 1200, height: 630, alt: post.title }],
    },
  };
}

/** FAQ answers may use [text](/path) links; structured data needs plain text. */
const stripLinks = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const H2 = "mt-12 font-display text-2xl font-semibold tracking-tight sm:text-3xl";
const P = "mt-4 leading-relaxed text-muted";

function BlogBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className={`${H2}${block.id ? " scroll-mt-24" : ""}`}>
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 id={block.id} className={`mt-8 font-display text-xl font-semibold${block.id ? " scroll-mt-24" : ""}`}>
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className={P}>
          <BlogText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {block.items.map((it) => (
            <li key={it}>
              <BlogText text={it} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return <DataTable head={block.head} rows={block.rows} />;
    case "example":
      return block.example === "kundli" ? (
        <KundliExample heading={block.heading} />
      ) : (
        <GunMilanExample heading={block.heading} />
      );
  }
}

/** Stable React keys for a post's blocks: content-derived, with a counter to break ties. */
function blockKeys(blocks: Block[]): string[] {
  const seen = new Map<string, number>();
  return blocks.map((b) => {
    const body =
      b.type === "ul"
        ? b.items.join("|")
        : b.type === "table"
          ? b.head.join("|")
          : b.type === "example"
            ? b.example
            : b.text;
    const base = `${b.type}:${body.slice(0, 60)}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}#${n}`;
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = absoluteUrl(`/blog/${post.slug}`);
  // Topic-cluster internal links (see content/clusters.ts): pillars link their whole cluster,
  // other posts link the pillar plus neighbours, so older posts are not orphaned by newer ones.
  const related = relatedPosts(post.slug);
  const org = { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") };
  // Astrojanta is a one-person project, so every guide is credited to its actual author.
  const author = { "@type": "Person", "@id": FOUNDER_ID, name: FOUNDER.name, url: absoluteUrl("/editorial-policy") };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: url,
      url,
      image: absoluteUrl(`/blog/${post.slug}/og-image`),
      isPartOf: { "@type": "Blog", name: `${SITE_NAME} Blog`, url: absoluteUrl("/blog") },
      inLanguage: "en-IN",
      keywords: post.keyword,
      author,
      publisher: { ...org, "@id": ORGANIZATION_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
      })),
    },
  ];

  const keys = blockKeys(post.body);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="hover:text-ink">
              Blog
            </Link>
          </li>
        </ol>
      </nav>
      <article className="mt-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{post.h1}</h1>
        <p className="mt-3 text-sm text-muted">
          By{" "}
          <Link href="/about-methodology" className="underline underline-offset-4 hover:text-ink">
            {FOUNDER.name}, founder of {SITE_NAME}
          </Link>{" "}
          (
          <a
            href={FOUNDER.linkedin}
            rel="me noopener"
            target="_blank"
            className="underline underline-offset-4 hover:text-ink"
          >
            LinkedIn
          </a>
          ) · Published <time dateTime={post.published}>{fmt(post.published)}</time>
          {post.updated > post.published && (
            <>
              {" "}
              · Updated <time dateTime={post.updated}>{fmt(post.updated)}</time>
            </>
          )}{" "}
          ·{" "}
          <Link href="/editorial-policy" className="underline underline-offset-4 hover:text-ink">
            Editorial policy
          </Link>
        </p>
        {post.shortAnswer && (
          <section className="glass mt-6 rounded-2xl px-5 py-5" aria-labelledby="short-answer">
            <h2 id="short-answer" className="font-display text-xl font-semibold tracking-tight">
              {post.shortAnswer.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-ink/90">
              <BlogText text={post.shortAnswer.text} />
            </p>
          </section>
        )}
        <p className="mt-6 text-lg leading-relaxed text-ink/90">
          <BlogText text={post.intro} />
        </p>
        {post.body.map((b, i) => (
          <BlogBlock key={keys[i]} block={b} />
        ))}

        <section className="glass mt-14 rounded-3xl px-6 py-10 text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            See what this means for your chart
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Make your free Kundli in seconds, then ask the AI astrologer about your own houses and dasha.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/ai-astrologer" size="lg" className="w-full sm:w-auto">
              Ask the AI astrologer
            </ButtonLink>
            <ButtonLink href="/kundli" variant="secondary" size="lg" className="w-full sm:w-auto">
              Make my free Kundli
            </ButtonLink>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-14" aria-labelledby="related-posts">
            <h2 id="related-posts" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Related guides
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="text-gold-200 underline underline-offset-4 hover:text-gold-400"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {post.faqs.map((f) => (
              <details key={f.q} className="glass rounded-2xl px-5 py-4">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-muted">
                  <BlogText text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </section>
        <AuthorBox />
        <p className="mt-10 text-xs leading-relaxed text-muted/80">
          Astrology offers guidance and reflection, not certainty. Nothing in this guide is medical, legal, financial or
          psychological advice — see our{" "}
          <Link href="/disclaimer" className="underline underline-offset-2 hover:text-ink">
            disclaimer
          </Link>
          . Dates and rules here are checked against the sources named in our{" "}
          <Link href="/editorial-policy" className="underline underline-offset-2 hover:text-ink">
            editorial policy
          </Link>
          ; if something looks wrong,{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-ink">
            tell us
          </Link>{" "}
          and we will fix it.
        </p>
      </article>
    </div>
  );
}
