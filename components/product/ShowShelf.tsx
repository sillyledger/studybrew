import Link from "@/components/SiteLink";
import Section from "./Section";

export type ShowCard = {
  name: string;
  /** Short line in the show colour, e.g. "Daily life · B1–B2". */
  label: string;
  text: string;
  href: string;
  /** Avatar path under public/. */
  avatar: string;
  /** The show's colour (lib/stories-list.ts STORY_SHOWS). */
  color: string;
  /** Words around the show name in the closing line ("Listen to … →"). */
  listenPrefix?: string;
  listenSuffix?: string;
};

export type ShowShelfProps = { title: string; shows: ShowCard[] };

/** One card per show, each with its own avatar and colour. */
export default function ShowShelf({ title, shows }: ShowShelfProps) {
  return (
    <Section title={title}>
      <ul className="grid gap-4 md:grid-cols-3">
        {shows.map((s) => (
          <li key={s.name}>
            <Link
              href={s.href}
              className="group flex h-full flex-col rounded-[18px] border border-line bg-panel-2 p-[22px] transition-colors hover:border-line-strong"
              style={{ borderTopColor: s.color, borderTopWidth: 3 }}
            >
              <img src={s.avatar} alt="" width={64} height={64} className="h-16 w-16 rounded-full" />
              <h3 className="mt-4 text-[1.2rem]">{s.name}</h3>
              <div className="mt-1 text-[0.8rem] font-semibold" style={{ color: s.color }}>
                {s.label}
              </div>
              <p className="mt-2 text-[0.9rem] leading-[1.6] text-text-muted">{s.text}</p>
              <span className="mt-auto pt-5 text-[0.86rem] font-semibold text-teal underline-offset-4 group-hover:underline">
                {s.listenPrefix ?? "Listen to "}
                {s.name}
                {s.listenSuffix ?? " →"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
