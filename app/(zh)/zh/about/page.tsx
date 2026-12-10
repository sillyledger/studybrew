import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").about;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/about", "zh-CN"),
};

export default function About() {
  return <AboutPage locale="zh-CN" />;
}
