import type { Metadata } from "next";
import NotebooksAndFoldersPage from "@/components/pages/help/NotebooksAndFoldersPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").help.articles["notebooks-and-folders"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/notes-notebooks/notebooks-and-folders", "es"),
};

export default function Page() {
  return <NotebooksAndFoldersPage locale="es" />;
}
