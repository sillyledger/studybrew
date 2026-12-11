import type { Metadata } from "next";
import PracticePage from "@/components/pages/PracticePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").practice.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice", "zh-TW"),
};

export default function Practice() {
  return <PracticePage locale="zh-TW" />;
}
