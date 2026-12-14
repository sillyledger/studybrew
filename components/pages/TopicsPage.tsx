import Nav from "@/components/Nav";
import StoriesTopicsSwitch from "@/components/StoriesTopicsSwitch";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { TOPIC_SHOWS } from "@/lib/topics-shows";

/** Shared by app/(en)/topics, app/(zh)/zh/topics, app/(tw)/zh-tw/topics and app/(nl)/nl/topics. */
export default function TopicsPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).topics;
  const shows = TOPIC_SHOWS.map((show) => ({
    ...show,
    name: t.shows[show.copy].name || show.name,
    description: t.shows[show.copy].description || show.description,
    length: t.shows[show.copy].length || show.length,
  }));

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* Hero */}
        <section className="grid items-center gap-10 pb-12 pt-10 md:grid-cols-[1.35fr_1fr] md:gap-14 md:pb-16 md:pt-16">
          <div className="order-last md:order-first">
            <div className="mb-5 flex items-center gap-2.5 text-[0.8rem] font-medium text-teal">
              <span className="h-px w-5 shrink-0 bg-teal-dim" />
              <span>{t.eyebrow}</span>
            </div>
            <h1 className="max-w-[18ch] text-[clamp(2.8rem,7.5vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.035em] [text-wrap:balance]">
              {t.title}
            </h1>
            <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">{t.lead}</p>
            <StoriesTopicsSwitch locale={locale} active="topics" className="mt-7" />
          </div>

          <figure className="order-first mx-auto w-[244px] md:order-last md:w-[304px]">
            <div className="relative rotate-3 rounded-[4px] bg-[#f4f1ea] p-3 pb-9 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-white/25 backdrop-blur-[1px]" />
              <img
                src="/pieter study brew.png"
                alt={t.photoAlt}
                width={560}
                height={560}
                className="aspect-square w-full rounded-[2px] object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-2.5 text-center text-[0.82rem] font-medium text-[#3c3a36]">
                {t.photoCaption}
              </figcaption>
            </div>
          </figure>
        </section>

        {/* Who records this */}
        <section className="rounded-[22px] border border-line bg-panel-2 p-6 md:p-8">
          <p className="max-w-[78ch] text-[1rem] leading-[1.7] text-text-muted">{t.note}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {t.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-1 text-[0.76rem] font-medium text-text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {/* Shows */}
        <section className="pb-20 pt-16 md:pb-24 md:pt-20">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-tight tracking-[-0.03em]">{t.showsTitle}</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shows.map((show) => {
              const dashed = show.slug === "new-a2-show";
              const live = show.status === "live";
              const card = `relative flex h-full flex-col overflow-hidden rounded-[18px] border p-5 pt-6 ${
                dashed ? "border-dashed border-line-strong bg-transparent" : "border-line bg-panel-2"
              }`;
              const body = (
                <>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px]" style={{ background: show.colour }} />
                  <h3 className="text-[1.2rem] font-bold leading-tight">{show.name}</h3>
                  <span
                    className="mt-2 self-start rounded-full border px-2 py-0.5 text-[0.7rem] font-medium"
                    style={{ color: show.colour, borderColor: `${show.colour}55`, background: `${show.colour}1a` }}
                  >
                    {show.level}
                  </span>
                  <p className="mt-3 text-[0.9rem] leading-[1.55] text-text-muted">{show.description}</p>
                  <div className="mt-auto pt-5">
                    {show.length && <p className="text-[0.78rem] text-text-muted-2">{show.length}</p>}
                    {live ? (
                      <p className="mt-1 text-[0.82rem] font-semibold" style={{ color: show.colour }}>
                        {t.listenNow} →
                      </p>
                    ) : (
                      <p className="mt-1 text-[0.82rem] font-medium text-text-muted">{t.availableSoon}</p>
                    )}
                  </div>
                </>
              );
              return (
                <li key={show.slug}>
                  {live ? (
                    <a
                      href={localizeHref(locale, `/topics/${show.slug}`)}
                      className={`${card} transition-colors hover:border-line-strong hover:bg-panel-hover`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={card}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
