import Link from "@/components/SiteLink";
import PageShell from "@/components/PageShell";
import { ICON_TILE } from "@/components/Icons";
import { PRODUCT_ITEMS } from "@/lib/site-menus";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/product and app/(zh)/zh/product. */
export default function ProductHubPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.product.hub;
  const menu = dict.menu as Record<string, { title: string; line: string }>;
  return (
    <PageShell
      title={t.title}
      line={t.line}
      ctaTitle={t.ctaTitle}
      ctaSub={t.ctaSub}
      signupLabel={dict.common.signUpFree}
      closedLabel={dict.common.seeRoadmap}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={localizeHref(locale, item.href)}
              className="group flex flex-col rounded-[18px] border border-line bg-panel-2 p-[22px] transition-colors hover:border-line-strong"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-[11px] ${ICON_TILE[item.tile]}`}>
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-[1.15rem] font-bold tracking-[-0.01em]">
                {locale === "en" ? item.title : menu[item.slug]?.title ?? item.title}
              </h2>
              <p className="mt-1.5 text-[0.9rem] leading-[1.6] text-text-muted">
                {locale === "en" ? item.line : menu[item.slug]?.line ?? item.line}
              </p>
              <span className="mt-5 text-[0.84rem] font-semibold text-teal underline-offset-4 group-hover:underline">
                {t.learnMore}
              </span>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
