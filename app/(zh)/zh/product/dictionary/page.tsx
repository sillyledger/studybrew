import type { Metadata } from "next";
import DictionaryFeaturePage from "@/components/pages/product/DictionaryFeaturePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.dictionary;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/dictionary", "zh-CN"),
};

export default function Page() {
  return <DictionaryFeaturePage locale="zh-CN" />;
}
