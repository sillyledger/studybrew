import type { Metadata } from "next";
import NotesAndImportPage from "@/components/pages/product/NotesAndImportPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.notesAndImport;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/notes-and-import", "zh-CN"),
};

export default function Page() {
  return <NotesAndImportPage locale="zh-CN" />;
}
