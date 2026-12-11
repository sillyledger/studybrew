import type { Metadata } from "next";
import DemoPage from "@/components/pages/DemoPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").demo;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: pageAlternates("/demo", "zh-TW"),
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://studybrew.co/zh-tw/demo",
    siteName: "Study Brew",
    locale: "zh_TW",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
};

export default function Page() {
  return <DemoPage locale="zh-TW" />;
}
