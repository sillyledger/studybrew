import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").contact;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/contact", "zh-TW"),
};

export default function Contact() {
  return <ContactPage locale="zh-TW" />;
}
