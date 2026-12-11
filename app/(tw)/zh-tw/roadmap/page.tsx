import type { Metadata } from "next";
import RoadmapPage from "@/components/pages/RoadmapPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").roadmap;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/roadmap", "zh-TW"),
};

export default function Roadmap() {
  return <RoadmapPage locale="zh-TW" />;
}
