import type { Metadata } from "next";
import TapAWordSaveItPage from "@/components/pages/help/TapAWordSaveItPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["tap-a-word-save-it"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/words-review/tap-a-word-save-it", "zh-CN"),
};

export default function Page() {
  return <TapAWordSaveItPage locale="zh-CN" />;
}
