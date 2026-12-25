import type { Metadata } from "next";
import WordGamePage from "@/components/pages/WordGamePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").practice.wordGame;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/word-game", "pt-BR"),
};

export default function Page() {
  return <WordGamePage locale="pt-BR" />;
}
