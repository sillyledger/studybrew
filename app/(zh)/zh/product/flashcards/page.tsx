import type { Metadata } from "next";
import FlashcardsFeaturePage from "@/components/pages/product/FlashcardsFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/flashcards", "zh-CN"),
};

export default function Page() {
  return <FlashcardsFeaturePage locale="zh-CN" />;
}
