"use client";

// The "中 / EN" switch. Shown in the nav bar (also on phones, next to the menu
// button), the desktop nav and the footer. The href is the no-JavaScript
// fallback; the click handler writes the cookie and navigates to the matching
// page in the other language, keeping the query string and hash.

import { usePathname } from "next/navigation";
import { useLocaleText } from "@/components/LocaleProvider";
import { LOCALE_COOKIE, togglePath, type Locale } from "@/lib/i18n/config";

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
              e.preventDefault();
              // Production is on studybrew.co / www / app: share the choice
              // across subdomains. Local hosts stay host-only.
              const host = window.location.hostname;
              const domain = host === "studybrew.co" || host.endsWith(".studybrew.co") ? "; domain=.studybrew.co" : "";
              document.cookie = `${LOCALE_COOKIE}=${o.locale}; path=/; max-age=${YEAR}; samesite=lax${domain}`;

              const target = togglePath(o.locale, pathname);
              if (target === pathname) {
                window.location.reload();
                return;
              }
              window.location.assign(`${target}${window.location.search}${window.location.hash}`);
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
