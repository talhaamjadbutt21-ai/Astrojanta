import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolGuideSection } from "@/components/tool-guide";
import { UpdatedOn } from "@/components/updated-on";
import { manglikGuide } from "@/content/tool-guides";
import { pageOpenGraph } from "@/lib/site";
import { ManglikTool } from "./manglik-tool";

export const metadata: Metadata = {
  title: "Mangal Dosha Calculator: Manglik Hoon Ya Nahi?",
  description:
    "Manglik hoon ya nahi? Free check from your birth chart — Mars from Lagna aur Chandra, plus the classical cancellation (parihar) yogas. No sign-up needed.",
  alternates: { canonical: "/manglik" },
  openGraph: pageOpenGraph("/manglik"),
};

export default function ManglikPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <Breadcrumbs current="Manglik Dosha Calculator" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          <span className="text-gradient-gold">Manglik Dosha</span> Calculator (Free)
        </h1>
        <p className="mt-4 text-muted">
          Mars in the 1st, 2nd, 4th, 7th, 8th or 12th, counted from both the Lagna and the Moon, with cancellation
          notes. <span className="font-devanagari">मंगल दोष</span>
        </p>
        <UpdatedOn date={manglikGuide.updated} className="mt-3" />
      </header>
      <ManglikTool />
      <ToolGuideSection guide={manglikGuide} />
    </div>
  );
}
