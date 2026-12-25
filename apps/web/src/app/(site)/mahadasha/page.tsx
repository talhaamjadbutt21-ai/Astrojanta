import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolGuideSection } from "@/components/tool-guide";
import { UpdatedOn } from "@/components/updated-on";
import { mahadashaGuide } from "@/content/tool-guides";
import { pageOpenGraph } from "@/lib/site";
import { MahadashaTool } from "./mahadasha-tool";

export const metadata: Metadata = {
  title: "Mahadasha Calculator: Free Vimshottari",
  description:
    "Janam details daalein — turant apni Vimshottari mahadasha, dasha balance aur chal rahi antardasha free mein jaanein. Lahiri calculation, no sign-up.",
  alternates: { canonical: "/mahadasha" },
  openGraph: pageOpenGraph("/mahadasha"),
};

export default function MahadashaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <Breadcrumbs current="Mahadasha Calculator" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          <span className="text-gradient-gold">Mahadasha</span> Calculator (Free)
        </h1>
        <p className="mt-4 text-muted">
          Apni chal rahi Vimshottari mahadasha aur antardasha — dasha balance ke saath, Chandra nakshatra se. Calm facts,
          no fear. <span className="font-devanagari">महादशा</span>
        </p>
        <UpdatedOn date={mahadashaGuide.updated} className="mt-3" />
      </header>
      <MahadashaTool />
      <ToolGuideSection guide={mahadashaGuide} />
    </div>
  );
}
