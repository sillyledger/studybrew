// Story cards and their small pieces, shared by /stories and the character pages.
import Link from "@/components/SiteLink";
import { STORY_SHOWS, type LevelKey, type StoryListItem } from "@/lib/stories-list";
import { fmt, getDict } from "@/lib/i18n";
import { localizeHref, type Locale } from "@/lib/i18n/config";

export const levelLabel = (l: LevelKey) => (l === "a1-a2" ? "A1–A2" : "B1–B2");

/** Cover label ("Daily life") in `locale`; Story Valley covers keep the character name. */
export function categoryLabel(locale: Locale, slug: string | null, fallback: string): string {
  if (locale === "en" || !slug) return fallback;
  const cats = getDict(locale).storiesHub.categories as Record<string, string>;
  return cats[slug] ?? fallback;
}

/** Story Valley gets a plain <a> (full page load) so analytics never carries over. */
export function StoryLink({
  story,
  className,
  children,
  locale = "en",
}: {
  story: StoryListItem;
  className?: string;
  children: React.ReactNode;
  locale?: Locale;
}) {
  const href = localizeHref(locale, story.href);
  return story.isStoryValley ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** The One-off star, same path as the app. */
export function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
    </svg>
  );
}

/** One-off stories (no character) show a star: a ring in the show colour on covers, amber when small. */
export function OneOffAvatar({ size, color, className = "" }: { size: number; color?: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full ${className}`}
      style={
        color
          ? {
              width: size,
              height: size,
              color,
              background: `color-mix(in srgb, ${color} 22%, var(--color-panel))`,
              boxShadow: `inset 0 0 0 3px ${color}`,
            }
          : { width: size, height: size, color: "#F2B65A", background: "rgba(242, 182, 90, 0.16)" }
      }
    >
      <StarIcon className="h-[55%] w-[55%]" />
    </span>
  );
}

export function Avatar({
  story,
  size,
  className = "",
  color,
}: {
  story: StoryListItem;
  size: number;
  className?: string;
  /** Tints the One-off star (the show colour on covers). */
  color?: string;
}) {
  const c = story.character;
  if (c?.avatar) {
    return (
      <img
        src={c.avatar}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={`shrink-0 rounded-full ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }
  if (!c) return <OneOffAvatar size={size} color={color} className={className} />;
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-bold text-ink ${className}`}
      style={{ width: size, height: size, background: story.color, fontSize: size * 0.42 }}
    >
      {c.name.charAt(0).toUpperCase()}
    </span>
  );
}

export function Cover({
  story,
  height,
  avatar,
  locale = "en",
}: {
  story: StoryListItem;
  height: string;
  avatar: number;
  locale?: Locale;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${height}`}
      style={{
        background: `radial-gradient(120% 90% at 50% 20%, ${story.color}55, ${story.color}14 60%, transparent), var(--color-panel-2)`,
      }}
    >
      <Avatar story={story} size={avatar} color={STORY_SHOWS[story.show].color} className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]" />
      <span className="absolute bottom-3 left-3 rounded-[7px] bg-cream px-2 py-0.5 text-[0.7rem] font-semibold text-cream-ink">
        {categoryLabel(locale, story.categorySlug, story.category)}
      </span>
    </div>
  );
}

// A1–A2 (Story Valley) in its green, B1–B2 in teal.
export function LevelPill({ level }: { level: LevelKey }) {
  const tone =
    level === "a1-a2"
      ? "border-[#8FCB6E]/35 bg-[#8FCB6E]/10 text-[#8FCB6E]"
      : "border-teal/30 bg-teal/10 text-teal";
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[0.7rem] font-medium ${tone}`}>
      {levelLabel(level)}
    </span>
  );
}

/** Story card used on /stories, the character pages and Story Valley.
    "browse": character row, show name, title.
    "character": title and teaser (no character row or show name).
    "full": character row, show name, title and teaser. */
export function StoryCard({
  story,
  variant = "browse",
  locale = "en",
}: {
  story: StoryListItem;
  variant?: "browse" | "character" | "full";
  locale?: Locale;
}) {
  const t = getDict(locale).storyPage;
  const show = STORY_SHOWS[story.show];
  return (
    <li>
      <StoryLink
        story={story}
        locale={locale}
        className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-panel-2 transition-colors hover:border-line-strong hover:bg-panel"
      >
        <Cover story={story} height="h-[132px]" avatar={84} locale={locale} />
        <div className="flex flex-1 flex-col p-4">
          {variant !== "character" && (
            <>
              <div className="mb-2 flex min-w-0 items-center gap-2 text-[0.8rem] text-text-muted">
                <Avatar story={story} size={20} />
                <span className="truncate">{story.character?.name ?? t.oneOff}</span>
              </div>
              <div className="mb-1 text-[0.74rem] font-semibold" style={{ color: show.color }}>
                {show.name}
              </div>
            </>
          )}
          <h3 className="text-[1.02rem] font-bold leading-snug">{story.title}</h3>
          {variant !== "browse" && (
            <p className="mt-1.5 line-clamp-3 text-[0.84rem] leading-[1.55] text-text-muted">
              {story.teaser}
            </p>
          )}
          <div className="mt-auto flex items-center gap-2.5 pt-4 text-[0.76rem] text-text-muted-2">
            <LevelPill level={story.level} />
            {locale === "en" ? <span>{story.minutes} min</span> : <span>{fmt(t.min, { n: story.minutes })}</span>}
            {story.listen && <span className="ml-auto text-text-muted">{t.listenLabel}</span>}
          </div>
        </div>
      </StoryLink>
    </li>
  );
}
