const CAST = [
  { slug: "anna", name: "Anna" },
  { slug: "luna", name: "Luna" },
  { slug: "sara", name: "Sara" },
  { slug: "lisa", name: "Lisa" },
  { slug: "caspian", name: "Caspian" },
  { slug: "tom", name: "Tom" },
];

/** Overlapping row of story-character avatars, used in page heroes.
    `cast` replaces the default six; `compact` makes them smaller so nine fit on a phone. */
export default function CastAvatars({
  cast = CAST,
  compact = false,
}: {
  cast?: { slug: string; name: string }[];
  compact?: boolean;
}) {
  const size = compact
    ? "h-[40px] w-[40px] sm:h-[56px] sm:w-[56px] md:h-[40px] md:w-[40px] lg:h-[56px] lg:w-[56px] ring-[3px]"
    : "h-[58px] w-[58px] sm:h-[76px] sm:w-[76px] md:h-[48px] md:w-[48px] lg:h-[76px] lg:w-[76px] ring-4";
  const overlap = compact ? "-ml-2.5 sm:-ml-3.5 md:-ml-2.5 lg:-ml-3.5" : "-ml-3 sm:-ml-4 md:-ml-2.5 lg:-ml-4";
  return (
    <div className="flex justify-start md:justify-end">
      <div className="flex">
        {cast.map((c, i) => (
          <img
            key={c.slug}
            src={`/characters/${c.slug}.svg`}
            alt={c.name}
            title={c.name}
            width={76}
            height={76}
            className={`${size} rounded-full bg-panel-2 ring-background ${i ? overlap : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
