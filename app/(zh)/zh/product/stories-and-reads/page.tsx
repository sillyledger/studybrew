import type { Metadata } from "next";
import StoriesAndReadsPage from "@/components/pages/product/StoriesAndReadsPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").product.storiesAndReads;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/stories-and-reads", "zh-CN"),
};

export default function Page() {
  return <StoriesAndReadsPage locale="zh-CN" />;
}
