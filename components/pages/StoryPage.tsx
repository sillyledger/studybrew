import Nav from "@/components/Nav";
import AlsoOn, { xiaoyuzhouLink } from "@/components/story/AlsoOn";
import ListenBox from "@/components/story/ListenBox";
import StoryQuiz from "@/components/story/StoryQuiz";
import { SavedWords, StoryWordsProvider } from "@/components/story/StoryWords";
import { KeyWordsCard, MoreStories, StoryHeader, StoryText, type MoreItem } from "@/components/story/StoryParts";
import { SIGNUP } from "@/lib/site";
import { fmt, getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import {
  appleEmbedUrl,
  categoryHref,
  categorySlug,
  spotifyEmbedUrl,
  type PublicStory,
} from "@/lib/public-story";
import { categoryLabel } from "@/components/StoryCards";
import type { Show } from "@/lib/shows";

type Character = { name: string; avatar: string | null; slug: string };

/** Shared by app/(en)/stories/[slug] and app/(zh)/zh/stories/[slug]. */
export default function StoryPage({
  locale,
  story,
  character,
  show,
  inChina,
  more,
}: {
  locale: Locale;
  story: PublicStory;
  character: Character | null;
  show: Show | undefined;
  inChina: boolean;
  more: MoreItem[];
}) {
  const t = getDict(locale).storyPage;
  const signupLabel = locale === "en" ? SIGNUP.label : getDict(locale).common.signUpFree;
  const characterHref = character
    ? localizeHref(locale, `/stories/characters/${character.slug}`)
    : null;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <StoryWordsProvider locale={locale}>
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-20 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <article className="min-w-0 lg:max-w-[700px]">
            <StoryHeader
              back={{
                href: localizeHref(locale, categoryHref(story.category)),
                label:
                  locale === "en"
                    ? story.category || t.backFallback
                    : categoryLabel(locale, categorySlug(story.category), story.category) ||
                      t.backFallback,
              }}
              title={story.title}
              character={
                character
                  ? { name: character.name, avatar: character.avatar, href: characterHref }
                  : null
              }
              level={story.level}
              showName={story.show.name}
              category={story.category}
              minutes={story.minutes}
              locale={locale}
            />

            <ListenBox
              title={story.title}
              audioUrl={story.audio_url}
              spotifyEmbed={inChina ? null : spotifyEmbedUrl(story.spotify_url)}
              appleEmbed={inChina ? null : appleEmbedUrl(story.apple_url)}
              links={xiaoyuzhouLink(story.xiaoyuzhou_url, show, locale)}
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

            {!inChina && <AlsoOn show={show} locale={locale} />}

            {/* End card */}
            <section className="mt-6 flex flex-col items-start gap-5 rounded-[20px] border border-teal/30 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-teal)_12%,var(--color-background)),var(--color-panel)_60%)] p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
              <svg width="88" height="80" viewBox="0 0 88 80" aria-hidden="true" className="shrink-0">
                <path d="M30 8c-4 6 4 8 0 14M44 4c-4 6 4 8 0 14" stroke="#9a9894" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M14 28h52v20c0 14-11 24-26 24S14 62 14 48z" fill="none" stroke="#ECEAE6" strokeWidth="3" />
                <path d="M17 36h46v12c0 12-10 21-23 21S17 60 17 48z" fill="#5a3a26" />
                <path d="M17 36h46" stroke="#c49a6c" strokeWidth="3" />
                <path d="M66 34c10 0 10 16 0 16" fill="none" stroke="#ECEAE6" strokeWidth="3" />
                <path d="M6 76h76" stroke="#ECEAE6" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="min-w-0 flex-1">
                <h2 className="text-[1.35rem] font-bold leading-[1.2] tracking-[-0.02em]">{t.endTitle}</h2>
                <p className="mt-1.5 text-[0.92rem] leading-[1.5] text-text-muted">
                  {t.endBody}
                </p>
              </div>
              <a
                href={SIGNUP.href}
                className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[12px] bg-teal px-5 text-[0.9rem] font-semibold text-teal-ink hover:opacity-90"
              >
                {signupLabel}
              </a>
            </section>
          </article>

          {/* Sidebar (below the story on phones) */}
          <aside className="min-w-0">
            <div className="flex flex-col gap-5 lg:sticky lg:top-24">
              <div className="rounded-[20px] bg-panel p-5">
                <SavedWords />
              </div>
              <MoreStories
                heading={
                  character
                    ? fmt(t.moreWith, { name: character.name })
                    : fmt(t.moreFrom, { name: story.show.name })
                }
                items={more}
                locale={locale}
              />
            </div>
          </aside>
        </div>
      </StoryWordsProvider>
    </main>
  );
}
