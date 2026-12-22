import type { Metadata } from "next";
import { HubLanding } from "@/components/hub-landing";
import { sadeSatiHub } from "@/content/hub-pages";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: sadeSatiHub.title,
  description: sadeSatiHub.description,
  alternates: { canonical: sadeSatiHub.path },
  openGraph: pageOpenGraph(sadeSatiHub.path, sadeSatiHub.title, sadeSatiHub.description),
};

export default function SadeSatiPage() {
  return <HubLanding page={sadeSatiHub} />;
}
