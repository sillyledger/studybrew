import type { Metadata } from "next";
import FlashcardsFeaturePage from "@/components/pages/product/FlashcardsFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").product.flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/flashcards", "nl"),
};

export default function Page() {
  return <FlashcardsFeaturePage locale="nl" />;
}
