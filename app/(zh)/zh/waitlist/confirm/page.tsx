import type { Metadata } from "next";
import WaitlistConfirmPage from "@/components/pages/WaitlistConfirmPage";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDict("zh-CN").waitlistConfirm.title,
  robots: { index: false },
};

export default async function WaitlistConfirm({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  return <WaitlistConfirmPage locale="zh-CN" status={status} />;
}
