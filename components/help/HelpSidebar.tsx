import Link from "@/components/SiteLink";
import { HELP_TOPICS, helpArticleHref, helpTopicHref, type HelpDot } from "@/lib/help";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import SoonTag from "./SoonTag";

const DOT: Record<HelpDot, string> = {
  teal: "bg-teal",
  blue: "bg-blue",
  coral: "bg-coral",
  yellow: "bg-yellow",
};

export default function HelpSidebar({
  activeTopic,
  activeArticle,
  locale = "en",
}: {
  activeTopic?: string;
  activeArticle?: string;
  locale?: Locale;
}) {
  const dict = getDict(locale);
  const t = dict.help.chrome;
  const topics = dict.help.topics as Record<
    string,
    { title: string; articles: Record<string, { title: string }> }
  >;

  return (
    <aside className="self-start min-[860px]:sticky min-[860px]:top-24">
      <Link
        href={localizeHref(locale, "/help")}
        className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-text-muted transition-colors hover:text-text-primary"
      >
        {t.backToHelp}
      </Link>

      <nav aria-label={t.navAria} className="mt-6 flex flex-col gap-6">
        {HELP_TOPICS.map((topic) => (
          <div key={topic.slug}>
            <Link
              href={localizeHref(locale, helpTopicHref(topic.slug))}
              className="mb-2 flex items-center gap-2 text-text-muted-2 transition-colors hover:text-text-primary"
            >
              <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-[2px] ${DOT[topic.dot]}`} />
              <span className="text-[0.64rem] font-bold uppercase tracking-[0.14em]">
                {topics[topic.slug]?.title ?? topic.title}
              </span>
            </Link>
            <ul className="border-l border-line">
              {topic.articles.map((article) => {
                const active = article.topic === activeTopic && article.slug === activeArticle;
                const title = topics[topic.slug]?.articles?.[article.slug]?.title ?? article.title;
                if (!article.live) {
                  return (
                    <li
                      key={article.slug}
                      className="flex items-center gap-2 py-1.5 pl-3.5 text-[0.8rem] text-text-muted opacity-50"
                    >
                      <span className="min-w-0">{title}</span>
                      <SoonTag label={t.soon} />
                    </li>
                  );
                }
                return (
                  <li key={article.slug}>
                    <Link
                      href={localizeHref(locale, helpArticleHref(article))}
                      aria-current={active ? "page" : undefined}
                      className={`-ml-px block border-l-2 py-1.5 pl-3.5 text-[0.8rem] transition-colors ${
                        active
                          ? "border-teal font-semibold text-text-primary"
                          : "border-transparent text-text-muted hover:text-text-primary"
                      }`}
                    >
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
