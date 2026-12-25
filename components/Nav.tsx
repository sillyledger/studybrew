"use client";

import { useEffect, useRef, useState } from "react";
import SiteLink from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import MegaMenu, { MenuItemContent } from "@/components/MegaMenu";
import LanguageToggle from "@/components/LanguageToggle";
import { useLocaleText } from "@/components/LocaleProvider";
import { APP_LOGIN_URL, APP_WELCOME_URL, SIGNUPS_OPEN } from "@/lib/site";
import { ALL_FEATURES_HREF, AUDIENCE_ITEMS, PRODUCT_ITEMS, type MenuItem } from "@/lib/site-menus";
import { localizeHref, stripLocale } from "@/lib/i18n/config";
import { localizeMenuItem } from "@/lib/i18n/helpers";
import { FULL_NAV_MIN_WIDTH, NAV_AT } from "@/components/nav-layout";

type MenuKey = "product" | "audience" | "practice";

function usePracticeItems() {
  const { locale, nav } = useLocaleText();
  const p = nav.practiceItems;
  return [
    { href: localizeHref(locale, "/flashcards"), label: p.flashcards.label, sub: p.flashcards.sub, tab: "bg-yellow", available: true },
    { href: localizeHref(locale, "/practice/word-game"), label: p.wordGame.label, sub: p.wordGame.sub, tab: "bg-coral", available: true },
    { href: localizeHref(locale, "/practice/tongue-twisters"), label: p.tongueTwisters.label, sub: p.tongueTwisters.sub, tab: "bg-teal", available: true },
    { href: localizeHref(locale, "/practice/minimal-pairs"), label: p.minimalPairs.label, sub: p.minimalPairs.sub, tab: "bg-blue", available: true },
  ];
}

const BTN =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[9px] px-4 py-2 text-[0.82rem] font-semibold transition-[opacity,background-color]";
const BTN_OUTLINE = `${BTN} border border-line-strong text-text-primary hover:bg-panel-hover`;
const BTN_PRIMARY = `${BTN} bg-teal text-teal-ink hover:opacity-90`;

/** Nav call-to-action: Log in + Sign up free once sign-ups open, otherwise Roadmap. */
function NavActions({
  className = "",
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const { locale, nav } = useLocaleText();
  if (SIGNUPS_OPEN) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <a href={APP_LOGIN_URL} onClick={onNavigate} className={BTN_OUTLINE}>
          {nav.logIn}
        </a>
        <a href={APP_WELCOME_URL} onClick={onNavigate} className={BTN_PRIMARY}>
          {nav.signUpFree}
        </a>
      </div>
    );
  }
  return (
    <div className={`flex items-center ${className}`}>
      <SiteLink href={localizeHref(locale, "/roadmap")} onClick={onNavigate} className={BTN_OUTLINE}>
        {nav.roadmap}
      </SiteLink>
    </div>
  );
}

type DropdownItem = {
  href?: string;
  label: string;
  sub: string;
  tab: string;
  available: boolean;
};

function DropdownItemContent({ item }: { item: DropdownItem }) {
  const { nav } = useLocaleText();
  return (
    <>
      <span className={`h-8 w-1 shrink-0 rounded-full ${item.tab}`} />
      <div className={item.available ? "" : "opacity-50"}>
        <h3 className="text-[0.98rem] font-bold text-text-primary">{item.label}</h3>
        <p className="mt-0.5 font-sans text-[0.78rem] text-text-muted">{item.sub}</p>
      </div>
      {!item.available && (
        <span className="ml-auto shrink-0 self-center rounded-full border border-line px-[0.55rem] py-[0.22rem] font-medium text-[0.68rem] text-text-muted-2">
          {nav.soon}
        </span>
      )}
    </>
  );
}

function DropdownPanel({
  items,
  open,
  onNavigate,
}: {
  items: DropdownItem[];
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      className={`absolute left-1/2 top-[calc(100%+14px)] w-[300px] -translate-x-1/2 rounded-2xl border border-line-strong bg-panel p-[0.6rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-opacity duration-150 ease-out ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {items.map((item) => {
        const inner = <DropdownItemContent item={item} />;

        return item.available && item.href ? (
          <SiteLink
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className="flex items-center gap-[0.85rem] rounded-[10px] p-[0.8rem] normal-case tracking-normal transition-colors hover:bg-panel-hover"
          >
            {inner}
          </SiteLink>
        ) : (
          <div
            key={item.label}
            className="flex cursor-not-allowed items-center gap-[0.85rem] rounded-[10px] p-[0.8rem] normal-case tracking-normal"
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}

const navLinkClass = (active: boolean) =>
  `whitespace-nowrap border-b-2 pb-1 transition-colors ${
    active ? "border-teal text-teal" : "border-transparent text-text-muted hover:text-text-primary"
  }`;

function Chevron({ open, className = "h-[9px] w-[9px]" }: { open: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${className} border-b-[1.5px] border-r-[1.5px] border-current transition-transform duration-200 ease-out ${
        open ? "-rotate-[135deg]" : "rotate-45"
      }`}
    />
  );
}

/** Opens its mega menu on mouse hover, and on click for keyboard and touch. */
function MegaTrigger({
  label,
  controls,
  active,
  open,
  onHover,
  onToggle,
}: {
  label: string;
  controls: string;
  active: boolean;
  open: boolean;
  onHover: () => void;
  onToggle: () => void;
}) {
  const mouseDown = useRef(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onHover();
      }}
      onPointerDown={(e) => {
        mouseDown.current = e.pointerType === "mouse";
      }}
      onClick={() => {
        // Hover already opened it for a mouse, so a mouse click keeps it open.
        // Keyboard and touch toggle.
        if (mouseDown.current) onHover();
        else onToggle();
        mouseDown.current = false;
      }}
      className={`flex items-center gap-1.5 whitespace-nowrap bg-transparent text-[0.84rem] font-medium leading-[1.5] ${navLinkClass(
        active || open
      )}`}
    >
      {label}
      <Chevron open={open} />
    </button>
  );
}

function NavDropdown({
  label,
  active,
  items,
  open,
  setOpen,
}: {
  label: string;
  active: boolean;
  items: DropdownItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, setOpen]);

  return (
    <div ref={triggerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 bg-transparent text-[0.84rem] font-medium leading-[1.5] ${navLinkClass(
          active || open
        )}`}
      >
        {label}
        <Chevron open={open} />
      </button>

      <DropdownPanel items={items} open={open} onNavigate={() => setOpen(false)} />
    </div>
  );
}

function MobileMenuSection({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: DropdownItem[];
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-line-soft py-4">
      <span className="font-medium text-[0.74rem] text-text-muted-2">
        {label}
      </span>
      <div className="mt-2 flex flex-col">
        {items.map((item) =>
          item.available && item.href ? (
            <SiteLink
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className="flex items-center gap-[0.85rem] py-[0.6rem]"
            >
              <DropdownItemContent item={item} />
            </SiteLink>
          ) : (
            <div key={item.label} className="flex items-center gap-[0.85rem] py-[0.6rem]">
              <DropdownItemContent item={item} />
            </div>
          )
        )}
      </div>
    </div>
  );
}

/** Expandable group in the mobile menu (no previews). */
function MobileMenuGroup({
  label,
  idKey,
  items,
  footer,
  active,
  onNavigate,
}: {
  label: string;
  /** Part of the panel's id, the same in every language. */
  idKey: string;
  items: MenuItem[];
  footer?: { href: string; label: string };
  active: boolean;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const id = `mobile-${idKey}`;
  return (
    <div className="border-b border-line-soft">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between py-3 text-left font-sans text-[1.35rem] font-bold ${
          active ? "text-teal" : "text-text-primary"
        }`}
      >
        {label}
        <Chevron open={open} className="mr-1 h-[10px] w-[10px]" />
      </button>
      {open && (
        <div id={id} className="flex flex-col pb-3">
          {items.map((item) => (
            <SiteLink key={item.href} href={item.href} onClick={onNavigate} className="flex items-start gap-3 py-2.5">
              <MenuItemContent item={item} />
            </SiteLink>
          ))}
          {footer && (
            <SiteLink href={footer.href} onClick={onNavigate} className="py-2.5 text-[0.9rem] font-semibold text-teal">
              {footer.label}
            </SiteLink>
          )}
        </div>
      )}
    </div>
  );
}

function MobileMenu({
  open,
  pathname,
  onNavigate,
}: {
  open: boolean;
  /** The path without the /zh prefix. */
  pathname: string;
  onNavigate: () => void;
}) {
  const { locale, nav, menu } = useLocaleText();
  const practiceItems = usePracticeItems();
  const productItems = PRODUCT_ITEMS.map((i) => localizeMenuItem(i, locale, menu));
  const audienceItems = AUDIENCE_ITEMS.map((i) => localizeMenuItem(i, locale, menu));
  const allFeatures = { href: localizeHref(locale, ALL_FEATURES_HREF), label: nav.viewAllFeatures };
  const linkClass = (active: boolean) =>
    `block border-b border-line-soft py-3 font-sans text-[1.35rem] font-bold ${
      active ? "text-teal" : "text-text-primary"
    }`;

  return (
    <div
      id="mobile-menu"
      className={`absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] overflow-y-auto overscroll-contain border-t border-line-soft bg-background px-6 py-6 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${NAV_AT[locale].hidden} ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <MobileMenuGroup
        label={nav.product}
        idKey="product"
        items={productItems}
        footer={allFeatures}
        active={pathname.startsWith("/product")}
        onNavigate={onNavigate}
      />
      <MobileMenuGroup
        label={nav.audience}
        idKey="who-it-s-for"
        items={audienceItems}
        active={pathname.startsWith("/for/")}
        onNavigate={onNavigate}
      />
      <SiteLink
        href={localizeHref(locale, "/stories")}
        onClick={onNavigate}
        className={linkClass(pathname.startsWith("/stories"))}
      >
        {nav.stories}
      </SiteLink>
      <SiteLink
        href={localizeHref(locale, "/topics")}
        onClick={onNavigate}
        className={linkClass(pathname.startsWith("/topics"))}
      >
        {nav.topics}
      </SiteLink>

      <MobileMenuSection label={nav.practice} items={practiceItems} onNavigate={onNavigate} />

      <SiteLink href={localizeHref(locale, "/pricing")} onClick={onNavigate} className={linkClass(pathname === "/pricing")}>
        {nav.pricing}
      </SiteLink>
      <SiteLink href={localizeHref(locale, "/roadmap")} onClick={onNavigate} className={linkClass(pathname === "/roadmap")}>
        {nav.roadmap}
      </SiteLink>
      <SiteLink href={localizeHref(locale, "/help")} onClick={onNavigate} className={linkClass(pathname.startsWith("/help"))}>
        {nav.help}
      </SiteLink>
      <SiteLink href={localizeHref(locale, "/contact")} onClick={onNavigate} className={linkClass(pathname === "/contact")}>
        {nav.contact}
      </SiteLink>

      <NavActions
        onNavigate={onNavigate}
        className="mt-6 border-t border-line-soft pt-6 [&>a]:flex-1 [&>a]:py-3 [&>a]:text-[0.92rem]"
      />
    </div>
  );
}

export default function Nav() {
  const fullPathname = usePathname();
  const { locale, nav, menu } = useLocaleText();
  // Active states compare against the English path, so /zh/pricing counts as /pricing.
  const pathname = stripLocale(fullPathname);
  const practiceItems = usePracticeItems();
  const productItems = PRODUCT_ITEMS.map((i) => localizeMenuItem(i, locale, menu));
  const audienceItems = AUDIENCE_ITEMS.map((i) => localizeMenuItem(i, locale, menu));
  const allFeatures = { href: localizeHref(locale, ALL_FEATURES_HREF), label: nav.viewAllFeatures };
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHeight, setNavHeight] = useState(68);
  const navRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const closeMenus = () => setOpenMenu(null);
  const toggleMenu = (key: MenuKey) => setOpenMenu((cur) => (cur === key ? null : key));

  const isPractice = pathname.startsWith("/practice") || pathname.startsWith("/flashcards");

  // Close the menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
  }, [fullPathname]);

  // Desktop menus: Escape closes them, and so does a click outside the header.
  useEffect(() => {
    if (!openMenu) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!menuOpen) return;

    if (navRef.current) setNavHeight(navRef.current.offsetHeight);

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }

    const desktop = window.matchMedia(`(min-width: ${FULL_NAV_MIN_WIDTH[locale]}px)`);
    function handleBreakpoint() {
      if (desktop.matches) setMenuOpen(false);
    }
    handleBreakpoint();

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      html.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [menuOpen, locale]);

  const linkClass = navLinkClass;
  const isMega = openMenu === "product" || openMenu === "audience";

  return (
    <nav
      ref={navRef}
      onMouseLeave={() => {
        if (isMega) closeMenus();
      }}
      style={{ "--nav-h": `${navHeight}px` } as React.CSSProperties}
      // The story player's compact bar sits just below this (components/story/ListenBox.tsx).
      data-site-nav
      className="sticky top-0 z-20 bg-background/90 backdrop-blur-md"
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-5 min-[360px]:px-5 min-[440px]:px-6 md:px-14 ${NAV_AT[locale].px} ${NAV_AT[locale].wide} ${NAV_AT[locale].gap}`}
      >
        <SiteLink href={localizeHref(locale, "/")} className="flex min-w-0 shrink-0 items-center gap-2 min-[440px]:gap-3">
          <img src="/studybrew-logo.svg" alt={nav.logoAlt} width={26} height={26} className="shrink-0" />
          <span className="whitespace-nowrap text-base font-bold min-[360px]:text-[1.1rem] min-[440px]:text-xl">Study Brew</span>
          <span
            title={nav.betaTitle}
            className="hidden shrink-0 rounded-full border border-yellow/45 min-[376px]:inline-block px-[6px] py-[3px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.06em] text-yellow"
          >
            {nav.beta}
          </span>
        </SiteLink>

        <div className={`hidden items-center gap-3 font-medium text-[0.84rem] ${NAV_AT[locale].flex} min-[1280px]:gap-4 min-[1640px]:gap-7`}>
          <MegaTrigger
            label={nav.product}
            controls="menu-product"
            active={pathname.startsWith("/product")}
            open={openMenu === "product"}
            onHover={() => setOpenMenu("product")}
            onToggle={() => toggleMenu("product")}
          />
          <MegaTrigger
            label={nav.audience}
            controls="menu-audience"
            active={pathname.startsWith("/for/")}
            open={openMenu === "audience"}
            onHover={() => setOpenMenu("audience")}
            onToggle={() => toggleMenu("audience")}
          />
          <SiteLink href={localizeHref(locale, "/stories")} className={linkClass(pathname.startsWith("/stories"))}>
            {nav.stories}
          </SiteLink>
          <SiteLink href={localizeHref(locale, "/topics")} className={linkClass(pathname.startsWith("/topics"))}>
            {nav.topics}
          </SiteLink>

          <NavDropdown
            label={nav.practice}
            active={isPractice}
            items={practiceItems}
            open={openMenu === "practice"}
            setOpen={(open) => setOpenMenu(open ? "practice" : null)}
          />

          <SiteLink href={localizeHref(locale, "/pricing")} className={linkClass(pathname === "/pricing")}>
            {nav.pricing}
          </SiteLink>
          <SiteLink href={localizeHref(locale, "/roadmap")} className={linkClass(pathname === "/roadmap")}>
            {nav.roadmap}
          </SiteLink>
          <SiteLink href={localizeHref(locale, "/help")} className={linkClass(pathname.startsWith("/help"))}>
            {nav.help}
          </SiteLink>
        </div>

        {/* Desktop: Log in / Sign up free, then the language toggle. */}
        <div className={`hidden shrink-0 items-center gap-3 ${NAV_AT[locale].flex} min-[1536px]:gap-4`}>
          <NavActions className="shrink-0 [&>a]:px-3 [&>a]:min-[1536px]:px-4" />
          <LanguageToggle />
        </div>

        {/* Phones and tablets: the language toggle sits right next to the menu button. */}
        <div className={`flex shrink-0 items-center gap-1 ${NAV_AT[locale].hidden}`}>
          <LanguageToggle compact />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="relative -my-1.5 -mr-2 h-10 w-10 shrink-0 text-text-primary"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-[18px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                menuOpen ? "-translate-y-1/2 rotate-45" : "-translate-y-[6px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-[18px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                menuOpen ? "-translate-y-1/2 -rotate-45" : "translate-y-[4.5px]"
              }`}
            />
          </button>
        </div>
      </div>

      {openMenu === "product" && (
        <MegaMenu
          key="product"
          id="menu-product"
          label={nav.product}
          items={productItems}
          footer={allFeatures}
          onNavigate={closeMenus}
        />
      )}
      {openMenu === "audience" && (
        <MegaMenu
          key="audience"
          id="menu-audience"
          label={nav.audience}
          items={audienceItems}
          onNavigate={closeMenus}
        />
      )}

      <MobileMenu open={menuOpen} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
    </nav>
  );
}
