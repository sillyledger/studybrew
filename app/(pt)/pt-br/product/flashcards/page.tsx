import type { Metadata } from "next";
import FlashcardsFeaturePage from "@/components/pages/product/FlashcardsFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").product.flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/flashcards", "pt-BR"),
};

export default function Page() {
  return <FlashcardsFeaturePage locale="pt-BR" />;
}
