import Link from "next/link";
import { ICON_TILE } from "@/components/Icons";
import { PRODUCT_ITEMS } from "@/lib/site-menus";
import { H2, SECTION } from "./styles";

export type RelatedFeaturesProps = {
  title?: string;
  /** Slugs from PRODUCT_ITEMS (lib/site-menus.ts), in order. */
  slugs: string[];
};

/** Link cards to other feature pages, with each one's menu line. */
export default function RelatedFeatures({ title = "Goes well with", slugs }: RelatedFeaturesProps) {
  const items = slugs
    .map((s) => PRODUCT_ITEMS.find((i) => i.slug === s))
    .filter((i): i is (typeof PRODUCT_ITEMS)[number] => Boolean(i));
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      <ul className="mt-9 grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-[18px] border border-line bg-panel-2 p-[22px] transition-colors hover:border-line-strong"
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-[11px] ${ICON_TILE[item.tile]}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[0.9rem] leading-[1.6] text-text-muted">{item.line}</p>
                <span className="mt-4 text-[0.9rem] font-semibold text-teal underline-offset-4 group-hover:underline">
                  {item.title} →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
