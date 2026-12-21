import type { Metadata } from "next";
import CheckoutPage from "@/components/pages/CheckoutPage";
import { getDict } from "@/lib/i18n";

// German checkout (English: app/(en)/checkout/page.tsx). Paddle's checkout
// opens in the visitor's own language. Not in the sitemap.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getDict("de").checkout.metaTitle,
  robots: { index: false, follow: false },
};

export default function Checkout({
  searchParams,
}: {
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  return <CheckoutPage locale="de" searchParams={searchParams} />;
}
