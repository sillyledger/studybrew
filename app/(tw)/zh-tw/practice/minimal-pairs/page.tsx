import type { Metadata } from "next";
import Nav from "@/components/Nav";
import MinimalPairs from "@/components/MinimalPairs";
import { MINIMAL_PAIR_GROUPS } from "@/lib/minimal-pairs";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").practice.minimalPairs;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/minimal-pairs", "zh-TW"),
};

export default function MinimalPairsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        <MinimalPairs groups={MINIMAL_PAIR_GROUPS} locale="zh-TW" />
      </div>
    </main>
  );
}
