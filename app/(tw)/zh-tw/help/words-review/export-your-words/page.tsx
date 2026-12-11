import type { Metadata } from "next";
import ExportYourWordsPage from "@/components/pages/help/ExportYourWordsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").help.articles["export-your-words"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/words-review/export-your-words", "zh-TW"),
};

export default function Page() {
  return <ExportYourWordsPage locale="zh-TW" />;
}
