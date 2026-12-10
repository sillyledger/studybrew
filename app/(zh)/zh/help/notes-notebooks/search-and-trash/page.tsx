import type { Metadata } from "next";
import SearchAndTrashPage from "@/components/pages/help/SearchAndTrashPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["search-and-trash"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/notes-notebooks/search-and-trash", "zh-CN"),
};

export default function Page() {
  return <SearchAndTrashPage locale="zh-CN" />;
}
