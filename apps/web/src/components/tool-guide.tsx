import Link from "next/link";
import { postsFor } from "@/content/clusters";
import type { ToolGuide } from "@/content/tool-guides";
import { absoluteUrl, FOUNDER, SITE_NAME } from "@/lib/site";
import { BlogText } from "./blog-text";
import { DataTable } from "./data-table";
import { JsonLd } from "./json-ld";
import { ToolsHubLink } from "./tools-hub-link";
import { formatLongDate } from "./updated-on";

/** Renders the long-form guide, FAQ and matching JSON-LD for a tool page. */
export function ToolGuideSection({ guide }: { guide: ToolGuide }) {
  const url = absoluteUrl(guide.path);
  const guidePosts = guide.guides ? postsFor(guide.guides.slugs) : [];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: guide.appName.replace(/^Astrojanta /, ""), item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: guide.appName,
      url,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      inLanguage: ["en-IN", "hi-IN"],
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <section className="mx-auto mt-16 max-w-3xl text-left" aria-labelledby={`${guide.id}-guide`}>
      <JsonLd data={jsonLd} />
      {guide.lead && (
        <div className="mb-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{guide.lead.heading}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            <BlogText text={guide.lead.text} />
          </p>
          {guide.lead.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-muted">
              <BlogText text={p} />
            </p>
          ))}
        </div>
      )}
      <h2 id={`${guide.id}-guide`} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        {guide.heading}
      </h2>
      {guide.sections.map((s) => (
        <div key={s.title} className="mt-8">
          {s.asH2 ? (
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h2>
          ) : (
            <h3 className="font-display text-xl font-semibold">{s.title}</h3>
          )}
          {s.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-muted">
              <BlogText text={p} />
            </p>
          ))}
          {s.table && <DataTable head={s.table.head} rows={s.table.rows} />}
          {s.afterTable?.map((p) => (
            <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-muted">
              <BlogText text={p} />
            </p>
          ))}
        </div>
      ))}
      {guide.guides && guidePosts.length > 0 && (
        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold">{guide.guides.heading}</h3>
          <p className="mt-3 leading-relaxed text-muted">{guide.guides.intro}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {guidePosts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="text-gold-200 underline underline-offset-4 hover:text-gold-400"
                >
                  {guide.guides?.anchors?.[p.slug] ?? p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-8">
        <h3 className="font-display text-xl font-semibold">Related free tools</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          {guide.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-gold-200 underline underline-offset-4 hover:text-gold-400">
                {r.label}
              </Link>{" "}
              — {r.text}
            </li>
          ))}
          <li>
            <ToolsHubLink /> — saare free Vedic calculators ek jagah.
          </li>
        </ul>
      </div>
      <div className="mt-12">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {guide.faqs.map((f) => (
            <details key={f.q} className="glass rounded-2xl px-5 py-4">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <p className="mt-10 text-xs leading-relaxed text-muted/80">
        Written and maintained by {FOUNDER.name}, founder of {SITE_NAME}, and last updated on{" "}
        <time dateTime={guide.updated}>{formatLongDate(guide.updated)}</time>. The calculation behind this tool is
        documented in our{" "}
        <Link href="/about-methodology" className="underline underline-offset-2 hover:text-ink">
          methodology
        </Link>
        , and how pages here are sourced and revised is set out in our{" "}
        <Link href="/editorial-policy" className="underline underline-offset-2 hover:text-ink">
          editorial policy
        </Link>
        . Astrology is guidance and reflection, not certainty, and never medical, legal or financial advice — see the{" "}
        <Link href="/disclaimer" className="underline underline-offset-2 hover:text-ink">
          full disclaimer
        </Link>
        .
      </p>
    </section>
  );
}
