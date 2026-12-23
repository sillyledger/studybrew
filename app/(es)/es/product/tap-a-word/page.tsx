import type { Metadata } from "next";
import TapAWordPage from "@/components/pages/product/TapAWordPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").product.tapAWord;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/product/tap-a-word", "es"),
};

export default function Page() {
  return <TapAWordPage locale="es" />;
}
