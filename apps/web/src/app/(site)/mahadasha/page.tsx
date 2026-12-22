import type { Metadata } from "next";
import { HubLanding } from "@/components/hub-landing";
import { mahadashaHub } from "@/content/hub-pages";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: mahadashaHub.title,
  description: mahadashaHub.description,
  alternates: { canonical: mahadashaHub.path },
  openGraph: pageOpenGraph(mahadashaHub.path, mahadashaHub.title, mahadashaHub.description),
};

export default function MahadashaPage() {
  return <HubLanding page={mahadashaHub} />;
}
