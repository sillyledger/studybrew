import type { Metadata } from "next";
import RoadmapPage from "@/components/pages/RoadmapPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("ja").roadmap;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/roadmap", "ja"),
};

export default function Roadmap() {
  return <RoadmapPage locale="ja" />;
}
