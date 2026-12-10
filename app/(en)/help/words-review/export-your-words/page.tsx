import type { Metadata } from "next";
import ExportYourWordsPage from "@/components/pages/help/ExportYourWordsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("en").help.articles["export-your-words"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/words-review/export-your-words", "en"),
};

export default function Page() {
  return <ExportYourWordsPage locale="en" />;
}
