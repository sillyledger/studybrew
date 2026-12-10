import type { Metadata } from "next";
import TryingWithoutAnAccountPage from "@/components/pages/help/TryingWithoutAnAccountPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["trying-without-an-account"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/getting-started/trying-without-an-account", "zh-CN"),
};

export default function Page() {
  return <TryingWithoutAnAccountPage locale="zh-CN" />;
}
