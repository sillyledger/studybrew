import type { Metadata } from "next";
import PracticePage from "@/components/pages/PracticePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").practice.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice", "pt-BR"),
};

export default function Practice() {
  return <PracticePage locale="pt-BR" />;
}
