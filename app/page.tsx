import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import Cup from "@/components/Cup";
import NoteDemo from "@/components/home/NoteDemo";
import { CheckIcon, SearchIcon } from "@/components/Icons";
import { APP_WELCOME_URL, SIGNUPS_OPEN } from "@/lib/site";
import { pricingForCountry } from "@/lib/pricing";

// The Plus price depends on the visitor's country (same as /pricing), so
// render per request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Study Brew | Note-Taking App for English Learners",
  description:
    "A note-taking app for English learners: import any text, save the words you don't know, and review them daily. With graded stories and reads.",
};

/* ---------- Shared styles ---------- */

const BTN_LG =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border px-[26px] py-3.5 text-[0.92rem] font-semibold transition-[opacity,background-color]";
const BTN_PRIMARY = `${BTN_LG} border-teal bg-teal text-teal-ink hover:opacity-90`;
const BTN_GHOST = `${BTN_LG} border-line-strong text-text-primary hover:bg-panel-hover`;

const CARD = "flex flex-col rounded-[18px] border border-line bg-panel-2 p-[22px]";
const VIS =
  "mt-5 overflow-hidden rounded-[12px] border border-line bg-background p-3.5 text-[0.74rem]";
const VIS_LINK = `${VIS} block transition-colors hover:border-line-strong`;
const MORE =
  "mt-7 inline-block text-[0.84rem] font-semibold text-teal underline-offset-4 hover:underline";

/** Sign-up button: "Sign up free" once sign-ups open, otherwise the roadmap. */
function SignupButton({ className, closedLabel = "See the roadmap" }: {
  className: string;
  closedLabel?: string;
}) {
  return SIGNUPS_OPEN ? (
    <a href={APP_WELCOME_URL} className={className}>
      Sign up free
    </a>
  ) : (
    <Link href="/roadmap" className={className}>
      {closedLabel}
    </Link>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal">
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3.5 text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
      {children}
    </h2>
  );
}

/** Eyebrow + title on the left, lead on the right (stacked on small screens). */
function SectionHead({ eyebrow, title, lead }: {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
}) {
  return (
    <div className="mb-[46px] grid items-end gap-4 md:grid-cols-2 md:gap-12">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionTitle>{title}</SectionTitle>
      </div>
      <p className="max-w-[56ch] text-[1rem] leading-[1.65] text-text-muted">{lead}</p>
    </div>
  );
}

const BR = <br className="hidden lg:inline" />;

/* ---------- How it works ---------- */

function Step({ num, title, body, children }: {
  num: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <li className={CARD}>
      <span className="text-[0.7rem] font-bold text-text-muted-2">{num}</span>
      <h3 className="mt-2 text-[1.05rem]">{title}</h3>
      <p className="mt-1.5 text-[0.8rem] leading-[1.55] text-text-muted">{body}</p>
      {children}
    </li>
  );
}

function Steps() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Step num="01" title="Bring it in" body="A web page, a PDF, a Word file or your own text becomes a clean note.">
        <Link
          href="/help/notes-notebooks/import-into-a-note"
          aria-label="How importing works"
          className={`${VIS_LINK} h-[172px]`}
        >
          <div aria-hidden="true">
            <div className="mb-3 flex gap-[5px] text-[0.62rem]">
              <span className="rounded-[7px] border border-teal bg-teal px-2 py-1 font-semibold text-teal-ink">Link</span>
              <span className="rounded-[7px] border border-line-strong px-2 py-1">File</span>
              <span className="rounded-[7px] border border-line-strong px-2 py-1">Text</span>
            </div>
            <div className="truncate rounded-lg border border-line-strong px-2.5 py-2 text-[0.66rem] text-text-muted">
              news-site.com/why-we-sleep
            </div>
            <div className="mt-2.5 flex justify-end">
              <span className="rounded-[7px] bg-teal px-2.5 py-[5px] text-[0.62rem] font-semibold text-teal-ink">
                Import →
              </span>
            </div>
          </div>
        </Link>
      </Step>

      <Step num="02" title="Tap a word" body="Its meaning opens right away. One more tap saves it.">
        <Link
          href="/help/words-review/tap-a-word-save-it"
          aria-label="How saving a word works"
          className={`${VIS_LINK} h-[172px]`}
        >
          <div aria-hidden="true">
            One <span className="border-b-2 border-teal">theory</span> says the brain…
            <div className="mt-2.5 w-[84%] rounded-[10px] border border-line-strong bg-panel px-3 py-2.5">
              <b className="text-[0.82rem]">theory</b>
              <span className="ml-[5px] text-[0.64rem] text-blue">noun</span>
              <p className="mb-2 mt-1 text-[0.66rem] text-text-muted">an idea that explains something</p>
              <span className="inline-block rounded-md bg-teal px-[9px] py-1 text-[0.6rem] font-semibold text-teal-ink">
                Save word
              </span>
            </div>
          </div>
        </Link>
      </Step>

      <Step num="03" title="It goes in your cup" body="Saved words from every note and story wait in one place.">
        <div className={`${VIS} flex h-[172px] items-center gap-3.5`}>
          <Cup id="home-step-cup" fraction={0.55} ariaLabel="A cup with 12 saved words" className="w-[76px] shrink-0" />
          <div>
            <div className="text-[1.6rem] font-bold leading-tight">12</div>
            <div className="text-[0.7rem] text-text-muted">words in your cup</div>
            <div className="text-[0.7rem] font-bold text-teal">Espresso</div>
          </div>
        </div>
      </Step>

      <Step num="04" title="Take a sip" body="A short review each day. Words come back tomorrow, then later.">
        <Link
          href="/help/words-review/how-reviewing-works"
          aria-label="How reviewing works"
          className={`${VIS_LINK} h-[172px]`}
        >
          <div aria-hidden="true">
            <div className="mt-1 -rotate-[1.5deg] rounded-md bg-cream px-3.5 py-3 text-cream-ink">
              <div className="truncate text-[0.54rem] font-semibold uppercase tracking-[0.1em] text-cream-muted">
                Saved from Why we sleep
              </div>
              <div className="mt-0.5 text-[1.2rem] font-bold">theory</div>
              <div className="mt-0.5 text-[0.66rem]">an idea that explains something</div>
            </div>
            <div className="mt-3 flex gap-1.5 text-center text-[0.62rem] font-semibold">
              <span className="flex-1 rounded-[7px] border-[1.5px] border-coral py-[5px]">Again</span>
              <span className="flex-1 rounded-[7px] border-[1.5px] border-teal bg-teal py-[5px] text-teal-ink">Good</span>
              <span className="flex-1 rounded-[7px] border-[1.5px] border-blue py-[5px]">Easy</span>
            </div>
          </div>
        </Link>
      </Step>
    </ol>
  );
}

/* ---------- Toolkit ---------- */

function Tile({ title, body, wide, last, children }: {
  title: string;
  body: React.ReactNode;
  wide?: boolean;
  /** Odd one out in the two-column layout: spans both columns there. */
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={`${CARD} ${wide ? "lg:col-span-3" : "lg:col-span-2"} ${last ? "md:col-span-2" : ""}`}>
      <h3 className="text-[0.98rem]">{title}</h3>
      <p className="mt-[5px] text-[0.78rem] leading-[1.5] text-text-muted">{body}</p>
      {children}
    </li>
  );
}

const ROW = "flex items-center gap-2.5 border-t border-line py-[7px] text-[0.74rem] first:border-t-0";
const KBD = "inline-block rounded-[5px] border border-line-strong px-1.5 py-px text-[0.62rem] text-text-muted";
const CHIP = "flex items-center gap-1.5 rounded-full border border-line px-[11px] py-[5px] text-[0.7rem]";

const CAST = [
  { slug: "anna", name: "Anna" },
  { slug: "daniel", name: "Daniel" },
  { slug: "lisa", name: "Lisa" },
  { slug: "chloe", name: "Chloe" },
  { slug: "marco", name: "Marco" },
  { slug: "luna", name: "Luna" },
];

const PRACTICE = [
  { href: "/flashcards", label: "Flashcards", sub: "Free decks to warm up", color: "text-yellow" },
  { href: "/practice/tongue-twisters", label: "Tongue twisters", sub: "30 classic drills", color: "text-teal" },
  { href: "/practice/minimal-pairs", label: "Minimal pairs", sub: "Hear the difference", color: "text-blue" },
];

function Toolkit() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      <Tile title="Notebooks and folders" body="One for each class, topic or goal.">
        <div className={`${VIS} min-h-[120px]`}>
          {(
            [
              ["bg-blue", "Science class", "12 notes"],
              ["bg-coral", "IELTS reading", "8 notes"],
              ["bg-yellow", "Work emails", "5 notes"],
            ] as const
          ).map(([dot, name, n]) => (
            <div key={name} className={ROW}>
              <span className={`h-[7px] w-[7px] shrink-0 rounded-[2px] ${dot}`} />
              {name}
              <span className="ml-auto text-[0.66rem] text-text-muted-2">{n}</span>
            </div>
          ))}
        </div>
      </Tile>

      <Tile title="Find anything" body={<>Search every note with <span className={KBD}>⌘K</span>.</>}>
        <div className={`${VIS} min-h-[120px]`}>
          <div className="mb-2 flex items-center gap-2 rounded-[9px] border border-line-strong px-2.5 py-2">
            <SearchIcon className="h-4 w-4 shrink-0" />
            slee
            <span className={`ml-auto ${KBD}`}>⌘K</span>
          </div>
          <div className={ROW}>
            Why we sleep<span className="ml-auto text-[0.66rem] text-text-muted-2">Science class</span>
          </div>
          <div className={ROW}>
            Sleep and memory<span className="ml-auto text-[0.66rem] text-text-muted-2">IELTS reading</span>
          </div>
        </div>
      </Tile>

      <Tile title="Every word, one list" body="See what is new, still learning or known.">
        <div className={`${VIS} min-h-[120px]`}>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["bg-blue", "New 14"],
                ["bg-coral", "Learning 31"],
                ["bg-teal", "Known 52"],
              ] as const
            ).map(([dot, label]) => (
              <span key={label} className={CHIP}>
                <i className={`h-[7px] w-[7px] rounded-full ${dot}`} />
                {label}
              </span>
            ))}
          </div>
        </div>
      </Tile>

      <Tile wide title="Free stories, read by a real person" body="Graded stories you can read, listen to, and save words from.">
        <Link href="/stories" aria-label="Browse the stories" className={`${VIS_LINK} min-h-[120px]`}>
          <div className="flex">
            {CAST.map((c, i) => (
              <img
                key={c.slug}
                src={`/characters/${c.slug}.svg`}
                alt={c.name}
                width={48}
                height={48}
                className={`h-10 w-10 rounded-[11px] border-2 border-panel-2 bg-panel sm:h-12 sm:w-12 sm:rounded-[12px] ${i ? "-ml-2 sm:-ml-2.5" : ""}`}
              />
            ))}
          </div>
          <div aria-hidden="true">
            <div className="mt-3.5 flex items-center gap-2.5 text-[0.68rem] text-text-muted-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal text-teal-ink">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </span>
              <span className="truncate">Anna misses her train</span>
              <span className="relative h-1 min-w-[40px] flex-1 rounded-full bg-line-strong">
                <span className="absolute inset-y-0 left-0 w-[40%] rounded-full bg-teal" />
              </span>
              2:14
            </div>
            <div className="mt-2.5 flex gap-1.5 text-[0.62rem] text-text-muted">
              <span className="rounded-md border border-teal px-[7px] py-0.5 text-teal">0.75×</span>
              <span className="rounded-md border border-line-strong px-[7px] py-0.5">1×</span>
              <span className="rounded-md border border-line-strong px-[7px] py-0.5">1.25×</span>
            </div>
          </div>
        </Link>
      </Tile>

      <Tile wide title="Export anytime" body="Your words are yours, on every plan.">
        <div className={`${VIS} flex min-h-[120px] flex-col gap-2.5 sm:flex-row`}>
          {(
            [
              ["CSV file", "Works with Anki and Quizlet"],
              ["Excel (.xlsx)", "Opens in Excel and Numbers"],
            ] as const
          ).map(([name, sub]) => (
            <div key={name} className="flex-1 rounded-[10px] border border-line-strong p-3 text-[0.7rem]">
              <b className="mb-[3px] block text-[0.82rem]">{name}</b>
              <span className="text-text-muted-2">{sub}</span>
            </div>
          ))}
        </div>
      </Tile>

      <Tile wide title="Free practice" body="No account needed.">
        <div className={`${VIS} min-h-[120px]`}>
          <div className="flex flex-wrap gap-2">
            {PRACTICE.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="min-w-[120px] flex-1 rounded-[10px] border border-line px-3 py-2.5 text-[0.74rem] transition-colors hover:border-line-strong hover:bg-panel-hover"
              >
                <b className={`mb-[3px] block text-[0.66rem] uppercase tracking-[0.1em] ${p.color}`}>
                  {p.label}
                </b>
                {p.sub}
              </Link>
            ))}
          </div>
        </div>
      </Tile>

      <Tile wide last title="Works in China" body="Tested with learners in mainland China. Sign up with any email.">
        <div className={`${VIS} min-h-[120px]`}>
          <div className="flex flex-wrap gap-2">
            {["QQ Mail", "163", "Gmail", "Outlook"].map((m) => (
              <span key={m} className={CHIP}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </Tile>
    </ul>
  );
}

/* ---------- Page ---------- */

const LEAVES_OUT = [
  {
    title: "No AI.",
    body: "Meanings come from real dictionaries. Stories are read by a person. Your notes are yours.",
  },
  {
    title: "No ads.",
    body: "Nothing to scroll past. We don't sell your data or use it to train AI.",
  },
  {
    title: "No locked stories.",
    body: "Every story is free, for everyone. You pay for the tools, not the stories.",
  },
];

const FREE_PLAN = [
  "Every story, read and practice game",
  "Save up to 100 words",
  "1 notebook and 1 deck",
  "3 imports a month",
];

const PLUS_PLAN = [
  "Unlimited saved words",
  "Unlimited notebooks and decks",
  "100 imports a month",
  "Course PDFs up to 300 pages",
];

function PlanList({ items }: { items: string[] }) {
  return (
    <ul className="mb-6 mt-[18px] flex flex-col gap-[9px] text-[0.84rem]">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <CheckIcon className="mt-[3px] h-4 w-4 shrink-0 text-teal" />
          {t}
        </li>
      ))}
    </ul>
  );
}

const SECTION = "pt-24 md:pt-[140px]";

export default async function Home() {
  const price = pricingForCountry((await headers()).get("x-vercel-ip-country"));

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        {/* Hero */}
        <section className="pt-14 text-center md:pt-[92px]">
          <h1 className="text-[clamp(2.6rem,5.6vw,4.3rem)] leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
            The notebook for{BR} English learners.
          </h1>
          <p className="mx-auto mt-[22px] max-w-[60ch] text-[1.08rem] leading-[1.6] text-text-muted">
            Tap a word you don&apos;t know.{" "}
            <span className="border-b-2 border-teal pb-px text-text-primary">
              Its meaning shows right under it.
            </span>
          </p>
          <div className="mt-[30px] flex justify-center">
            <SignupButton className={BTN_PRIMARY} />
          </div>
          {!SIGNUPS_OPEN && (
            <p className="mt-4 text-[0.84rem] text-text-muted-2">Opening soon.</p>
          )}

          <div className="relative mt-14 md:mt-[76px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] -top-10 h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(93,202,165,0.13),transparent_70%)]"
            />
            <NoteDemo />
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-label="How it works" className={`${SECTION} scroll-mt-24`}>
          <SectionHead
            eyebrow="How it works"
            title={<>From a page you read{BR} to a word you know.</>}
            lead="Every word you save follows the same path. You read, you tap, and Study Brew brings it back until it sticks."
          />
          <Steps />
        </section>

        {/* Toolkit */}
        <section aria-label="The rest of the notebook" className={SECTION}>
          <SectionHead
            eyebrow="The rest of the notebook"
            title={<>Quietly there{BR} when you need it.</>}
            lead="Small tools that stay out of the way. Most of them are on the Free plan."
          />
          <Toolkit />
          <Link href="/help" className={MORE}>
            See all help articles →
          </Link>
        </section>

        {/* What Study Brew leaves out */}
        <section aria-label="What Study Brew leaves out" className={SECTION}>
          <Eyebrow>What Study Brew leaves out</Eyebrow>
          <SectionTitle>Built for learning,{BR} not for screen time.</SectionTitle>
          <div className="mt-10 grid border-t border-line md:grid-cols-3">
            {LEAVES_OUT.map((x) => (
              <div key={x.title} className="pr-[30px] pt-[30px]">
                <h3 className="text-[1.15rem]">{x.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[0.86rem] leading-[1.6] text-text-muted">{x.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section aria-label="Pricing" className={SECTION}>
          <SectionHead
            eyebrow="Pricing"
            title="Free to start."
            lead="Plus is one payment a year, for when you bring your own material. It doesn't renew by itself."
          />
          <div className="grid max-w-[860px] gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-[20px] border border-line bg-panel-2 p-7">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em]">Free</div>
              <div className="mt-2.5 text-[1.9rem] font-bold tracking-[-0.03em]">
                {price.symbol}
                {price.free}{" "}
                <small className="text-[0.8rem] font-medium tracking-normal text-text-muted">forever</small>
              </div>
              <PlanList items={FREE_PLAN} />
              <SignupButton className={`${BTN_GHOST} mt-auto w-full`} closedLabel="Sign-ups open soon" />
            </div>
            <div className="flex flex-col rounded-[20px] border border-teal-dim bg-panel-2 p-7">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-teal">Plus</div>
              <div className="mt-2.5 text-[1.9rem] font-bold tracking-[-0.03em]">
                {price.symbol}
                {price.plusYearly}{" "}
                <small className="text-[0.8rem] font-medium tracking-normal text-text-muted">a year</small>
              </div>
              <PlanList items={PLUS_PLAN} />
              <Link href="/pricing" className={`${BTN_PRIMARY} mt-auto w-full`}>
                Get Plus
              </Link>
            </div>
          </div>
          <Link href="/pricing" className={MORE}>
            Compare plans →
          </Link>
        </section>

        {/* Final call to action */}
        <section className="pb-24 pt-28 text-center md:pb-[130px] md:pt-[150px]">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.4rem)] tracking-[-0.04em]">Start with one word.</h2>
          <p className="mx-auto mt-3.5 text-[1rem] text-text-muted">
            Free to start. No account needed to try.
          </p>
          <div className="mt-[30px] flex justify-center">
            <SignupButton className={BTN_PRIMARY} />
          </div>
        </section>
      </div>
    </main>
  );
}
