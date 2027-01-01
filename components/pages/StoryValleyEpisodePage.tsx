import { headers } from "next/headers";
import Nav from "@/components/Nav";
import { ShieldIcon } from "@/components/Icons";
import AlsoOn, { xiaoyuzhouLink } from "@/components/story/AlsoOn";
import ListenBox from "@/components/story/ListenBox";
import StoryQuiz from "@/components/story/StoryQuiz";
import { KeyWordsCard, MoreStories, StoryHeader, StoryText, type MoreItem } from "@/components/story/StoryParts";
import { shows } from "@/lib/shows";
import { getStoryList } from "@/lib/stories-list";
import { storyValleyCast } from "@/lib/story-valley";
import { ONE_OFF_SLUG, STORY_VALLEY_SHOW, type PublicStory } from "@/lib/public-story";
import { fmt, getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const GREEN = "#8FCB6E";
const KIDS = shows.find((s) => s.id === "kids");

function valleyCharacter(story: PublicStory) {
  const c = story.characters[0];
  if (!c || c.slug === ONE_OFF_SLUG) return null;
  const known = storyValleyCast.find((m) => m.slug === c.slug);
  return { slug: c.slug, name: c.name, avatar: known ? `/characters/${known.slug}.svg` : null };
}

function listenLinks(story: PublicStory, inChina: boolean, locale: Locale): { label: string; href: string }[] {
  const links = inChina
    ? []
    : [
        { label: "Spotify", href: story.spotify_url || KIDS?.spotifyUrl },
        { label: "Apple", href: story.apple_url || KIDS?.appleUrl },
      ].filter((l): l is { label: string; href: string } => Boolean(l.href));
  return [...links, ...xiaoyuzhouLink(story.xiaoyuzhou_url, KIDS, locale)];
}

async function moreEpisodes(story: PublicStory, characterSlug: string | null): Promise<{ items: MoreItem[]; sameCharacter: boolean }> {
  const list = (await getStoryList()).filter((s) => s.isStoryValley && s.slug !== story.slug);
  const same = characterSlug ? list.filter((s) => s.characterKeys.includes(characterSlug)) : [];
  const items = (same.length ? same : list).slice(0, 3).map((s) => ({
    key: s.id,
    href: `/stories/story-valley/${s.slug}`,
    title: s.title,
    showName: "Story Valley for Kids",
    showColor: GREEN,
    level: "A1–A2",
    minutes: s.minutes,
    avatarName: s.character?.name ?? s.title,
    avatarSrc: s.character?.avatar ?? null,
    oneOff: !s.character,
  }));
  return { items, sameCharacter: same.length > 0 };
}

export default async function StoryValleyEpisodePage({ locale, story }: { locale: Locale; story: PublicStory }) {
  const t = getDict(locale).storyValleyPage;
  const inChina = (await headers()).get("x-vercel-ip-country") === "CN";
  const character = valleyCharacter(story);
  const { items: more, sameCharacter } = await moreEpisodes(story, character?.slug ?? null);

  return (
    <main className="flex flex-1 flex-col" style={{ "--accent": GREEN } as React.CSSProperties}>
      <Nav />

      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-20 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
        <article className="min-w-0 lg:max-w-[700px]">
          <StoryHeader
            back={{ href: localizeHref(locale, "/stories/story-valley"), label: t.back }}
            title={story.title}
            character={character ? { name: character.name, avatar: character.avatar, href: null } : null}
            level="A1–A2"
            showName="Story Valley for Kids"
            category={null}
            minutes={story.minutes}
            locale={locale}
          />

          <ListenBox
            title={story.title}
            audioUrl={story.audio_url}
            spotifyEmbed={null}
            appleEmbed={null}
            links={listenLinks(story, inChina, locale)}
            locale={locale}
          />

          <KeyWordsCard keyWords={story.key_words} locale={locale} />
          <StoryText story={story} canSave={false} locale={locale} />

          {story.quiz && Array.isArray(story.quiz.options) && story.quiz.options.length > 1 && (
            <StoryQuiz
              question={story.quiz.question}
              options={story.quiz.options}
              correctIndex={story.quiz.correct_index}
              locale={locale}
            />
          )}

          {!inChina && <AlsoOn show={KIDS} locale={locale} />}

          <section className="mt-6 flex flex-col gap-4 rounded-[20px] bg-cream p-6 text-cream-ink sm:flex-row sm:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-cream-ink/[0.08] text-[#3e6b33]">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[0.95rem] leading-[1.65]">
                {locale === "en" ? (
                  <>
                    <b className="font-bold">For grown-ups.</b> This page uses no analytics, no tracking cookies and no ads, and
                    children never need an account. Learning English yourself?{" "}
                    <a href="/" className="font-semibold underline underline-offset-4">
                      Study Brew
                    </a>{" "}
                    helps you keep the words.
                  </>
                ) : (
                  <>
                    <b className="font-bold">{t.grownTitle}</b> {t.grownBody}{" "}
                    <a href={localizeHref(locale, "/")} className="font-semibold underline underline-offset-4">
                      {t.grownLink}
                    </a>{" "}
                    {t.grownAfter}
                  </>
                )}
              </p>
              <p className="mt-2 text-[0.88rem] text-cream-muted">
                {t.coffee}{" "}
                <a
                  href="https://ko-fi.com/studybrew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-cream-ink underline underline-offset-4"
                >
                  {t.coffeeLink}
                </a>
              </p>
            </div>
          </section>
        </article>

        {more.length > 0 && (
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-24">
              <MoreStories
                heading={sameCharacter && character ? fmt(t.moreWith, { name: character.name }) : t.more}
                items={more}
                locale={locale}
              />
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
