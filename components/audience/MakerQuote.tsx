import Image from "next/image";
import { H2, SECTION } from "@/components/product/styles";
import MakerAudio from "./MakerAudio";
import { ACCENT, type Accent } from "@/components/product/accent";

export type MakerQuoteProps = {
  quote: string;
  /** The line under the maker's name. */
  byline?: string;
  /** The maker reading the quote. Nothing is shown when it's empty. */
  audioSrc?: string;
  title: string;
  /** Each point: a bold lead-in and a muted rest. */
  points: { lead: string; rest: string }[];
  /** Colour of the point dots. Default teal. */
  accent?: Accent;
};

/** The cream quote card: quote, then the maker's photo, name and byline. */
export function MakerQuoteCard({
  quote,
  byline = "Maker of Study Brew",
  audioSrc,
}: Pick<MakerQuoteProps, "quote" | "byline" | "audioSrc">) {
  return (
      <figure className="rounded-[22px] bg-cream p-7 text-cream-ink sm:p-9">
        <blockquote className="text-[1.2rem] font-medium leading-[1.55] tracking-[-0.01em] sm:text-[1.3rem]">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <Image
            src="/pieter study brew.png"
            alt=""
            width={72}
            height={72}
            className="h-9 w-9 shrink-0 rounded-full object-cover"
          />
          <span className="flex flex-col text-[0.88rem] leading-[1.35]">
            <span className="font-semibold">Pieter Borremans</span>
            <span className="text-[0.8rem]">{byline}</span>
          </span>
        </figcaption>
        {audioSrc && <MakerAudio src={audioSrc} />}
      </figure>
  );
}

/** A cream quote card on the left, a heading and points on the right. */
export default function MakerQuote({ quote, byline, audioSrc, title, points, accent = "teal" }: MakerQuoteProps) {
  return (
    <section className={`${SECTION} grid items-center gap-10 md:grid-cols-2 md:gap-14`}>
      <MakerQuoteCard quote={quote} byline={byline} audioSrc={audioSrc} />
      <div>
        <h2 className={H2}>{title}</h2>
        <ul className="mt-7 flex flex-col gap-5">
          {points.map((p) => (
            <li key={p.lead} className="flex gap-3.5 text-[1rem] leading-[1.6]">
              <span className={`mt-[0.6em] h-2 w-2 shrink-0 rounded-full ${ACCENT[accent].bg}`} aria-hidden="true" />
              <span>
                <b className="font-semibold">{p.lead}</b> <span className="text-text-muted">{p.rest}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
