"use client";

import { useState } from "react";
import SiteLink from "@/components/SiteLink";
import MenuPreview from "@/components/MenuPreviews";
import { ICON_TILE } from "@/components/Icons";
import { useLocaleText } from "@/components/LocaleProvider";
import { dutchSpace } from "@/lib/i18n/helpers";
import { NAV_AT } from "@/components/nav-layout";
import type { MenuItem } from "@/lib/site-menus";

/** Amber "Soon" pill for items that aren't live yet. `label` is the word in the page's language. */
export function SoonPill({ label = "Soon" }: { label?: string }) {
  return (
    <span className="shrink-0 rounded-full border border-yellow/45 px-[6px] py-[3px] text-[10px] font-semibold uppercase leading-none tracking-[0.06em] text-yellow">
      {label}
    </span>
  );
}

/** Icon tile + bold title + one muted line. Used by the mega menu and the mobile menu. */
export function MenuItemContent({ item }: { item: MenuItem }) {
  const Icon = item.icon;
  const { locale, nav } = useLocaleText();
  return (
    <>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${ICON_TILE[item.tile]}`}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-[0.92rem] font-bold text-text-primary">
          {item.title}
          {item.inDevelopment && dutchSpace(locale)}
          {item.inDevelopment && <SoonPill label={nav.inDevelopment} />}
        </span>
        <span className="mt-0.5 block text-[0.78rem] leading-[1.45] text-text-muted">{item.line}</span>
      </span>
    </>
  );
}

/**
 * Full-width panel under the nav: item cards in a 3-column grid on the left,
 * a preview of the hovered (or focused) card on the right.
 */
export default function MegaMenu({
  id,
  label,
  items,
  footer,
  onNavigate,
}: {
  id: string;
  label: string;
  items: MenuItem[];
  footer?: { href: string; label: string };
  onNavigate: () => void;
}) {
  const { locale } = useLocaleText();
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div id={id} role="region" aria-label={label} className={`absolute inset-x-0 top-full hidden px-6 pt-1 ${NAV_AT[locale].block} min-[1440px]:px-14`}>
      <div className="grid grid-cols-[1fr_300px] overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
        <div className="p-3">
          <div className="grid grid-cols-3 gap-1">
            {items.map((item, i) => (
              <SiteLink
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`flex items-start gap-3 rounded-[12px] p-3.5 transition-colors hover:bg-panel-hover ${
                  i === active ? "bg-panel-hover" : ""
                }`}
              >
                <MenuItemContent item={item} />
              </SiteLink>
            ))}
          </div>
          {footer && (
            <div className="mt-2 border-t border-line px-3.5 pb-1 pt-3">
              <SiteLink
                href={footer.href}
                onClick={onNavigate}
                className="text-[0.84rem] font-semibold text-teal underline-offset-4 hover:underline"
              >
                {footer.label}
              </SiteLink>
            </div>
          )}
        </div>

        <div className="border-l border-line bg-panel-2 p-5">
          <MenuPreview slug={current.slug} />
          <div className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">
            {current.title}
          </div>
          <p className="mt-1.5 text-[0.84rem] leading-[1.5] text-text-primary">
            {current.previewText}{" "}
            <SiteLink
              href={current.href}
              onClick={onNavigate}
              className="whitespace-nowrap font-semibold text-teal underline-offset-4 hover:underline"
            >
              {current.previewLink} →
            </SiteLink>
          </p>
        </div>
      </div>
    </div>
  );
}
