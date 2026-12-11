import type { Metadata } from "next";
import ImportIntoANotePage from "@/components/pages/help/ImportIntoANotePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").help.articles["import-into-a-note"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/notes-notebooks/import-into-a-note", "zh-TW"),
};

export default function Page() {
  return <ImportIntoANotePage locale="zh-TW" />;
}
