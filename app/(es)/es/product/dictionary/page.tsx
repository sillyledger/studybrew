import type { Metadata } from "next";
import DictionaryFeaturePage from "@/components/pages/product/DictionaryFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").product.dictionary;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/dictionary", "es"),
};

export default function Page() {
  return <DictionaryFeaturePage locale="es" />;
}
