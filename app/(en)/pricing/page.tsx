import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Prices depend on the visitor's country, so render per request (never cached
// across countries).
export const dynamic = "force-dynamic";

const t = getDict("en").pricing;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/pricing"),
};

export default function Pricing() {
  return <PricingPage locale="en" />;
}
