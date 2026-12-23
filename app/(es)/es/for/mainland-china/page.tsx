import type { Metadata } from "next";
import MainlandChinaPage from "@/components/pages/MainlandChinaPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Spanish version of /for/mainland-china (English: app/(en)/for/mainland-china/page.tsx).
const t = getDict("es").china;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/mainland-china", "es"),
};

export default function Page() {
  return <MainlandChinaPage locale="es" />;
}
