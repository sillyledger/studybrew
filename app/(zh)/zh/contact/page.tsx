import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").contact;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/contact", "zh-CN"),
};

export default function Contact() {
  return <ContactPage locale="zh-CN" />;
}
