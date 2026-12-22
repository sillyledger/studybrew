import type { Metadata } from "next";
import TopicsPage from "@/components/pages/TopicsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("fr").topics;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/topics", "fr"),
};

export default function Topics() {
  return <TopicsPage locale="fr" />;
}
