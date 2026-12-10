"use client";

// The "中 / EN" switch. Shown in the nav bar (also on phones, next to the menu
// button), the desktop nav and the footer. The href is the no-JavaScript
// fallback; the click handler writes the cookie and navigates to the matching
// page in the other language, keeping the query string and hash.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocaleText } from "@/components/LocaleProvider";
import { LOCALE_COOKIE, hasChineseVersion, stripLocale, togglePath, type Locale } from "@/lib/i18n/config";

const YEAR = 60 * 60 * 24 * 365;

const OPTIONS: { locale: Locale; label: string; lang: string; name: string }[] = [
  { locale: "zh-CN", label: "中", lang: "zh-CN", name: "简体中文" },
  { locale: "en", label: "EN", lang: "en", name: "English" },
];

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { locale, nav } = useLocaleText();
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  return (
    <>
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
                // across subdomains. Local hosts stay host-only. Remove an old
                // host-only cookie first, or the browser may keep sending both.
                const host = window.location.hostname;
                const domain = host === "studybrew.co" || host.endsWith(".studybrew.co") ? "; domain=.studybrew.co" : "";
                document.cookie = `${LOCALE_COOKIE}=; path=/; max-age=0`;
                document.cookie = `${LOCALE_COOKIE}=${o.locale}; path=/; max-age=${YEAR}; samesite=lax${domain}`;

                const chineseVersionExists = hasChineseVersion(stripLocale(pathname));
                if (o.locale === "zh-CN" && !chineseVersionExists) {
                  setShowToast(true);
                  if (toastTimer.current) clearTimeout(toastTimer.current);
                  toastTimer.current = setTimeout(() => setShowToast(false), 4000);
                  return;
                }

                const target = togglePath(o.locale, pathname);
                if (target === pathname) return;
                window.location.assign(`${target}${window.location.search}${window.location.hash}`);
              }}
              className="rounded-full px-2.5 py-[7px] text-text-muted transition-colors hover:text-text-primary"
            >
              {o.label}
            </a>
          )
        )}
      </div>
      {showToast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-line-strong bg-background px-4 py-2 text-[0.82rem] font-medium text-text-primary shadow-lg"
        >
          此页面暂时只有英文版。
        </div>
      )}
    </>
  );
}
