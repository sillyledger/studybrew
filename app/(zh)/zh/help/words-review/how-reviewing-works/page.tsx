import type { Metadata } from "next";
import HowReviewingWorksPage from "@/components/pages/help/HowReviewingWorksPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["how-reviewing-works"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/words-review/how-reviewing-works", "zh-CN"),
};

export default function Page() {
  return <HowReviewingWorksPage locale="zh-CN" />;
}
