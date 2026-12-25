import type { Metadata } from "next";
import BetaPage from "@/components/pages/BetaPage";
import { getDict } from "@/lib/i18n";

const t = getDict("pt-BR").beta;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://studybrew.co/pt-br/beta",
    siteName: "Study Brew",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: t.title,
    description: t.description,
  },
};

export default function Page() {
  return <BetaPage locale="pt-BR" />;
}
