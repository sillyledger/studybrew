import type { Metadata } from "next";
import GetStartedPage from "@/components/pages/help/GetStartedPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").help.articles["get-started-in-5-minutes"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/getting-started/get-started-in-5-minutes", "zh-TW"),
};

export default function Page() {
  return <GetStartedPage locale="zh-TW" />;
}
