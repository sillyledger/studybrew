import Nav from "@/components/Nav";
import { fmt, getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { ECHO_ROOM_COLOR, ECHO_ROOM_LEVEL, episodeDate, getEchoRoomEpisodes } from "@/lib/echo-room";

/** /topics/echo-room in every language: the show (B2, no characters) and its episodes, newest first. */
export default async function EchoRoomPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.echoRoomPage;
  const show = dict.topics.shows.echoRoom;
  const episodes = await getEchoRoomEpisodes();

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* Hero */}
        <section className="pb-12 pt-10 md:pb-16 md:pt-16">
          <a href={localizeHref(locale, "/topics")} className="text-[0.85rem] text-text-muted transition-colors hover:text-text-primary">
            ← {t.back}
          </a>
          <div className="mb-5 mt-8 flex items-center gap-2.5 text-[0.8rem] font-medium" style={{ color: ECHO_ROOM_COLOR }}>
            <span className="h-px w-5 shrink-0" style={{ background: ECHO_ROOM_COLOR }} />
            <span>{t.eyebrow}</span>
          </div>
          <h1 className="max-w-[18ch] text-[clamp(2.8rem,7.5vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.035em] [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">{t.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border px-2.5 py-0.5 text-[0.75rem] font-medium"
              style={{ color: ECHO_ROOM_COLOR, borderColor: `${ECHO_ROOM_COLOR}55`, background: `${ECHO_ROOM_COLOR}1a` }}
            >
              {ECHO_ROOM_LEVEL}
            </span>
            {show.length && <span className="text-[0.82rem] text-text-muted-2">{show.length}</span>}
          </div>
        </section>

        {/* Episodes */}
        <section className="pb-20 md:pb-24">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-tight tracking-[-0.03em]">{t.episodesTitle}</h2>
          {episodes.length === 0 ? (
            <div className="mt-8 rounded-[18px] border border-dashed border-line-strong p-6">
              <p className="text-[1.05rem] font-bold">{t.comingSoonTitle}</p>
              <p className="mt-2 text-[0.9rem] leading-[1.55] text-text-muted">{t.comingSoonBody}</p>
            </div>
          ) : (
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {episodes.map((episode) => {
                const date = episodeDate(episode.publishedAt, locale);
                return (
                  <li key={episode.slug}>
                    <a
                      href={localizeHref(locale, `/topics/echo-room/${episode.slug}`)}
                      className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-panel-2 p-5 pt-6 transition-colors hover:border-line-strong hover:bg-panel-hover"
                    >
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px]" style={{ background: ECHO_ROOM_COLOR }} />
                      <h3 className="text-[1.1rem] font-bold leading-snug">{episode.title}</h3>
                      {episode.teaser && <p className="mt-3 text-[0.9rem] leading-[1.55] text-text-muted">{episode.teaser}</p>}
                      <p className="mt-auto pt-5 text-[0.78rem] text-text-muted-2">
                        {[date, episode.minutes ? fmt(t.min, { n: episode.minutes }) : null].filter(Boolean).join(" · ")}
                      </p>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
