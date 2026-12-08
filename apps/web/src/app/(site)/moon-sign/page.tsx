import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolGuideSection } from "@/components/tool-guide";
import { UpdatedOn } from "@/components/updated-on";
import { moonSignGuide } from "@/content/tool-guides";
import { pageOpenGraph } from "@/lib/site";
import { MoonSignTool } from "./moon-sign-tool";

export const metadata: Metadata = {
  title: "Vedic Moon Sign Calculator: Free Chandra Rashi",
  description:
    "Date of birth, time aur jagah daalein — turant apni Chandra rashi, nakshatra aur pada free mein jaanein. Vedic Lahiri calculation, no sign-up.",
  alternates: { canonical: "/moon-sign" },
  openGraph: pageOpenGraph("/moon-sign"),
};

export default function MoonSignPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <Breadcrumbs current="Moon Sign & Nakshatra" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Moon Sign (Chandra Rashi) <span className="text-gradient-gold">&amp; Nakshatra</span> Calculator
        </h1>
        <p className="mt-4 text-muted">
          Your Vedic rashi is the Moon’s sidereal sign — not the Western sun sign.{" "}
          <span className="font-devanagari">चंद्र राशि</span>
        </p>
        <UpdatedOn date={moonSignGuide.updated} className="mt-3" />
      </header>
      <MoonSignTool />
      <ToolGuideSection guide={moonSignGuide} />
    </div>
  );
}
