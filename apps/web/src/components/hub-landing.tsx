import Link from "next/link";
import type { HubPage } from "@/content/hub-pages";
import { absoluteUrl, FOUNDER, ORGANIZATION_ID, SITE_NAME } from "@/lib/site";
import { AuthorBox } from "./author-box";
import { BlogText } from "./blog-text";
import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd } from "./json-ld";
import { ButtonLink } from "./ui/button";

/** Strip [text](/path) for FAQPage JSON-LD while visible copy keeps links. */
const stripLinks = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const H2 = "mt-12 font-display text-2xl font-semibold tracking-tight sm:text-3xl";
const P = "mt-4 leading-relaxed text-muted";

export function HubLanding({ page }: { page: HubPage }) {
  const url = absoluteUrl(page.path);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: page.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      description: page.description,
      url,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
      about: { "@id": ORGANIZATION_ID },
      author: { "@type": "Person", name: FOUNDER.name, url: absoluteUrl("/editorial-policy") },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs current={page.title} />
      <article className="mt-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{page.h1}</h1>
        <section className="glass mt-6 rounded-2xl px-5 py-5" aria-labelledby="hub-short-answer">
          <h2 id="hub-short-answer" className="font-display text-xl font-semibold tracking-tight">
            {page.shortAnswer.heading}
          </h2>
          <p className="mt-3 leading-relaxed text-ink/90">
            <BlogText text={page.shortAnswer.text} />
          </p>
        </section>
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className={H2}>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 48)} className={P}>
                <BlogText text={p} />
              </p>
            ))}
          </section>
        ))}

        <section className="glass mt-14 rounded-3xl px-6 py-10 text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{page.cta.label}</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">{page.cta.text}</p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href={page.cta.href} size="lg">
              {page.cta.label}
            </ButtonLink>
          </div>
        </section>

        {page.related.length > 0 && (
          <section className="mt-14" aria-labelledby="hub-related">
            <h2 id="hub-related" className={H2}>
              Related
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {page.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-gold-200 underline underline-offset-4 hover:text-gold-400">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14">
          <h2 className={H2}>Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {page.faqs.map((f) => (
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
          Astrology offers guidance and reflection, not certainty. Nothing here is medical, legal, financial or
          psychological advice — see our{" "}
          <Link href="/disclaimer" className="underline underline-offset-2 hover:text-ink">
            disclaimer
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
