import { headers } from "next/headers";
import Nav from "@/components/Nav";
import { xiaoyuzhouLink } from "@/components/story/AlsoOn";
import ListenBox from "@/components/story/ListenBox";
import StoryQuiz from "@/components/story/StoryQuiz";
import { SavedWords, StoryWordsProvider } from "@/components/story/StoryWords";
import { KeyWordsCard, MoreStories, StoryHeader, StoryText, type MoreItem } from "@/components/story/StoryParts";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { appleEmbedUrl, spotifyEmbedUrl, type PublicStory } from "@/lib/public-story";
import { ECHO_ROOM_COLOR, ECHO_ROOM_LEVEL, ECHO_ROOM_NAME, getEchoRoomEpisodes } from "@/lib/echo-room";

/** /topics/echo-room/[slug] in every language: one episode (B2, no characters). */
export default async function EchoRoomEpisodePage({ locale, story }: { locale: Locale; story: PublicStory }) {
  const t = getDict(locale).echoRoomPage;
  const inChina = (await headers()).get("x-vercel-ip-country") === "CN";

  const more: MoreItem[] = (await getEchoRoomEpisodes())
    .filter((e) => e.slug !== story.slug)
    .slice(0, 3)
    .map((e) => ({
      key: e.slug,
      href: localizeHref(locale, `/topics/echo-room/${e.slug}`),
      title: e.title,
      showName: ECHO_ROOM_NAME,
      showColor: ECHO_ROOM_COLOR,
      level: ECHO_ROOM_LEVEL,
      minutes: e.minutes ?? story.minutes,
      avatarName: e.title,
      avatarSrc: null,
      oneOff: true,
    }));

  return (
    <main className="flex flex-1 flex-col" style={{ "--accent": ECHO_ROOM_COLOR } as React.CSSProperties}>
      <Nav />

      <StoryWordsProvider locale={locale}>
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-20 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <article className="min-w-0 lg:max-w-[700px]">
            <StoryHeader
              back={{ href: localizeHref(locale, "/topics/echo-room"), label: t.backToShow }}
              title={story.title}
              character={null}
              level={ECHO_ROOM_LEVEL}
              showName={ECHO_ROOM_NAME}
              category={null}
              minutes={story.minutes}
              locale={locale}
            />

            <ListenBox
              title={story.title}
              audioUrl={story.audio_url}
              spotifyEmbed={inChina ? null : spotifyEmbedUrl(story.spotify_url)}
              appleEmbed={inChina ? null : appleEmbedUrl(story.apple_url)}
              links={xiaoyuzhouLink(story.xiaoyuzhou_url, undefined, locale)}
              locale={locale}
            />

            <KeyWordsCard keyWords={story.key_words} locale={locale} />

            <StoryText story={story} locale={locale} />

            {story.quiz && Array.isArray(story.quiz.options) && story.quiz.options.length > 1 && (
              <StoryQuiz
                question={story.quiz.question}
                options={story.quiz.options}
                correctIndex={story.quiz.correct_index}
                locale={locale}
              />
            )}
          </article>

          <aside className="min-w-0">
            <div className="flex flex-col gap-5 lg:sticky lg:top-24">
              <div className="rounded-[20px] bg-panel p-5">
                <SavedWords />
              </div>
              <MoreStories heading={t.more} items={more} locale={locale} />
            </div>
          </aside>
        </div>
      </StoryWordsProvider>
    </main>
  );
}
