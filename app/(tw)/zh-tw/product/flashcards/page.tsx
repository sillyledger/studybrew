import type { Metadata } from "next";
import FlashcardsFeaturePage from "@/components/pages/product/FlashcardsFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").product.flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/flashcards", "zh-TW"),
};

export default function Page() {
  return <FlashcardsFeaturePage locale="zh-TW" />;
}
