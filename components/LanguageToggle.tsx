"use client";

// The "EN / 简体 / 繁體" switch. Shown in the nav bar (also on phones, next to
// the menu button), the desktop nav and the footer. The href is the
// no-JavaScript fallback; the click handler writes the cookie and navigates to
// the matching page in the other language, keeping the query string and hash.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocaleText } from "@/components/LocaleProvider";
import { LOCALE_COOKIE, hasChineseVersion, stripLocale, togglePath, type Locale } from "@/lib/i18n/config";

const YEAR = 60 * 60 * 24 * 365;

const OPTIONS: { locale: Locale; label: string; lang: string; name: string }[] = [
  { locale: "en", label: "EN", lang: "en", name: "English" },
  { locale: "zh-CN", label: "简体", lang: "zh-Hans", name: "简体中文" },
  { locale: "zh-TW", label: "繁體", lang: "zh-Hant-TW", name: "繁體中文" },
];

/** Shown when the current page exists in English only. */
const NO_CHINESE_PAGE: Record<"zh-CN" | "zh-TW", string> = {
  "zh-CN": "此页面暂时只有英文版。",
  "zh-TW": "此頁面暫時只有英文版。",
};

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { locale, nav } = useLocaleText();
  const [toast, setToast] = useState<string | null>(null);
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

                if (o.locale !== "en" && !hasChineseVersion(stripLocale(pathname))) {
                  setToast(NO_CHINESE_PAGE[o.locale]);
                  if (toastTimer.current) clearTimeout(toastTimer.current);
                  toastTimer.current = setTimeout(() => setToast(null), 4000);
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
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-line-strong bg-background px-4 py-2 text-[0.82rem] font-medium text-text-primary shadow-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
}
