import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("de").contact;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/contact", "de"),
};

export default function Contact() {
  return <ContactPage locale="de" />;
}
