import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import CastAvatars from "@/components/CastAvatars";
import { MakerQuoteCard } from "@/components/audience/MakerQuote";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY, CARD, H2, SECTION } from "@/components/product/styles";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://ryokagroup.com/founder#pieter",
  "name": "Pieter Borremans",
  "url": "https://ryokagroup.com/founder",
  "jobTitle": "Founder",
  "description":
    "Pieter Borremans builds, operates & invests in software products at Ryoka.",
  "worksFor": {
    "@id": "https://ryokagroup.com/#organization",
  },
  "birthPlace": {
    "@type": "Place",
    "name": "Indonesia",
  },
  "homeLocation": [
    { "@type": "Place", "name": "Taichung" },
    { "@type": "Place", "name": "London" },
  ],
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "KdG University College Antwerp",
  },
  "sameAs": [
    "https://pieterborremans.com",
    "https://ryokagroup.com/founder",
    "https://indiehacker.blog",
    "https://ryoka.xyz",
    "https://www.linkedin.com/in/pieter-borremans/",
    "https://medium.com/@borremanspieter",
    "https://www.youtube.com/@PieterBorremans",
    "https://github.com/sillyledger",
    "https://studybrew.co",
  ],
};

const linkClass =
  "text-teal underline decoration-teal-dim underline-offset-2 hover:text-text-primary";

const CHARACTERS = [
  { slug: "anna", name: "Anna" },
  { slug: "daniel", name: "Daniel" },
  { slug: "lisa", name: "Lisa" },
  { slug: "luna", name: "Luna" },
  { slug: "princess-maja", name: "Princess Maja" },
  { slug: "caspian", name: "Caspian" },
  { slug: "sara", name: "Sara" },
  { slug: "lucy", name: "Lucy" },
  { slug: "tom", name: "Tom" },
];

/** Shared by app/(en)/about and app/(zh)/zh/about. */
export default function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.about;
  const signupLabels = locale === "en" ? {} : {
    label: dict.common.signUpFree,
    closedLabel: dict.common.seeRoadmap,
  };
  const roadmapHref = localizeHref(locale, "/roadmap");

  return (
    <main className="flex flex-1 flex-col">
      {locale === "en" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      )}

      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* 1. Hero */}
        <section className="grid items-center gap-8 pb-4 pt-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-14 md:pt-16">
          <div className="flex flex-col items-start md:order-2 md:items-center">
            <div className="rounded-full border border-teal/40 p-1.5 md:p-2.5">
              <Image
                src="/pieter study brew.png"
                alt={t.imageAlt}
                width={680}
                height={680}
                priority
                className="h-[150px] w-[150px] rounded-full object-cover md:h-[340px] md:w-[340px]"
              />
            </div>
            <p className="mt-4 rounded-full border border-line bg-panel-2 px-4 py-2 text-[0.84rem] font-semibold">
              {t.makerLine}
            </p>
          </div>
          <div className="md:order-1">
            <div className="mb-5 flex items-center gap-2.5 text-[0.8rem] font-medium text-teal">
              <span className="h-px w-5 shrink-0 bg-teal-dim" />
              <span>{t.eyebrow}</span>
            </div>
            <h1 className="text-[clamp(2.6rem,6.2vw,4.6rem)] font-bold leading-[1] tracking-[-0.035em]">
              {t.title}
            </h1>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-[1.65] text-text-muted">
              {locale === "en" ? (
                <>
                  {t.lead}{" "}
                  <span className="text-text-primary">{t.leadStrong}</span>
                </>
              ) : (
                <>
                  {t.lead}
                  <span className="text-text-primary">{t.leadStrong}</span>
                </>
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignupButton className={BTN_PRIMARY} {...signupLabels} roadmapHref={roadmapHref} />
              <Link href={localizeHref(locale, "/stories")} className={BTN_GHOST}>
                {t.listen}
              </Link>
            </div>
          </div>
        </section>

        {/* 2. The letter */}
        <section className={`${SECTION} grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16`}>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal">{t.maker}</div>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
              {t.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.74rem] text-text-muted-2">{f.label}</dt>
                  <dd className="mt-0.5 text-[0.98rem] leading-[1.4]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="flex max-w-[36em] min-w-0 flex-col gap-6 text-[1.1rem] leading-[1.8] text-text-muted md:text-[1.2rem]">
            <p>{t.letter1}</p>
            <p>
              {locale === "en" ? (
                <>
                  {t.letter2}{" "}
                  <span className="text-text-primary">{t.letter2Strong}</span>
                </>
              ) : (
                <>
                  {t.letter2}
                  <span className="text-text-primary">{t.letter2Strong}</span>
                </>
              )}
            </p>
            <p>{t.letter3}</p>

            <div className="my-4">
              <MakerQuoteCard quote={t.quote} byline={t.quoteByline} />
            </div>

            <h3 className="mt-6 text-[1.6rem] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary">
              {t.started}
            </h3>
            <p>
              {locale === "en" ? (
                <>
                  {t.story1}{" "}
                  <Link href={localizeHref(locale, "/stories?show=story-brew")} className={linkClass}>
                    {t.storyLink}
                  </Link>{" "}
                  {t.story1After}
                </>
              ) : (
                <>
                  {t.story1}
                  <Link href={localizeHref(locale, "/stories?show=story-brew")} className={linkClass}>
                    {t.storyLink}
                  </Link>
                  {t.story1After}
                </>
              )}
            </p>
            <p>{t.story2}</p>
            <p>{t.story3}</p>
          </div>
        </section>

        {/* 3. What I promise */}
        <section aria-labelledby="about-promise" className={SECTION}>
          <h2 id="about-promise" className={H2}>
            {t.promisesTitle}
          </h2>
          <ul className="mt-9 grid gap-4 md:grid-cols-3">
            {t.promises.map((p) => (
              <li key={p.title} className={CARD}>
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-teal" />
                <h3 className="mt-4 text-[1.15rem] leading-snug">{p.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-[1.6] text-text-muted">{p.line}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Characters */}
        <section aria-labelledby="about-characters" className={`${SECTION} grid items-center gap-8 md:grid-cols-2 md:gap-14`}>
          <div>
            <h2 id="about-characters" className={H2}>
              {t.charactersTitle}
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.65] text-text-muted">
              {t.charactersText}
            </p>
          </div>
          <CastAvatars cast={CHARACTERS} compact />
        </section>

        {/* 5. Call to action */}
        <section className={`${SECTION} pb-4`}>
          <div className="rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 text-center md:p-12">
            <h2 className={`${H2} mx-auto`}>{t.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[1.02rem] leading-[1.6] text-text-muted">
              {t.ctaText}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <SignupButton className={BTN_PRIMARY} {...signupLabels} roadmapHref={roadmapHref} />
              <Link href={localizeHref(locale, "/stories")} className={BTN_GHOST}>
                {t.browseStories}
              </Link>
            </div>
          </div>
        </section>

        {/* Say hi (unchanged) */}
        <section className="pb-10 pt-8">
          <div className="flex flex-col gap-6 rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-[1.05]">
                {t.sayHi}
              </h2>
              <p className="mt-2.5 max-w-[48ch] text-[0.98rem] leading-[1.6] text-text-muted">
                {t.sayHiText}
              </p>
            </div>
            <Link
              href={localizeHref(locale, "/contact")}
              className="inline-flex shrink-0 items-center justify-center self-start rounded-[9px] bg-text-primary px-5 py-3 text-[0.9rem] font-semibold text-background transition-opacity hover:opacity-90 md:self-auto"
            >
              {t.getInTouch}
            </Link>
          </div>
        </section>

        <p className="pb-20 text-[0.85rem] text-text-muted-2 md:pb-24">
          {locale === "en" ? (
            <>
              {t.footerPrefix}{" "}
              <a className={linkClass} href="https://point7.be" target="_blank" rel="noopener noreferrer">
                Point7
              </a>
              .
            </>
          ) : (
            <>
              {t.footerPrefix}
              <a className={linkClass} href="https://point7.be" target="_blank" rel="noopener noreferrer">
                Point7
              </a>
              .
            </>
          )}
        </p>
      </div>
    </main>
  );
}
