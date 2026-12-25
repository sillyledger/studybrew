import Nav from "@/components/Nav";
import CharacterCard from "@/components/CharacterCard";
import StoryValleyCastCard from "@/components/StoryValleyCastCard";
import { characters, comingSoonPillIn } from "@/lib/characters";
import { shows, type Show } from "@/lib/shows";
import { storyValleyCast } from "@/lib/story-valley";
import { STORY_SHOWS } from "@/lib/stories-list";
import { fmt, getDict, localizeHref } from "@/lib/i18n";
import { isChineseLocale, type Locale } from "@/lib/i18n/config";

const GRID_CLASS =
  "grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:gap-x-7";

const SHOW_COLOR: Partial<Record<Show["id"], string>> = {
  study: STORY_SHOWS["study-brew"].color,
  story: STORY_SHOWS["story-brew"].color,
  kids: STORY_SHOWS["story-valley"].color,
};

const LEVEL_PILL: Partial<Record<Show["id"], { label: string; className: string }>> = {
  study: { label: "B1–B2", className: "border-teal/40 text-teal" },
  story: { label: "B1–B2", className: "border-teal/40 text-teal" },
  kids: { label: "A1–A2", className: "border-[#8FCB6E]/50 text-[#8FCB6E]" },
};

const HEADER_CAST = [
  { slug: "anna", name: "Anna" },
  { slug: "luna", name: "Luna" },
  { slug: "sara", name: "Sara" },
  { slug: "lisa", name: "Lisa" },
  { slug: "caspian", name: "Caspian" },
  { slug: "tom", name: "Tom" },
];

function storyValleyHref(name: string, locale: Locale) {
  return localizeHref(locale, `/stories/story-valley?character=${encodeURIComponent(name)}#episodes`);
}

/** Shared by app/(en)/stories/characters and app/(zh)/zh/stories/characters. */
export default function CharactersPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).charactersPage;
  const roles = t.roles as Record<string, string>;
  const kidsShow = shows.find((s) => s.id === "kids");
  const countLabel = (n: number) =>
    `${n}${locale === "ko" || locale === "ja" ? "" : " "}${n === 1 ? t.countOne : t.countOther}`; // Korean "9명" and Japanese "9人": no space

  function ShowHeading({ show, count }: { show: Show; count: number }) {
    const pill = LEVEL_PILL[show.id];
    const tagline = isChineseLocale(locale) || locale === "de" || locale === "fr" || locale === "ko" || locale === "ja" || locale === "es" || locale === "pt-BR" ? t.showTaglines[show.id] ?? show.tagline : show.tagline;
    return (
      <div className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-line pb-3.5">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: SHOW_COLOR[show.id] }}
        />
        <h2 className="text-[1.25rem] font-bold leading-none">{show.name}</h2>
        {pill && (
          <span
            className={`rounded-full border px-2 py-0.5 text-[0.7rem] font-medium leading-none ${pill.className}`}
          >
            {pill.label}
          </span>
        )}
        <span className="text-[0.86rem] text-text-muted">{tagline}</span>
        <span className="ml-auto text-[0.72rem] font-medium text-text-muted">
          {locale === "en" ? (
            <>
              {count} {count === 1 ? t.countOne : t.countOther}
            </>
          ) : (
            countLabel(count)
          )}
        </span>
      </div>
    );
  }

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      {/* Page head */}
      <div className="mx-auto w-full max-w-[1180px] px-6 pb-4 pt-10 md:px-14 md:pt-16">
        <a
          href={localizeHref(locale, "/stories")}
          className="text-[0.8rem] font-medium text-text-muted transition-colors hover:text-text-primary"
        >
          {t.back}
        </a>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.6rem,5.4vw,4.3rem)] font-bold leading-[0.95] tracking-[-0.035em]">
              {t.title1}
              <br />
              <span className="text-teal">{t.title2}</span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">
              {t.lead}
            </p>
          </div>
          <div className="hidden justify-end md:flex">
            <div className="flex">
              {HEADER_CAST.map((c, i) => (
                <img
                  key={c.slug}
                  src={`/characters/${c.slug}.svg`}
                  alt={c.name}
                  title={c.name}
                  width={76}
                  height={76}
                  className={`h-[48px] w-[48px] rounded-full bg-panel-2 ring-4 ring-background lg:h-[76px] lg:w-[76px] ${
                    i ? "-ml-2.5 lg:-ml-4" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto w-full max-w-[1180px] px-6 pb-24 pt-10 md:px-14">
        <div className="flex flex-col gap-[4.5rem]">
          {shows.map((show) => {
            const cast = characters.filter((c) => c.show === show.id);
            if (cast.length === 0) return null;
            return (
              <div key={show.id}>
                <ShowHeading show={show} count={cast.length} />
                <div className={GRID_CLASS}>
                  {cast.map((char, i) => (
                    <CharacterCard
                      key={char.slug}
                      char={char}
                      index={i}
                      href={localizeHref(locale, `/stories/characters/${char.slug}`)}
                      role={locale !== "en" ? roles[char.slug] ?? char.role : undefined}
                      comingSoon={
                        char.comingSoon
                          ? isChineseLocale(locale)
                            ? t.comingSoon
                            : locale === "nl" || locale === "de" || locale === "fr" || locale === "ko" || locale === "ja" || locale === "es" || locale === "pt-BR"
                              ? comingSoonPillIn(char, getDict(locale).characterPage)
                              : undefined
                          : undefined
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {kidsShow && storyValleyCast.length > 0 && (
            <div>
              <ShowHeading show={kidsShow} count={storyValleyCast.length} />
              <div className={GRID_CLASS}>
                {storyValleyCast.map((member, i) => (
                  <StoryValleyCastCard
                    key={member.slug}
                    member={member}
                    index={i}
                    href={storyValleyHref(member.name, locale)}
                    role={locale !== "en" ? roles[member.slug] ?? member.role : undefined}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
