import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import CheckoutClient from "./CheckoutClient";
import { APP_UPGRADE_URL } from "@/lib/site";

// The app sends users here as /checkout?t=<token>. Paddle.js loads only on
// this page. Mainland China (CN) gets a choice of prices; everyone else goes
// straight into the yearly checkout. Not in the sitemap.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout | Study Brew",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  const { t } = await searchParams;
  const token = (Array.isArray(t) ? t[0] : t)?.trim();
  if (!token) redirect(APP_UPGRADE_URL);

  const country = (await headers()).get("x-vercel-ip-country")?.toUpperCase();

  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[560px] px-6 py-20 text-center md:py-24">
        <div className="inline-flex rounded-full bg-teal-tint px-3 py-1.5 font-medium text-[0.7rem] text-teal">
          Plus
        </div>
        <CheckoutClient
          token={token}
          clientToken={process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ?? ""}
          mainlandChina={country === "CN"}
        />
      </div>
    </main>
  );
}
