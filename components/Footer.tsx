import SiteLink from "@/components/SiteLink";
import LanguageToggle from "@/components/LanguageToggle";
import { APP_URL } from "@/lib/site";
import { ALL_FEATURES_HREF, AUDIENCE_ITEMS, PRODUCT_ITEMS } from "@/lib/site-menus";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

function FooterLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <>
      {links.map((link) => (
        <li key={link.href}>
          <SiteLink
            href={link.href}
            className="flex min-h-[44px] items-center text-[0.88rem] text-text-muted transition-colors hover:text-text-primary md:inline md:min-h-0"
          >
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
            <a
              href="https://www.pinterest.com/studybrewstories/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="flex h-11 w-11 items-center justify-center text-text-muted-2 transition-colors hover:text-teal md:block md:h-auto md:w-auto"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345l-.333 1.36c-.053.226-.174.271-.402.165-1.495-.699-2.436-2.887-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.003 2.35-1.494 3.146 1.124.347 2.317.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
