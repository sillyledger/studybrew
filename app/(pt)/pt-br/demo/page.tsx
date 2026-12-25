import type { Metadata } from "next";
import DemoPage from "@/components/pages/DemoPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").demo;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: pageAlternates("/demo", "pt-BR"),
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://studybrew.co/pt-br/demo",
    siteName: "Study Brew",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
};

export default function Page() {
  return <DemoPage locale="pt-BR" />;
}
