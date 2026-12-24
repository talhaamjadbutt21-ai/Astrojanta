import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolGuideSection } from "@/components/tool-guide";
import { UpdatedOn } from "@/components/updated-on";
import { sadeSatiGuide } from "@/content/tool-guides";
import { pageOpenGraph } from "@/lib/site";
import { SadeSatiTool } from "./sade-sati-tool";

export const metadata: Metadata = {
  title: "Sade Sati Calculator: Free Shani Check",
  description:
    "Janam details daalein — turant jaanein Sade Sati chal rahi hai ya nahi, kaunsa phase, aur Shani ki relevant rashi periods. Free, no sign-up.",
  alternates: { canonical: "/sade-sati" },
  openGraph: pageOpenGraph("/sade-sati"),
};

export default function SadeSatiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <Breadcrumbs current="Sade Sati Calculator" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          <span className="text-gradient-gold">Sade Sati</span> Calculator (Free)
        </h1>
        <p className="mt-4 text-muted">
          Apni Chandra rashi se check karein — Shani 12th, 1st ya 2nd rashi mein hai toh Sade Sati. Calm facts, no
          fear. <span className="font-devanagari">साढ़े साती</span>
        </p>
        <UpdatedOn date={sadeSatiGuide.updated} className="mt-3" />
      </header>
      <SadeSatiTool />
      <ToolGuideSection guide={sadeSatiGuide} />
    </div>
  );
}
