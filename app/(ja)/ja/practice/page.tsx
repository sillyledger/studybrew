import type { Metadata } from "next";
import PracticePage from "@/components/pages/PracticePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("ja").practice.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice", "ja"),
};

export default function Practice() {
  return <PracticePage locale="ja" />;
}
