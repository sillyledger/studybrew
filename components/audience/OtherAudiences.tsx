import Link from "@/components/SiteLink";
import { ICON_TILE } from "@/components/Icons";
import { SoonPill } from "@/components/MegaMenu";
import { H2, SECTION } from "@/components/product/styles";
import { AUDIENCE_ITEMS } from "@/lib/site-menus";
import { getDict, type Locale } from "@/lib/i18n";
import { dutchSpace, localizeMenuItem } from "@/lib/i18n/helpers";

export type OtherAudiencesProps = {
  title?: string;
  /** Slug of the current page (lib/site-menus.ts), left out of the list. */
  current: string;
  /** Language of the cards and the title (default English). */
  locale?: Locale;
};

/** Link cards to the other "Who it's for" pages, with their menu lines. */
export default function OtherAudiences({ title, current, locale = "en" }: OtherAudiencesProps) {
  const t = getDict(locale);
  const items = AUDIENCE_ITEMS.filter((i) => i.slug !== current).map((i) => localizeMenuItem(i, locale, t.menu));
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title ?? t.audience.otherTitle}</h2>
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                <span className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[1.02rem] font-bold">
                  {item.title}
                  {item.inDevelopment && dutchSpace(locale)}
                  {item.inDevelopment && <SoonPill label={t.nav.inDevelopment} />}
                </span>
                <span className="mt-1.5 text-[0.86rem] leading-[1.55] text-text-muted">{item.line}</span>
                <span className="mt-auto pt-4 text-[0.86rem] font-semibold text-teal underline-offset-4 group-hover:underline">
                  {t.audience.seeMore}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
