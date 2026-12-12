import type { Metadata } from "next";
import TopicsPage from "@/components/pages/TopicsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").topics;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/topics", "nl"),
};

export default function Topics() {
  return <TopicsPage locale="nl" />;
}
