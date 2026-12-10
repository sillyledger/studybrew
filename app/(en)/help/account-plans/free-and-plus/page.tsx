import type { Metadata } from "next";
import FreeAndPlusPage from "@/components/pages/help/FreeAndPlusPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("en").help.articles["free-and-plus"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/account-plans/free-and-plus", "en"),
};

export default function Page() {
  return <FreeAndPlusPage locale="en" />;
}
