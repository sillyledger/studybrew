import type { Metadata } from "next";
import TapAWordPage from "@/components/pages/product/TapAWordPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.tapAWord;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/tap-a-word", "zh-CN"),
};

export default function Page() {
  return <TapAWordPage locale="zh-CN" />;
}
