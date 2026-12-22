import type { Metadata } from "next";
import CheckoutPage from "@/components/pages/CheckoutPage";
import { getDict } from "@/lib/i18n";

// The app sends users here as /checkout?t=<token>; the page itself is in
// components/pages/CheckoutPage.tsx (shared with the other languages). Not in the sitemap.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getDict("en").checkout.metaTitle,
  robots: { index: false, follow: false },
};

export default function Checkout({
  searchParams,
}: {
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  return <CheckoutPage locale="en" searchParams={searchParams} />;
}
