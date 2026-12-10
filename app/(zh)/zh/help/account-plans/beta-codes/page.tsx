import type { Metadata } from "next";
import BetaCodesPage from "@/components/pages/help/BetaCodesPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["beta-codes"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/account-plans/beta-codes", "zh-CN"),
};

export default function Page() {
  return <BetaCodesPage locale="zh-CN" />;
}
