import Link from "@/components/SiteLink";
import Nav from "@/components/Nav";
import CastAvatars from "@/components/CastAvatars";
import CharacterCard from "@/components/CharacterCard";
import StoryValleyCastCard from "@/components/StoryValleyCastCard";
import StoriesBrowser, { type ShowCard } from "@/components/StoriesBrowser";
import StoriesTopicsSwitch from "@/components/StoriesTopicsSwitch";
import { characters, comingSoonPillIn } from "@/lib/characters";
import { shows, showLinks } from "@/lib/shows";
import { storyValleyCast } from "@/lib/story-valley";
import { STORY_SHOWS, getStoryList } from "@/lib/stories-list";
import { getDict, localizeHref } from "@/lib/i18n";
import { isChineseLocale, type Locale } from "@/lib/i18n/config";

const linksFor = (id: "study" | "story", locale: Locale) => {
  const show = shows.find((s) => s.id === id);
  return show ? showLinks(show, locale) : [];
};

/** Shared by app/(en)/stories/page.tsx and app/(zh)/zh/stories/page.tsx. */
export default async function StoriesHubPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).storiesHub;
  const roles = getDict(locale).charactersPage.roles as Record<string, string>;
  const comingSoon = getDict(locale).charactersPage.comingSoon;
  const stories = await getStoryList();
  const now = Date.now();

  const showCards: ShowCard[] = [
    {
      key: "study-brew",
      name: STORY_SHOWS["study-brew"].name,
      color: STORY_SHOWS["study-brew"].color,
      level: "B1–B2",
      description: t.showCards.studyBrew,
      cast: [
        { slug: "anna", name: "Anna" },
        { slug: "daniel", name: "Daniel" },
        { slug: "lisa", name: "Lisa" },
        { slug: "chloe", name: "Chloe" },
      ],
      links: linksFor("study", locale),
    },
    {
      key: "story-brew",
      name: STORY_SHOWS["story-brew"].name,
      color: STORY_SHOWS["story-brew"].color,
      level: "B1–B2",
      description: t.showCards.storyBrew,
      cast: [
        { slug: "luna", name: "Luna" },
        { slug: "princess-maja", name: "Princess Maja" },
        { slug: "caspian", name: "Caspian" },
      ],
      links: linksFor("story", locale),
    },
    {
      key: "story-valley",
      name: STORY_SHOWS["story-valley"].name,
      color: STORY_SHOWS["story-valley"].color,
      level: "A1–A2",
      description: t.showCards.storyValley,
      cast: storyValleyCast.map(({ slug, name }) => ({ slug, name })),
      note: t.showCards.storyValleyNote,
    },
    {
      key: "simply-why",
      name: "Simply Why",
      color: "#F2C46B",
      level: "A1–A2",
      description: t.showCards.simplyWhy,
      cast: [],
      comingSoon: t.showCards.simplyWhySoon,
    },
  ];

  const strip = t.strip;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* Header */}
        <section className="grid items-center gap-10 pb-14 pt-14 md:grid-cols-[1.4fr_1fr] md:pb-20 md:pt-[92px]">
          <div>
            <h1 className={`text-[clamp(2.8rem,7.5vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.035em] ${locale === "nl" || locale === "de" || locale === "fr" || locale === "ko" || locale === "ja" || locale === "es" || locale === "pt-BR" ? "max-[359px]:text-[2.4rem]" : ""}`}>
              {t.titleLine1}
              <br />
              <span className="text-teal">{t.titleLine2}</span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">{t.intro}</p>
            <StoriesTopicsSwitch locale={locale} active="stories" className="mt-7" />
          </div>
          <CastAvatars />
        </section>

        {/* Shows, filters, featured story and grid */}
        <StoriesBrowser stories={stories} showCards={showCards} now={now} locale={locale} />

        {/* Not just a podcast */}
        <section className="pt-16 md:pt-24">
          <div className="grid overflow-hidden rounded-[22px] border border-line lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
            <div className="bg-gradient-to-br from-teal/[0.14] to-blue/[0.12] p-6 md:p-7">
              <h2 className="text-[1.5rem] font-bold leading-tight">{t.notJustTitle}</h2>
              <p className="mt-2 text-[0.93rem] leading-[1.6] text-text-muted">{t.notJustBody}</p>
            </div>
            {strip.map((part, i) => (
              <div
                key={part.title}
                className="border-t border-line p-6 md:p-7 lg:border-l lg:border-t-0"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal/15 text-[0.8rem] font-bold text-teal">
                    {i + 1}
                  </span>
                  <h3 className="text-[1.05rem] font-bold">{part.title}</h3>
                </div>
                <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-text-muted">{part.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Meet the characters */}
        <section className="pb-20 pt-16 md:pb-24 md:pt-24">
          <div className="flex items-end justify-between gap-6 max-[359px]:flex-wrap max-[359px]:gap-y-2">
            <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-tight">{t.meetTitle}</h2>
            <Link
              href={localizeHref(locale, "/stories/characters")}
              className="shrink-0 whitespace-nowrap border-b border-teal-dim pb-0.5 text-[0.84rem] font-medium text-teal transition-colors hover:border-teal"
            >
              {t.allCharacters}
            </Link>
          </div>
          <div className="-mx-6 mt-6 overflow-x-auto px-6 md:-mx-14 md:px-14 [scrollbar-width:thin]">
            <ul className="flex gap-6 pb-6 pt-5">
              {characters.map((char, i) => (
                <li key={char.slug} className="w-[150px] shrink-0">
                  <CharacterCard
                    char={char}
                    index={i}
                    href={localizeHref(locale, `/stories/characters/${char.slug}`)}
                    role={locale !== "en" ? roles[char.slug] ?? char.role : undefined}
                    comingSoon={
                      char.comingSoon
                        ? isChineseLocale(locale)
                          ? comingSoon
                          : locale === "nl" || locale === "de" || locale === "fr" || locale === "ko" || locale === "ja" || locale === "es" || locale === "pt-BR"
                            ? comingSoonPillIn(char, getDict(locale).characterPage)
                            : undefined
                        : undefined
                    }
                  />
                </li>
              ))}
              {/* Story Valley cast: plain links into Story Valley, never detail pages. */}
              {storyValleyCast.map((member, i) => (
                <li key={member.slug} className="w-[150px] shrink-0">
                  <StoryValleyCastCard
                    member={member}
                    index={characters.length + i}
                    href={localizeHref(locale, "/stories/story-valley")}
                    role={locale !== "en" ? roles[member.slug] ?? member.role : undefined}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

