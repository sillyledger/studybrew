import type { Metadata } from "next";
import Link from "next/link";
import HelpArticleLayout from "./HelpArticleLayout";
import { getHelpTopic, helpArticleHref, helpTopicHref, type HelpDot } from "@/lib/help";
import { getDict, localizeHref } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";
import type { Locale } from "@/lib/i18n/config";

const EYEBROW: Record<HelpDot, string> = {
  teal: "text-teal",
  blue: "text-blue",
  coral: "text-coral",
  yellow: "text-yellow",
};

function requireTopic(slug: string) {
  const topic = getHelpTopic(slug);
  if (!topic) throw new Error(`Unknown help topic: ${slug}`);
  return topic;
}

type TopicCopy = {
  title: string;
  intro: string;
  metaDescription: string;
  articles: Record<string, { title: string; description: string }>;
};

function topicCopy(slug: string, locale: Locale): TopicCopy {
  const topics = getDict(locale).help.topics as Record<string, TopicCopy>;
  return topics[slug];
}

export function helpTopicMetadata(slug: string, locale: Locale = "en"): Metadata {
  requireTopic(slug);
  const copy = topicCopy(slug, locale);
  return {
    title: `${copy.title}${getDict(locale).help.chrome.titleSuffix}`,
    description: copy.metaDescription,
    alternates: pageAlternates(helpTopicHref(slug), locale),
  };
}

/** A Help topic page: intro plus a card list of its live articles. */
export default function HelpTopicPage({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const topic = requireTopic(slug);
  const copy = topicCopy(slug, locale);
  const chrome = getDict(locale).help.chrome;
  const articles = topic.articles.filter((a) => a.live);
  const countLabel = chrome.articleCountMany.replace("{n}", String(articles.length));

  return (
    <HelpArticleLayout topic={topic.slug} locale={locale}>
      <div className={`text-[0.7rem] font-bold uppercase tracking-[0.14em] ${EYEBROW[topic.dot]}`}>
        {chrome.helpCenter}
      </div>
      <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.1] tracking-[-0.04em]">{copy.title}</h1>
      <p className="mt-3 text-[0.8rem] text-text-muted">
        {locale === "en" ? (
          <>
            {articles.length} {articles.length === 1 ? "article" : "articles"}
          </>
        ) : (
          countLabel
        )}
      </p>
      <hr className="mb-6 mt-6 border-line" />

      <p className="my-4 text-[0.92rem] leading-[1.75] text-white/80">{copy.intro}</p>

      <ul className="my-6 overflow-hidden rounded-2xl border border-line bg-panel-2">
        {articles.map((article) => (
          <li key={article.slug} className="border-b border-line last:border-b-0">
            <Link
              href={localizeHref(locale, helpArticleHref(article))}
              className="flex items-center gap-3.5 px-4 py-4 transition-colors hover:bg-panel"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[0.92rem] font-semibold tracking-[-0.02em] text-text-primary">
                  {copy.articles[article.slug]?.title ?? article.title}
                </span>
                <span className="mt-0.5 block text-[0.8rem] leading-[1.45] text-text-muted">
                  {copy.articles[article.slug]?.description ?? article.description}
                </span>
              </span>
              <span className="shrink-0 text-teal" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </HelpArticleLayout>
  );
}
