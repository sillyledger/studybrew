import type { Metadata } from "next";
import ProductHubPage from "@/components/pages/product/ProductHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("de").product.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product", "de"),
};

export default function Page() {
  return <ProductHubPage locale="de" />;
}
