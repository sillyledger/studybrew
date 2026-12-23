import type { Metadata } from "next";
import WhatStudyBrewStoresPage from "@/components/pages/help/WhatStudyBrewStoresPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").help.articles["what-study-brew-stores"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/privacy-data/what-study-brew-stores", "es"),
};

export default function Page() {
  return <WhatStudyBrewStoresPage locale="es" />;
}
