import type { Metadata } from "next";
import ProductHubPage from "@/components/pages/product/ProductHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product", "zh-CN"),
};

export default function Page() {
  return <ProductHubPage locale="zh-CN" />;
}
