import type { Metadata } from "next";
import MainlandChinaPage from "@/components/pages/MainlandChinaPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Chinese version of /for/mainland-china (English: app/(en)/for/mainland-china/page.tsx).
const t = getDict("zh-CN").china;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/mainland-china", "zh-CN"),
};

export default function Page() {
  return <MainlandChinaPage locale="zh-CN" />;
}
