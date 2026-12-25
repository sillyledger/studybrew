"use client";

// The language picker. One pill in the nav (desktop, phones and footer) opens a
// menu: a right-aligned panel on desktop, a bottom sheet on phones. The rows
// come from lib/i18n/languages.ts, so adding a language is one config entry.
// The href is the no-JavaScript fallback; the click handler writes the cookie
// and navigates to the matching page, keeping the query string and hash.

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { CheckIcon, GlobeIcon } from "@/components/Icons";
import { useLocaleText } from "@/components/LocaleProvider";
import {
  LOCALE_COOKIE,
  hasChineseVersion,
  stripLocale,
  togglePath,
  type Locale,
} from "@/lib/i18n/config";
import { LANGUAGES, LIVE_LANGUAGES, SOON_LANGUAGES, type LanguageOption } from "@/lib/i18n/languages";
import { menuColumns, menuRows, moveInMenu, twoColumnsFit } from "@/lib/i18n/language-menu";

const YEAR = 60 * 60 * 24 * 365;

/** Shown when the current page exists in English only. */
const NO_TRANSLATION: Record<Exclude<Locale, "en">, string> = {
  "zh-CN": "此页面暂时只有英文版。",
  "zh-TW": "此頁面暫時只有英文版。",
  nl: "Deze pagina is alleen in het Engels.",
  de: "Diese Seite gibt es nur auf Englisch.",
  fr: "Cette page existe seulement en anglais.",
  ko: "이 페이지는 영어로만 볼 수 있어요.",
  ja: "このページは英語版だけです。",
  es: "Esta página solo está en inglés.",
  "pt-BR": "Esta página só está em inglês.",
};

/** `compact`: the header's phone layout, where 320px screens need the button a little narrower. */
export default function LanguageToggle({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const pathname = usePathname();
  const { locale, nav } = useLocaleText();
  const listId = useId();

  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [columns, setColumns] = useState(2);
  const [anchor, setAnchor] = useState({ top: 0, right: 0 });
  const [focusIndex, setFocusIndex] = useState(() => Math.max(0, LIVE_LANGUAGES.findIndex((l) => l.locale === locale)));

  const rootRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOpen = useRef(false);

  const current = LANGUAGES.find((language) => language.locale === locale) ?? LIVE_LANGUAGES[0];

  const close = useCallback(() => setOpen(false), []);

  const openMenu = useCallback(() => {
    setFocusIndex(Math.max(0, LIVE_LANGUAGES.findIndex((l) => l.locale === locale)));
    setOpen(true);
  }, [locale]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  // Move focus with the list, as a listbox should. On close, wait for the
  // portal to unmount before putting focus back on the button, or the browser
  // drops it onto <body> when the focused option disappears.
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (open) optionRefs.current[focusIndex]?.focus();
  }, [open, focusIndex]);

  // The menu is portaled to the body (the nav has a backdrop filter, which
  // would otherwise trap a fixed bottom sheet). Measure the button so the
  // desktop panel still sits under it.
  useLayoutEffect(() => {
    if (!open) return;
    const measure = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      const menu = menuRef.current;
      if (!rect || !menu) return;
      setColumns(menuColumns(LIVE_LANGUAGES.length, window.innerWidth, twoColumnsFit(menu)));
      // Under the button, or higher when the list would run off the screen,
      // so every language shows without scrolling.
      const top = Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - menu.offsetHeight - 8));
      // The page width without its scrollbar, which is what `right` counts from.
      const width = document.documentElement.clientWidth;
      const right = Math.max(8, Math.min(width - rect.right, width - menu.offsetWidth - 8));
      setAnchor({ top, right });
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, columns]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, close]);

  function onMenuKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      // Tab steps through the languages; past either end it closes the menu.
      event.preventDefault();
      const next = focusIndex + (event.shiftKey ? -1 : 1);
      if (next < 0 || next >= LIVE_LANGUAGES.length) close();
      else setFocusIndex(next);
    } else {
      const next = moveInMenu(event.key, focusIndex, LIVE_LANGUAGES.length, columns);
      if (next === null) return;
      event.preventDefault();
      setFocusIndex(next);
    }
  }

  function choose(language: LanguageOption) {
    if (!language.locale) return;
    // Production is on studybrew.co / www / app: share the choice across
    // subdomains. Local hosts stay host-only. Delete an old host-only cookie
    // first, or the browser may keep sending both.
    const host = window.location.hostname;
    const domain = host === "studybrew.co" || host.endsWith(".studybrew.co") ? "; domain=.studybrew.co" : "";
    document.cookie = `${LOCALE_COOKIE}=; path=/; max-age=0`;
    document.cookie = `${LOCALE_COOKIE}=${language.locale}; path=/; max-age=${YEAR}; samesite=lax${domain}`;

    const target = togglePath(language.locale, pathname);
    const noTranslation = language.locale !== "en" && !hasChineseVersion(stripLocale(pathname));

    close();

    if (noTranslation) {
      setToast(NO_TRANSLATION[language.locale as Exclude<Locale, "en">]);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 4000);
      return;
    }
    if (target === pathname) return;
    window.location.assign(`${target}${window.location.search}${window.location.hash}`);
  }

  const gridStyle = (count: number): React.CSSProperties => ({
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${menuRows(count, columns)}, auto)`,
  });

  return (
    <>
      <div ref={rootRef} className={`relative shrink-0 ${className}`}>
        <button
          ref={buttonRef}
          type="button"
          aria-label={nav.language}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          onClick={() => (open ? close() : openMenu())}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!open) openMenu();
            }
          }}
          className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-[9px] border border-line-strong ${compact ? "px-2 min-[440px]:px-3" : "px-3"} text-[0.82rem] font-semibold leading-none text-text-primary transition-colors hover:bg-panel-hover`}
        >
          <GlobeIcon className="h-[16px] w-[16px]" />
          <span>{current.code}</span>
          <svg
            viewBox="0 0 12 12"
            aria-hidden="true"
            className={`h-3 w-3 shrink-0 ${compact ? "max-[359px]:hidden" : ""} transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          >
            <path
              d="M2.5 4.5 6 8l3.5-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {open &&
        createPortal(
          <>
            {/* Phone backdrop: tapping it closes the sheet. */}
            <div
              aria-hidden="true"
              onClick={close}
              className="fixed inset-0 z-[90] bg-black/60 lg:hidden"
            />
            <div
              ref={menuRef}
              onKeyDown={onMenuKeyDown}
              style={
                {
                  "--menu-top": `${anchor.top}px`,
                  "--menu-right": `${anchor.right}px`,
                  "--menu-min": `${columns * 200}px`,
                } as React.CSSProperties
              }
              className="fixed bottom-0 left-0 right-0 z-[100] max-h-[80vh] overflow-y-auto rounded-t-[18px] border border-line-strong bg-panel shadow-xl lg:bottom-auto lg:left-auto lg:right-[var(--menu-right)] lg:top-[var(--menu-top)] lg:max-h-[calc(100vh-16px)] lg:w-max lg:min-w-[var(--menu-min)] lg:max-w-[calc(100vw-16px)] lg:rounded-[12px]"
            >
              <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 rounded-full bg-line-strong lg:hidden" />

              <div
                id={listId}
                role="listbox"
                aria-label={nav.language}
                style={gridStyle(LIVE_LANGUAGES.length)}
                className="grid grid-flow-col gap-x-1 p-1.5 lg:p-1"
              >
                {LIVE_LANGUAGES.map((language, i) => {
                  const selected = language.locale === locale;
                  return (
                    <a
                      key={language.code}
                      ref={(el) => {
                        optionRefs.current[i] = el;
                      }}
                      role="option"
                      data-language-row
                      aria-checked={selected}
                      tabIndex={-1}
                      href={togglePath(language.locale as Locale, pathname)}
                      hrefLang={language.lang}
                      lang={language.lang}
                      onClick={(event) => {
                        event.preventDefault();
                        choose(language);
                      }}
                      className={`flex min-h-[44px] items-center justify-between gap-3 rounded-[9px] px-3.5 py-2 max-md:gap-2 max-md:px-2.5 text-[0.9rem] text-text-primary transition-colors hover:bg-panel-hover ${
                        selected ? "bg-panel-hover" : ""
                      }`}
                    >
                      <span className="flex min-w-0 flex-col whitespace-nowrap">
                        <span lang={language.lang}>{language.name}</span>
                        {language.englishName && (
                          <span className="mt-0.5 text-[0.72rem] leading-none text-text-muted-2">
                            {language.englishName}
                          </span>
                        )}
                      </span>
                      {selected && <CheckIcon className="h-4 w-4 shrink-0 text-teal" />}
                    </a>
                  );
                })}
              </div>

              {SOON_LANGUAGES.length > 0 && (
              <div className="border-t border-line pb-2 pt-3">
                <div className="px-[18px] pb-1 max-md:px-4 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-text-muted-2">
                  Coming soon
                </div>
                <div style={gridStyle(SOON_LANGUAGES.length)} className="grid grid-flow-col gap-x-1 px-1.5 lg:px-1">
                  {SOON_LANGUAGES.map((language) => (
                    <div
                      key={language.code}
                      aria-disabled="true"
                      data-language-row
                      className="flex min-h-[44px] cursor-not-allowed items-center justify-between gap-3 px-3.5 py-2 max-md:gap-2 max-md:px-2.5 text-text-muted-2 opacity-60"
                    >
                      <span className="flex min-w-0 flex-col whitespace-nowrap">
                        <span lang={language.lang}>{language.name}</span>
                        <span className="mt-0.5 text-[0.72rem] leading-none">{language.englishName}</span>
                      </span>
                      <span className="shrink-0 rounded-full border border-line px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide">
                        Soon
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              )}
            </div>
          </>,
          document.body
        )}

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
