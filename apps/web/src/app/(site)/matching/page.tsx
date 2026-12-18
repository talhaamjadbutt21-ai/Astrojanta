import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolGuideSection } from "@/components/tool-guide";
import { UpdatedOn } from "@/components/updated-on";
import { GunMilanExample } from "@/components/worked-example";
import { matchingGuide } from "@/content/tool-guides";
import { pageOpenGraph } from "@/lib/site";
import { MatchingTool } from "./matching-tool";

export const metadata: Metadata = {
  title: "Free Kundli Matching: 36 Gun Milan Online",
  description:
    "Free kundli milan by date of birth: all 36 gun, each of the 8 koot, plus Nadi aur Bhakoot dosha flags. Dekhein kitne gun mile — no sign-up needed.",
  alternates: { canonical: "/matching" },
  openGraph: pageOpenGraph("/matching"),
};

export default function MatchingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <Breadcrumbs current="Kundli Matching" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Kundli <span className="text-gradient-gold">Matching</span> (36 Gun Milan)
        </h1>
        <p className="mt-4 text-muted">
          Ashtakoot Guna Milan out of 36 points, from both Moon signs and nakshatras.{" "}
          <span className="font-devanagari">कुंडली मिलान</span>
        </p>
        <UpdatedOn date={matchingGuide.updated} className="mt-3" />
      </header>
      <MatchingTool />
      <div className="mx-auto max-w-3xl">
        <GunMilanExample heading="Scorecard kaisa dikhta hai: do asli matches" />
      </div>
      <ToolGuideSection guide={matchingGuide} />
    </div>
  );
}
