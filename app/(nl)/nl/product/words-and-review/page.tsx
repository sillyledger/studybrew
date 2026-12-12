import type { Metadata } from "next";
import WordsAndReviewPage from "@/components/pages/product/WordsAndReviewPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").product.wordsAndReview;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/words-and-review", "nl"),
};

export default function Page() {
  return <WordsAndReviewPage locale="nl" />;
}
