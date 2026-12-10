"use client";

// The "中 / EN" switch. Shown in the nav bar (also on phones, next to the menu
// button), the desktop nav and the footer. It's two plain links, so it works
// without JavaScript too; the click handler only remembers the choice in a
// cookie, which middleware.ts reads so "/" doesn't bounce you back.

import { usePathname } from "next/navigation";
import { useLocaleText } from "@/components/LocaleProvider";
import { LOCALE_COOKIE, ZH_PAGES, stripLocale, togglePath, type Locale } from "@/lib/i18n/config";

const YEAR = 60 * 60 * 24 * 365;

const OPTIONS: { locale: Locale; label: string; lang: string; name: string }[] = [
  { locale: "zh-CN", label: "中", lang: "zh-CN", name: "简体中文" },
  { locale: "en", label: "EN", lang: "en", name: "English" },
];

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { locale, nav } = useLocaleText();

  return (
    <div
      role="group"
      aria-label={nav.language}
      className={`inline-flex shrink-0 items-center rounded-full border border-line-strong p-0.5 text-[0.74rem] font-semibold leading-none ${className}`}
    >
      {OPTIONS.map((o) =>
        o.locale === locale ? (
          <span
            key={o.locale}
            aria-current="true"
            lang={o.lang}
            className="rounded-full bg-text-primary px-2.5 py-[7px] text-background"
          >
            {o.label}
          </span>
        ) : (
          <a
            key={o.locale}
            href={togglePath(o.locale, pathname)}
            hrefLang={o.lang}
            lang={o.lang}
            title={o.name}
            onClick={(e) => {
              // Production is on studybrew.co / www / app: share the choice
              // across subdomains. Local hosts stay host-only.
              const host = window.location.hostname;
              const domain = host === "studybrew.co" || host.endsWith(".studybrew.co") ? "; domain=.studybrew.co" : "";
              document.cookie = `${LOCALE_COOKIE}=${o.locale}; path=/; max-age=${YEAR}; samesite=lax${domain}`;
              // Same page in the other language: keep its query string
              // (e.g. /checkout?t=...), which the bare link would drop.
              if (window.location.search && ZH_PAGES.includes(stripLocale(pathname))) {
                e.preventDefault();
                window.location.assign(togglePath(o.locale, pathname) + window.location.search);
              }
            }}
            className="rounded-full px-2.5 py-[7px] text-text-muted transition-colors hover:text-text-primary"
          >
            {o.label}
          </a>
        ),
      )}
    </div>
  );
}
