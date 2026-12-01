import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { cache } from 'react'
import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Nav from '@/components/Nav'
import AlsoOn, { xiaoyuzhouLink } from '@/components/story/AlsoOn'
import ListenBox from '@/components/story/ListenBox'
import StoryQuiz from '@/components/story/StoryQuiz'
import { SavedWords, StoryWordsProvider } from '@/components/story/StoryWords'
import { KeyWordsCard, MoreStories, StoryHeader, StoryText, type MoreItem } from '@/components/story/StoryParts'
import { getStoryList, STORY_SHOWS } from '@/lib/stories-list'
import { SIGNUP } from '@/lib/site'
import { shows } from '@/lib/shows'
import {
  appleEmbedUrl,
  categoryHref,
  findPublicStory,
  mainCharacter,
  spotifyEmbedUrl,
  STORY_VALLEY_SHOW,
  type PublicStory,
} from '@/lib/public-story'

// /stories/[slug] for Study Brew and Story Brew. The story comes from the
// app's public API (lib/public-story.ts); when the API doesn't have it, the
// page is a 404. Server-rendered except the listen
// box, tap-a-word and the quiz (components/story). Story Valley stories
// redirect to /stories/story-valley/[slug] (no analytics, no embeds there).

export const revalidate = 300

interface Props {
  params: Promise<{ slug: string }>
}

type SitePost = { title: string; seo_title: string | null; seo_description: string | null }

/** The site's own posts row (SEO title and description), if there is one. */
const getPost = cache(async (slug: string): Promise<SitePost | null> => {
  const { data } = await createClient()
    .from('posts')
    .select('title, seo_title, seo_description')
    .eq('slug', slug)
    .eq('target_site', 'studybrew.co')
    .eq('status', 'published')
    .maybeSingle<SitePost>()
  return data ?? null
})

/** The app's story, shared by the metadata and the page so they agree: by
    slug, or if the app uses a different slug, by the site post's title. */
const getStory = cache((slug: string) =>
  findPublicStory(slug, async () => (await getPost(slug))?.title ?? null)
)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const [story, post] = await Promise.all([getStory(slug), getPost(slug)])
  if (!story) return { title: 'Story Not Found | Study Brew' }

  return {
    title: post?.seo_title || `${story.title} | Study Brew`,
    description:
      post?.seo_description ||
      story.teaser ||
      'A short, calm audio story for B1–B2 English learners.',
  }
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params
  const story = await getStory(slug)
  if (!story) notFound()
  if (story.show.slug === STORY_VALLEY_SHOW) redirect(`/stories/story-valley/${story.slug}`)

  // Spotify, Apple and the "Also on" sites can't be reached from mainland
  // China: only Play here and 小宇宙 there.
  const inChina = (await headers()).get('x-vercel-ip-country') === 'CN'
  const show = shows.find((s) => s.id === (story.show.slug === 'story-brew' ? 'story' : 'study'))
  const character = mainCharacter(story)
  const more = await moreStories(story, slug, character?.slug ?? null)

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <StoryWordsProvider>
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-20 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <article className="min-w-0 lg:max-w-[700px]">
            <StoryHeader
              back={{ href: categoryHref(story.category), label: story.category || 'Stories' }}
              title={story.title}
              character={character}
              level={story.level}
              showName={story.show.name}
              category={story.category}
              minutes={story.minutes}
            />

            <ListenBox
              title={story.title}
              audioUrl={story.audio_url}
              spotifyEmbed={inChina ? null : spotifyEmbedUrl(story.spotify_url)}
              appleEmbed={inChina ? null : appleEmbedUrl(story.apple_url)}
              links={xiaoyuzhouLink(story.xiaoyuzhou_url, show)}
            />

            <KeyWordsCard keyWords={story.key_words} />

            <StoryText story={story} />

            {story.quiz && Array.isArray(story.quiz.options) && story.quiz.options.length > 1 && (
              <StoryQuiz
                question={story.quiz.question}
                options={story.quiz.options}
                correctIndex={story.quiz.correct_index}
              />
            )}

            {!inChina && <AlsoOn show={show} />}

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
                <h2 className="text-[1.35rem] font-bold leading-[1.2] tracking-[-0.02em]">Keep the words from this story</h2>
                <p className="mt-1.5 text-[0.92rem] leading-[1.5] text-text-muted">
                  Save words as you read, see them again in a short daily review, and take notes on anything you read
                  in English. Free to start.
                </p>
              </div>
              <a
                href={SIGNUP.href}
                className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[12px] bg-teal px-5 text-[0.9rem] font-semibold text-teal-ink hover:opacity-90"
              >
                {SIGNUP.label}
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
                heading={character ? `More with ${character.name}` : `More from ${story.show.name}`}
                items={more}
              />
            </div>
          </aside>
        </div>
      </StoryWordsProvider>
    </main>
  )
}

/** Three more stories: with the same character, or from the same show for One-off stories. */
async function moreStories(story: PublicStory, pageSlug: string, characterSlug: string | null): Promise<MoreItem[]> {
  const list = await getStoryList()
  return list
    .filter((s) => !s.isStoryValley && s.slug !== story.slug && s.slug !== pageSlug)
    .filter((s) => (characterSlug ? s.characterKeys.includes(characterSlug) : s.show === story.show.slug))
    .slice(0, 3)
    .map((s) => ({
      key: s.id,
      href: s.href,
      title: s.title,
      showName: STORY_SHOWS[s.show].name,
      showColor: STORY_SHOWS[s.show].color,
      level: STORY_SHOWS[s.show].level,
      minutes: s.minutes,
      avatarName: s.character?.name ?? s.title,
      avatarSrc: s.character?.avatar ?? null,
    }))
}

