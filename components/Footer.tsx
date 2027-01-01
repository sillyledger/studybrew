import CookieSettingsLink from "@/components/CookieSettingsLink";
import SiteLink from "@/components/SiteLink";
import LanguageToggle from "@/components/LanguageToggle";
import { APP_URL } from "@/lib/site";
import { ALL_FEATURES_HREF, AUDIENCE_ITEMS, PRODUCT_ITEMS } from "@/lib/site-menus";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

const LINK_CLASS =
  "flex min-h-[44px] items-center text-[0.88rem] text-text-muted transition-colors hover:text-text-primary md:inline md:min-h-0";

function FooterLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <>
      {links.map((link) => (
        <li key={link.href}>
          <SiteLink href={link.href} className={LINK_CLASS}>
            {link.label}
          </SiteLink>
        </li>
      ))}
    </>
  );
}

function FooterColumn({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 font-medium md:mb-[1.1rem] text-[0.76rem] text-text-muted-2">
        {heading}
      </div>
      <ul className="flex flex-col md:gap-3">{children}</ul>
    </div>
  );
}

export default function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale);
  const f = t.footer;
  const link = (href: string, label: string) => ({ href: localizeHref(locale, href), label });

  const featureLinks = [
    ...PRODUCT_ITEMS.map((i) => link(i.href, t.menu[i.slug as keyof typeof t.menu].title)),
    link(ALL_FEATURES_HREF, f.allFeatures),
  ];
  const audienceLinks = AUDIENCE_ITEMS.map((i) => link(i.href, t.menu[i.slug as keyof typeof t.menu].title));
  const exploreLinks = [
    link("/flashcards", f.flashcards),
    link("/stories", f.stories),
    link("/topics", t.nav.topics),
    link("/practice", f.practice),
    link("/demo", f.demo),
    link("/pricing", f.pricing),
    link(APP_URL, f.app),
  ];
  const companyLinks = [
    link("/about", f.about),
    link("/roadmap", f.roadmap),
    link("/contact", f.contact),
    link("/help", f.help),
  ];
  const legalLinks = [
    link("/privacy", f.privacy),
    link("/terms", f.terms),
    link("/cookies", f.cookies),
    link("https://app.studybrew.co/credits", f.credits),
  ];

  return (
    <footer>
      <div className="mx-auto w-full max-w-[1120px] border-t border-line-soft px-6 pt-[3.2rem] md:px-14">
        <div className="grid grid-cols-2 gap-x-[2rem] gap-y-[2.5rem] pb-[2.8rem] sm:grid-cols-3 lg:grid-cols-[1.25fr_repeat(5,1fr)]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            {/* The container's px-6 / px-14 inset is pulled back at wide widths so the logo
                starts at the divider line's left edge (and at the header logo on lg). */}
            <SiteLink href={localizeHref(locale, "/")} aria-label="Study Brew" className="inline-flex lg:-ml-8 xl:-ml-14">
              <img src="/studybrew-logo.svg" alt="" width={26} height={26} />
            </SiteLink>
          </div>

          <FooterColumn heading={f.product}>
            <FooterLinks links={featureLinks} />
          </FooterColumn>

          <FooterColumn heading={f.audience}>
            <FooterLinks links={audienceLinks} />
          </FooterColumn>

          <FooterColumn heading={f.explore}>
            <FooterLinks links={exploreLinks} />
          </FooterColumn>

          <FooterColumn heading={f.company}>
            <FooterLinks links={companyLinks} />
          </FooterColumn>

          <FooterColumn heading={f.legal}>
            <FooterLinks links={legalLinks} />
            <CookieSettingsLink label={t.consent.title} className={LINK_CLASS} />
          </FooterColumn>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1120px] px-6 md:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-soft py-[1.6rem]">
          <span className="font-medium text-[0.72rem] text-text-muted-2">
            {f.copyright}
          </span>
          <span className="font-medium text-[0.72rem] text-text-muted-2">
            {f.tagline}
          </span>
          <div className="flex items-center gap-[0.9rem]">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
