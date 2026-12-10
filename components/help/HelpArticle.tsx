import HelpArticleLayout from "./HelpArticleLayout";
import HelpPrevNext from "./HelpPrevNext";
import HelpFeedback from "./HelpFeedback";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { getHelpTopic } from "@/lib/help";

const EYEBROW = {
  teal: "text-teal",
  blue: "text-blue",
  coral: "text-coral",
  yellow: "text-yellow",
} as const;

/**
 * Header, footer and shell for a Help article. The title, the topic name and
 * the read time come from the dictionary, so they match the sidebar.
 */
export default function HelpArticle({
  locale,
  topic,
  article,
  children,
}: {
  locale: Locale;
  topic: string;
  article: string;
  children: React.ReactNode;
}) {
  const dict = getDict(locale);
  const t = dict.help.chrome;
  const topics = dict.help.topics as Record<
    string,
    { title: string; articles: Record<string, { title: string }> }
  >;
  const articles = (dict.help.articles ?? {}) as Record<string, { readTime: string }>;
  const dot = getHelpTopic(topic)?.dot ?? "teal";

  return (
    <HelpArticleLayout topic={topic} article={article} locale={locale}>
      <div className={`text-[0.7rem] font-bold uppercase tracking-[0.14em] ${EYEBROW[dot]}`}>
        {topics[topic]?.title}
      </div>
      <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.1] tracking-[-0.04em]">
        {topics[topic]?.articles?.[article]?.title}
      </h1>
      <p className="mt-3 text-[0.8rem] text-text-muted">{articles[article]?.readTime}</p>
      <hr className="mb-6 mt-6 border-line" />

      {children}

      <HelpPrevNext topic={topic} article={article} locale={locale} />
      <HelpFeedback
        question={t.feedbackQuestion}
        yes={t.yes}
        no={t.no}
        thanks={t.thanks}
      />
    </HelpArticleLayout>
  );
}
