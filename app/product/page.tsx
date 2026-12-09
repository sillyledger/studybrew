import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { ICON_TILE } from "@/components/Icons";
import { PRODUCT_ITEMS } from "@/lib/site-menus";

export const metadata: Metadata = {
  title: "Features | Study Brew",
  description:
    "Everything in Study Brew: tap a word, the dictionary, notes and import, words and review, flashcards, and stories and reads.",
};

export default function ProductPage() {
  return (
    <PageShell title="Everything in Study Brew" line="Six tools for reading, saving and keeping English words.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-[18px] border border-line bg-panel-2 p-[22px] transition-colors hover:border-line-strong"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-[11px] ${ICON_TILE[item.tile]}`}>
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-[1.15rem] font-bold tracking-[-0.01em]">{item.title}</h2>
              <p className="mt-1.5 text-[0.9rem] leading-[1.6] text-text-muted">{item.line}</p>
              <span className="mt-5 text-[0.84rem] font-semibold text-teal underline-offset-4 group-hover:underline">
                Learn more →
              </span>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
