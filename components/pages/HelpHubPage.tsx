import Link from "next/link";
import Nav from "@/components/Nav";
import HelpSearch from "@/components/help/HelpSearch";
import {
  BookIcon,
  BookmarkIcon,
  CupIcon,
  FolderIcon,
  HeadphonesIcon,
  ImportIcon,
  ShieldIcon,
  SproutIcon,
} from "@/components/Icons";
import { helpArticleHref, helpTopicCount, helpTopicHref } from "@/lib/help";
import { getDict, localizeHref, dutchSpace } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const IMPORT_ARTICLE = helpArticleHref({ topic: "notes-notebooks", slug: "import-into-a-note" });
const GET_STARTED_ARTICLE = helpArticleHref({ topic: "getting-started", slug: "get-started-in-5-minutes" });
const REVIEW_ARTICLE = helpArticleHref({ topic: "words-review", slug: "how-reviewing-works" });
const TAP_WORD_ARTICLE = helpArticleHref({ topic: "words-review", slug: "tap-a-word-save-it" });
const BETA_CODES_ARTICLE = helpArticleHref({ topic: "account-plans", slug: "beta-codes" });

const GUIDE_ICONS = [BookIcon, ImportIcon, CupIcon];
const GUIDE_COLORS = ["teal", "blue", "yellow"];
const GUIDE_HREFS = [GET_STARTED_ARTICLE, IMPORT_ARTICLE, REVIEW_ARTICLE];

const TILE: Record<string, string> = {
  teal: "bg-teal/15 text-teal",
  blue: "bg-blue/15 text-blue",
  coral: "bg-coral/15 text-coral",
  yellow: "bg-yellow/15 text-yellow",
};

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

type DemoKind = "skeleton" | "import" | "definition" | "audio" | "plan" | "privacy";

type DemoText = {
  importTitle: string;
  importSub: string;
  savedWord: string;
  free: string;
  plusBeta: string;
  privacyBold: string;
  privacyRest: string;
};

const TOPIC_ICONS = [SproutIcon, FolderIcon, BookmarkIcon, HeadphonesIcon, UserIcon, ShieldIcon];
const TOPIC_COLORS: (keyof typeof TILE)[] = ["teal", "blue", "coral", "yellow", "teal", "blue"];
const TOPIC_SLUGS = [
  "getting-started",
  "notes-notebooks",
  "words-review",
  "stories-audio",
  "account-plans",
  "privacy-data",
];
const TOPIC_DEMOS: DemoKind[] = ["skeleton", "import", "definition", "audio", "plan", "privacy"];

function TopicDemo({ kind, text, locale }: { kind: DemoKind; text: DemoText; locale: Locale }) {
  if (kind === "skeleton") {
    return (
      <>
        <span className="block h-[5px] w-[82%] rounded-full bg-line-strong" />
        <span className="mt-1.5 block h-[5px] w-[64%] rounded-full bg-line-strong" />
      </>
    );
  }
  if (kind === "import") {
    return (
      <div className="text-[0.68rem] text-text-primary">
        {text.importTitle}
        {dutchSpace(locale)}
        <span className="mt-0.5 block text-[0.63rem] font-normal text-text-muted">
          {text.importSub}
        </span>
      </div>
    );
  }
  if (kind === "definition") {
    return (
      <div className="text-[0.68rem] font-bold text-text-primary">
        theory <span className="font-medium text-blue">noun</span>
        <span className="mt-0.5 block text-[0.63rem] font-normal leading-[1.35] text-text-muted">
          {`an idea that explains something · ${text.savedWord}`}
        </span>
      </div>
    );
  }
  if (kind === "audio") {
    return (
      <>
        <div className="flex items-center gap-2">
          <img src="/characters/anna.svg" alt="" className="h-[34px] w-[34px] rounded-lg bg-panel-2" />
          <span aria-hidden="true" className="relative h-1 flex-1 rounded-full bg-line-strong">
            <span className="absolute inset-y-0 left-0 w-[45%] rounded-full bg-teal" />
          </span>
        </div>
        <div className="mt-1.5 text-[0.62rem] leading-[1.3] text-text-muted-2">
          ▶ Anna misses her train
          <br />
          2:14 / 5:03
        </div>
      </>
    );
  }
  if (kind === "plan") {
    return (
      <>
        <div className="flex items-center gap-2 text-[0.68rem] text-text-muted">
          {text.free}
          {dutchSpace(locale)}
          <span className="rounded-full border border-line-strong px-2 py-0.5 text-[0.6rem] font-bold text-teal">
            {text.plusBeta}
          </span>
        </div>
        <span className="mt-3 block h-[5px] w-[64%] rounded-full bg-line-strong" />
      </>
    );
  }
  return (
    <div className="flex items-center gap-2 text-[0.68rem] leading-[1.35] text-text-muted">
      <LockIcon className="h-[18px] w-[18px] shrink-0 text-teal" />
      <span>
        <b className="font-bold text-text-primary">{text.privacyBold}</b>
        {text.privacyRest}
      </span>
    </div>
  );
}

const CHIP_CLASS = "rounded-full border border-line px-3 py-1.5 text-[0.75rem] text-text-muted";

/** Shared by app/(en)/help and app/(zh)/zh/help. */
export default function HelpHubPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.help.hub;
  const chrome = dict.help.chrome;
  const topics = dict.help.topics as Record<
    string,
    { title: string; articles: Record<string, { title: string; description: string }> }
  >;
  const cardCopy = t.topicCards as Record<string, { body: string }>;
  const en = locale === "en";

  const rail = [
    { label: t.startLabel, count: helpTopicCount("getting-started"), color: "bg-teal", href: "#start-here", active: true },
    ...(
      [
        ["notes-notebooks", "bg-blue"],
        ["words-review", "bg-coral"],
        ["stories-audio", "bg-yellow"],
        ["account-plans", "bg-teal"],
        ["privacy-data", "bg-blue"],
      ] as const
    ).map(([slug, color]) => ({
      label: t.rail[slug],
      count: helpTopicCount(slug),
      color,
      href: localizeHref(locale, helpTopicHref(slug)),
      active: false,
    })),
  ];

  const chips = [
    { label: t.chips.import, href: localizeHref(locale, IMPORT_ARTICLE) },
    { label: t.chips.definitions, href: localizeHref(locale, TAP_WORD_ARTICLE) },
    { label: t.chips.cup, href: localizeHref(locale, REVIEW_ARTICLE) },
    { label: t.chips.beta, href: localizeHref(locale, BETA_CODES_ARTICLE) },
  ];

  const topicCards = TOPIC_SLUGS.map((slug, i) => ({
    slug,
    title: topics[slug]?.title,
    body: cardCopy[slug]?.body,
    icon: TOPIC_ICONS[i],
    color: TOPIC_COLORS[i],
    demo: TOPIC_DEMOS[i],
  }));

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      {/* Hero */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pb-9 pt-14 md:px-14 md:pt-16">
        <div className="grid items-center gap-9 min-[820px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] min-[820px]:gap-11">
          <div>
            <div className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-teal">{t.heroEyebrow}</div>
            <h1 className="mt-3.5 text-[clamp(2.1rem,4.8vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.04em]">
              {t.heroTitle1}<br className="hidden sm:inline" />
              {t.heroTitle2}
            </h1>
            <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-[1.6] text-text-muted">
              {t.heroIntro}
            </p>

            <HelpSearch
              locale={locale}
              text={{
                placeholder: chrome.searchPlaceholder,
                searchAria: chrome.searchAria,
                resultsAria: chrome.resultsAria,
                noResults: chrome.noResults,
                contactLink: chrome.contactLink,
                topics,
              }}
            />

            <div className="mt-4 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <Link key={chip.label} href={chip.href} className={CHIP_CLASS}>
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>

          {/* "New here?" preview */}
          <div className="rounded-[18px] border border-line-strong bg-panel-2 p-[18px]">
            <div className="mb-3 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-text-muted-2">{t.newHere}</div>
            <div className="rounded-xl border border-line-strong bg-panel p-3.5">
              <div className="mb-2 text-[0.62rem] tracking-[0.06em] text-text-muted-2">{t.noteCrumb}</div>
              <div className="text-[0.92rem] font-bold">Why we sleep</div>
              <p className="mt-1.5 text-[0.73rem] leading-[1.75] text-text-muted">
                Scientists still <span className="border-b-2 border-teal pb-px">argue</span> about why we sleep. One{" "}
                <span className="border-b-2 border-teal pb-px">theory</span> says the brain uses the night to tidy up.
              </p>
            </div>
            <Link
              href={localizeHref(locale, GET_STARTED_ARTICLE)}
              className="mt-3.5 inline-flex items-center gap-2 text-[0.8rem] font-semibold text-teal"
            >
              {t.tourCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pb-20 md:px-14">
        <div className="grid gap-8 min-[820px]:grid-cols-[190px_minmax(0,1fr)] min-[820px]:gap-8">
          {/* Topic rail */}
          <aside className="self-start min-[820px]:sticky min-[820px]:top-24">
            <div className="mb-3 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-text-muted-2">{t.topicsLabel}</div>
            <div className="flex flex-col gap-0.5">
              {rail.map((item) => {
                const className = `flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[0.8rem] ${
                  item.active ? "bg-panel text-text-primary" : "text-text-muted"
                }`;
                const inner = (
                  <>
                    <span aria-hidden="true" className={`h-[7px] w-[7px] shrink-0 rounded-full ${item.color}`} />
                    <span className="truncate">{item.label}</span>
                    <span className="ml-auto text-[0.7rem] text-text-muted-2">{item.count}</span>
                  </>
                );
                return item.href.startsWith("#") ? (
                  <a key={item.label} href={item.href} className={className}>
                    {inner}
                  </a>
                ) : (
                  <Link key={item.label} href={item.href} className={className}>
                    {inner}
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 rounded-[14px] border border-line-strong bg-panel-2 p-4">
              <div className="text-[0.9rem] font-bold">{t.stillStuck}</div>
              <p className="mt-1.5 text-[0.76rem] leading-[1.55] text-text-muted">
                {t.stillStuckBody}
              </p>
              <Link
                href={localizeHref(locale, "/contact")}
                className="mt-3 block w-full rounded-[9px] bg-teal px-3.5 py-2 text-center text-[0.78rem] font-semibold text-teal-ink"
              >
                {t.contactCta}
              </Link>
            </div>
          </aside>

          <div>
            {/* Start here */}
            <h2 id="start-here" className="scroll-mt-24 text-[1.35rem] font-bold tracking-[-0.03em]">
              {t.startHeading}
            </h2>
            <p className="mb-4 mt-1 text-[0.82rem] text-text-muted">{t.startSub}</p>
            <div className="overflow-hidden rounded-2xl border border-line bg-panel-2">
              {t.guides.map((guide, i) => {
                const Icon = GUIDE_ICONS[i];
                const number = String(i + 1).padStart(2, "0");
                const rowClass = "flex items-center gap-3.5 border-b border-line px-4 py-4 last:border-b-0";
                const inner = (
                  <>
                    <span className="w-5 shrink-0 text-[0.72rem] font-bold text-text-muted-2">{number}</span>
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] ${TILE[GUIDE_COLORS[i]]}`}>
                      <Icon className="h-[19px] w-[19px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.92rem] font-bold tracking-[-0.02em]">{guide.title}</span>
                      <span className="mt-0.5 block text-[0.8rem] leading-[1.45] text-text-muted">{guide.body}</span>
                    </span>
                    <span className="shrink-0 text-teal" aria-hidden="true">
                      →
                    </span>
                  </>
                );
                return (
                  <Link key={number} href={localizeHref(locale, GUIDE_HREFS[i])} className={rowClass}>
                    {inner}
                  </Link>
                );
              })}
            </div>

            {/* Topic cards */}
            <div className="mt-10">
              <h2 className="text-[1.35rem] font-bold tracking-[-0.03em]">{t.pickHeading}</h2>
              <p className="mb-4 mt-1 text-[0.82rem] text-text-muted">
                {t.pickSub}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topicCards.map((topic) => {
                  const Icon = topic.icon;
                  const cardClass = "rounded-[15px] border border-line bg-panel-2 p-4";
                  const count = helpTopicCount(topic.slug);
                  const inner = (
                    <>
                      <span className={`mb-3 flex h-[38px] w-[38px] items-center justify-center rounded-[10px] ${TILE[topic.color]}`}>
                        <Icon className="h-[19px] w-[19px]" />
                      </span>
                      <h3 className="text-[0.94rem] font-bold tracking-[-0.02em]">{topic.title}</h3>
                      <p className="mb-0 mt-1 min-h-[3.4em] text-[0.78rem] leading-[1.45] text-text-muted">{topic.body}</p>
                      <div className="mt-3 h-[78px] overflow-hidden rounded-[9px] border border-line bg-panel p-2.5">
                        <TopicDemo kind={topic.demo} text={t.demo} locale={locale} />
                      </div>
                      <span className="mt-3 inline-flex gap-1.5 text-[0.74rem] font-semibold text-teal">
                        {en ? (
                          <>{count} articles →</>
                        ) : (
                          t.articlesCount.replace("{n}", String(count))
                        )}
                      </span>
                    </>
                  );
                  return (
                    <Link
                      key={topic.slug}
                      href={localizeHref(locale, helpTopicHref(topic.slug))}
                      className={`block ${cardClass}`}
                    >
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-10">
              <h2 className="mb-1 text-[1.35rem] font-bold tracking-[-0.03em]">{t.faqHeading}</h2>
              <div className="border-t border-line">
                {t.faq.map((item, i) => (
                  <details key={item.q} className={`group border-b border-line`} open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[0.86rem] font-semibold [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="text-[1.1rem] leading-none text-teal group-open:hidden">+</span>
                      <span className="hidden text-[1.1rem] leading-none text-teal group-open:inline">−</span>
                    </summary>
                    <p className="mx-0.5 mb-3.5 text-[0.82rem] leading-[1.65] text-text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
