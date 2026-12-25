import type { Metadata } from "next";
import ExportOrDeleteYourDataPage from "@/components/pages/help/ExportOrDeleteYourDataPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").help.articles["export-or-delete-your-data"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/privacy-data/export-or-delete-your-data", "pt-BR"),
};

export default function Page() {
  return <ExportOrDeleteYourDataPage locale="pt-BR" />;
}
