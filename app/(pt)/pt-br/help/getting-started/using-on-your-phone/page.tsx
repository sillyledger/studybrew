import type { Metadata } from "next";
import UsingOnYourPhonePage from "@/components/pages/help/UsingOnYourPhonePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").help.articles["using-on-your-phone"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/getting-started/using-on-your-phone", "pt-BR"),
};

export default function Page() {
  return <UsingOnYourPhonePage locale="pt-BR" />;
}
