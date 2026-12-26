import {
  HeartHandshake,
  Hourglass,
  MessageCircleHeart,
  MoonStar,
  Orbit,
  ScrollText,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Card } from "@/components/ui/card";
import { UpdatedOn } from "@/components/updated-on";
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph, SITE_NAME } from "@/lib/site";

const PATH = "/tools";
const UPDATED = "2026-12-26";
const TITLE = "Free Vedic Tools: Kundli se AI Tak";
const DESCRIPTION =
  "Saare free Vedic calculators ek jagah: Kundli, matching, Manglik, Chandra rashi, Sade Sati, Mahadasha aur AI chat. Accurate Lahiri maths — no fear, no upsells.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESCRIPTION),
};

const TOOLS = [
  {
    href: "/kundli",
    icon: ScrollText,
    title: "Free Janam Kundli",
    text: "Birth date, time and place se Lagna, Rashi, Nakshatra, Navamsa, Vimshottari dasha, Manglik aur Sade Sati — no sign-up.",
  },
  {
    href: "/matching",
    icon: HeartHandshake,
    title: "Kundli matching (36 gun)",
    text: "Ashtakoot Guna Milan out of 36 from both Moon signs and nakshatras, with Nadi and Bhakoot dosha flags.",
  },
  {
    href: "/manglik",
    icon: Sparkles,
    title: "Manglik dosha calculator",
    text: "Mars in the 1st, 2nd, 4th, 7th, 8th or 12th from Lagna and Moon, plus classical cancellation (parihar) notes.",
  },
  {
    href: "/moon-sign",
    icon: MoonStar,
    title: "Moon sign & Nakshatra",
    text: "Vedic Chandra rashi, birth nakshatra and pada — sidereal Lahiri, not a Western sun sign.",
  },
  {
    href: "/sade-sati",
    icon: Orbit,
    title: "Sade Sati calculator",
    text: "Checks whether Shani is in the 12th, 1st or 2nd rashi from your natal Moon, names the phase, and lists Saturn sign periods.",
  },
  {
    href: "/mahadasha",
    icon: Hourglass,
    title: "Mahadasha calculator",
    text: "Vimshottari sequence from natal Moon nakshatra: dasha balance, nine mahadashas, and the current maha–antar pair.",
  },
  {
    href: "/ai-astrologer",
    icon: MessageCircleHeart,
    title: "AI astrologer",
    text: "Ask about your calculated chart in Hindi, Hinglish or English. Needs a free account for the chat.",
  },
] as const;

export default function ToolsHubPage() {
  const jsonLd = [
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
      mainEntity: {
        "@type": "ItemList",
        itemListElement: TOOLS.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t.title,
          url: absoluteUrl(t.href),
          description: t.text,
        })),
      },
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs current="Tools" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Free Vedic <span className="text-gradient-gold">tools</span> — Kundli se AI tak
        </h1>
        <p className="mt-4 text-muted">
          Ek jagah par Astrojanta ke saare free calculators. Har tool apne chart par Lahiri maths se chalta hai —
          calm facts, no fear, no gemstone or puja pitch.{" "}
          <span className="font-devanagari">मुफ़्त ज्योतिष कैलकुलेटर</span>
        </p>
        <UpdatedOn date={UPDATED} className="mt-3" />
      </header>

      <section className="mt-12" aria-labelledby="tools-list-title">
        <h2 id="tools-list-title" className="sr-only">
          All free Astrojanta tools
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="block h-full">
                <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                  <div className="grid size-12 place-items-center rounded-2xl bg-gradient-gold text-night-950">
                    <t.icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
