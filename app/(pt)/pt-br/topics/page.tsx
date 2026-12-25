import type { Metadata } from "next";
import TopicsPage from "@/components/pages/TopicsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").topics;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/topics", "pt-BR"),
};

export default function Topics() {
  return <TopicsPage locale="pt-BR" />;
}
