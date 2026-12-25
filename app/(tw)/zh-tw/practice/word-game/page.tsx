import type { Metadata } from "next";
import WordGamePage from "@/components/pages/WordGamePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").practice.wordGame;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/word-game", "zh-TW"),
};

export default function Page() {
  return <WordGamePage locale="zh-TW" />;
}
