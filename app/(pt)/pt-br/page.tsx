import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Brazilian Portuguese home page (English: app/(en)/page.tsx). Price depends on country, so per request.
export const dynamic = "force-dynamic";

const t = getDict("pt-BR").home;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/", "pt-BR"),
};

export default function Home() {
  return <HomePage locale="pt-BR" />;
}
