import type { Metadata } from "next";
import WordGamePage from "@/components/pages/WordGamePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").practice.wordGame;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/word-game", "nl"),
};

export default function Page() {
  return <WordGamePage locale="nl" />;
}
