import type { Metadata } from "next";
import SearchAndTrashPage from "@/components/pages/help/SearchAndTrashPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("en").help.articles["search-and-trash"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/notes-notebooks/search-and-trash", "en"),
};

export default function Page() {
  return <SearchAndTrashPage locale="en" />;
}
