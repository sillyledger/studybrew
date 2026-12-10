import type { Metadata } from "next";
import NotebooksAndFoldersPage from "@/components/pages/help/NotebooksAndFoldersPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["notebooks-and-folders"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/notes-notebooks/notebooks-and-folders", "zh-CN"),
};

export default function Page() {
  return <NotebooksAndFoldersPage locale="zh-CN" />;
}
