import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { TOOLS_HUB } from "@/content/hub-pages";
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph, SITE_NAME } from "@/lib/site";

const PATH = "/tools";
const TITLE = "Free Vedic Astrology Tools";
const DESCRIPTION =
  "All free Astrojanta Vedic tools in one place: Kundli, matching, Manglik, moon sign, Sade Sati, Mahadasha and the AI astrologer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESCRIPTION),
};

export default function ToolsHubPage() {
  const linkClass = "text-gold-200 underline underline-offset-4 hover:text-gold-400";

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { path: "/", name: "Home" },
            { path: PATH, name: "Tools" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: TITLE,
            description: DESCRIPTION,
            url: absoluteUrl(PATH),
            isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
            hasPart: TOOLS_HUB.map((t) => ({
              "@type": "WebPage",
              name: t.label,
              url: absoluteUrl(t.href),
              description: t.text,
            })),
          },
        ]}
      />
      <Breadcrumbs current="Tools" />
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Free Vedic <span className="text-gradient-gold">tools</span>
      </h1>
      <p className="mt-4 text-muted">
        Every calculator and timing hub on {SITE_NAME} in one list. Chart tools need date, time and place of birth; Sade
        Sati and Mahadasha hubs explain the idea and send you to Kundli for your numbers.
      </p>
      <ul className="mt-10 space-y-5">
        {TOOLS_HUB.map((t) => (
          <li key={t.href} className="border-t border-white/8 pt-5 first:border-t-0 first:pt-0">
            <Link href={t.href} className={`font-display text-xl font-semibold ${linkClass}`}>
              {t.label}
            </Link>
            <p className="mt-2 text-muted">{t.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
