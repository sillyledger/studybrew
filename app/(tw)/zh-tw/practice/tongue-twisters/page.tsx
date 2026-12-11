import type { Metadata } from "next";
import TongueTwistersPage from "@/components/pages/TongueTwistersPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").practice.tongueTwisters;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/tongue-twisters", "zh-TW"),
};

export default function Page() {
  return <TongueTwistersPage locale="zh-TW" />;
}
