import type { Metadata } from "next";
import FlashcardsPage from "@/components/pages/FlashcardsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/flashcards", "pt-BR"),
};

export default function Flashcards() {
  return <FlashcardsPage locale="pt-BR" />;
}
