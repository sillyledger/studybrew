import type { Metadata } from "next";
import FlashcardsPage from "@/components/pages/FlashcardsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("ko").flashcards;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/flashcards", "ko"),
};

export default function Flashcards() {
  return <FlashcardsPage locale="ko" />;
}
