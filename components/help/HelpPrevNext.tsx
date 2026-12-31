import Link from "@/components/SiteLink";
import { getHelpNeighbours, helpArticleHref, type HelpArticle } from "@/lib/help";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

function Card({
  dir,
  label,
  title,
  href,
}: {
  dir: "prev" | "next";
  label: string;
  title: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`block rounded-[12px] border border-line bg-panel-2 px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-panel ${
        dir === "next" ? "text-right sm:col-start-2" : ""
      }`}
    >
      <span className="block text-[0.7rem] font-semibold text-text-muted-2">{label}</span>
      <span className="mt-1 block text-[0.9rem] font-bold tracking-[-0.02em] text-text-primary">{title}</span>
    </Link>
  );
}

export default function HelpPrevNext({
  topic,
  article,
  locale = "en",
}: {
  topic: string;
  article: string;
  locale?: Locale;
}) {
  const { prev, next } = getHelpNeighbours(topic, article);
  if (!prev && !next) return null;
  const dict = getDict(locale);
  const t = dict.help.chrome;
  const topics = dict.help.topics as Record<string, { articles: Record<string, { title: string }> }>;
  const titleOf = (a: HelpArticle) => topics[a.topic]?.articles?.[a.slug]?.title ?? a.title;
  const hrefOf = (a: HelpArticle) => localizeHref(locale, helpArticleHref(a));

  return (
    <nav aria-label={t.moreAria} className="mt-12 grid gap-3 sm:grid-cols-2">
      {prev && <Card dir="prev" label={t.previous} title={titleOf(prev)} href={hrefOf(prev)} />}
      {next && <Card dir="next" label={t.next} title={titleOf(next)} href={hrefOf(next)} />}
    </nav>
  );
}
