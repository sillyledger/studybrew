import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import CastAvatars from "@/components/CastAvatars";
import { MakerQuoteCard } from "@/components/audience/MakerQuote";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY, CARD, H2, SECTION } from "@/components/product/styles";

export const metadata: Metadata = {
  title: "About Us | Study Brew",
  description:
    "Pieter Borremans is the creator of Study Brew, a language-learning app for English learners at B1-B2 level.",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://ryokagroup.com/founder#pieter",
  "name": "Pieter Borremans",
  "url": "https://ryokagroup.com/founder",
  "jobTitle": "Founder",
  "description":
    "Pieter Borremans builds, operates & invests in software products at Ryoka.",
  "worksFor": {
    "@id": "https://ryokagroup.com/#organization",
  },
  "birthPlace": {
    "@type": "Place",
    "name": "Indonesia",
  },
  "homeLocation": [
    { "@type": "Place", "name": "Taichung" },
    { "@type": "Place", "name": "London" },
  ],
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "KdG University College Antwerp",
  },
  "sameAs": [
    "https://pieterborremans.com",
    "https://ryokagroup.com/founder",
    "https://indiehacker.blog",
    "https://ryoka.xyz",
    "https://www.linkedin.com/in/pieter-borremans/",
    "https://medium.com/@borremanspieter",
    "https://www.youtube.com/@PieterBorremans",
    "https://github.com/sillyledger",
    "https://studybrew.co",
  ],
};

const linkClass =
  "text-teal underline decoration-teal-dim underline-offset-2 hover:text-text-primary";

const FACTS = [
  { label: "Born in", value: "Indonesia" },
  { label: "Raised in", value: "Belgium" },
  { label: "Has lived in", value: "San Francisco, Shenzhen and London" },
  { label: "Lives in", value: "Taichung" },
];

const PROMISES = [
  { title: "The stories stay free.", line: "Every story, every read and the practice games." },
  { title: "Every story is voiced by a person.", line: "I record them myself. No AI voices." },
  { title: "Independent.", line: "No investors, no ads and no data to sell." },
];

const CHARACTERS = [
  { slug: "anna", name: "Anna" },
  { slug: "daniel", name: "Daniel" },
  { slug: "lisa", name: "Lisa" },
  { slug: "luna", name: "Luna" },
  { slug: "princess-maja", name: "Princess Maja" },
  { slug: "caspian", name: "Caspian" },
  { slug: "sara", name: "Sara" },
  { slug: "lucy", name: "Lucy" },
  { slug: "tom", name: "Tom" },
];

export default function About() {
  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* 1. Hero */}
        <section className="grid items-center gap-8 pb-4 pt-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-14 md:pt-16">
          <div className="flex flex-col items-start md:order-2 md:items-center">
            <div className="rounded-full border border-teal/40 p-1.5 md:p-2.5">
              <Image
                src="/pieter study brew.png"
                alt="Pieter Borremans"
                width={680}
                height={680}
                priority
                className="h-[150px] w-[150px] rounded-full object-cover md:h-[340px] md:w-[340px]"
              />
            </div>
            <p className="mt-4 rounded-full border border-line bg-panel-2 px-4 py-2 text-[0.84rem] font-semibold">
              Pieter Borremans · Maker of Study Brew
            </p>
          </div>
          <div className="md:order-1">
            <div className="mb-5 flex items-center gap-2.5 text-[0.8rem] font-medium text-teal">
              <span className="h-px w-5 shrink-0 bg-teal-dim" />
              <span>About Study Brew</span>
            </div>
            <h1 className="text-[clamp(2.6rem,6.2vw,4.6rem)] font-bold leading-[1] tracking-[-0.035em]">
              One app for the words you learn.
            </h1>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-[1.65] text-text-muted">
              I was learning Traditional Chinese with a dictionary app, a flashcard app and a notes app.{" "}
              <span className="text-text-primary">Study Brew puts all three in one place.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignupButton className={BTN_PRIMARY} />
              <Link href="/stories" className={BTN_GHOST}>
                Listen to a story
              </Link>
            </div>
          </div>
        </section>

        {/* 2. The letter */}
        <section className={`${SECTION} grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16`}>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal">The maker</div>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.74rem] text-text-muted-2">{f.label}</dt>
                  <dd className="mt-0.5 text-[0.98rem] leading-[1.4]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="flex max-w-[36em] min-w-0 flex-col gap-6 text-[1.1rem] leading-[1.8] text-text-muted md:text-[1.2rem]">
            <p>
              I&apos;m Pieter. I live in Taichung, where I&apos;m learning Traditional Chinese, and I&apos;ve spent years
              switching between languages.
            </p>
            <p>
              When I studied, I used a dictionary app to look words up, a flashcard app to review them and a notes app
              to write things down.{" "}
              <span className="text-text-primary">Half the time I looked up a word I had already saved weeks before.</span>
            </p>
            <p>
              So I started building something for myself: tap a word while you read, save it with a meaning that fits,
              and find it again in your notes and your review. It slowly turned into Study Brew.
            </p>

            <div className="my-4">
              <MakerQuoteCard quote="I know what it feels like to understand almost everything, but still need that extra structure to make it stick." />
            </div>

            <h3 className="mt-6 text-[1.6rem] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary">
              It started with stories
            </h3>
            <p>
              Study Brew began as a simple podcast: slow English{" "}
              <Link href="/stories?show=story-brew" className={linkClass}>
                bedtime stories
              </Link>{" "}
              for B1-B2 learners. Over time it grew into more shows, short reads and an app.
            </p>
            <p>
              I still record every story myself. I&apos;m not a native speaker, so the pace is slow and clear, the way a
              learner speaks.
            </p>
            <p>You can listen, read along, and tap any word you don&apos;t know.</p>
          </div>
        </section>

        {/* 3. What I promise */}
        <section aria-labelledby="about-promise" className={SECTION}>
          <h2 id="about-promise" className={H2}>
            What I promise
          </h2>
          <ul className="mt-9 grid gap-4 md:grid-cols-3">
            {PROMISES.map((p) => (
              <li key={p.title} className={CARD}>
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-teal" />
                <h3 className="mt-4 text-[1.15rem] leading-snug">{p.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-[1.6] text-text-muted">{p.line}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Characters */}
        <section aria-labelledby="about-characters" className={`${SECTION} grid items-center gap-8 md:grid-cols-2 md:gap-14`}>
          <div>
            <h2 id="about-characters" className={H2}>
              The characters in the stories
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.65] text-text-muted">
              Anna, Daniel, Lisa, Luna, Princess Maja, Caspian, Sara, Lucy and Tom. I give a voice to all of them.
            </p>
          </div>
          <CastAvatars cast={CHARACTERS} compact />
        </section>

        {/* 5. Call to action */}
        <section className={`${SECTION} pb-4`}>
          <div className="rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 text-center md:p-12">
            <h2 className={`${H2} mx-auto`}>Try it with a story.</h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[1.02rem] leading-[1.6] text-text-muted">
              Free to start. Tap a word, save it, review it later.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <SignupButton className={BTN_PRIMARY} />
              <Link href="/stories" className={BTN_GHOST}>
                Browse stories
              </Link>
            </div>
          </div>
        </section>

        {/* Say hi (unchanged) */}
        <section className="pb-10 pt-8">
          <div className="flex flex-col gap-6 rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-[1.05]">
                Say hi
              </h2>
              <p className="mt-2.5 max-w-[48ch] text-[0.98rem] leading-[1.6] text-text-muted">
                Questions, feedback, or just want to say hi: this inbox is read by a real person.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center self-start rounded-[9px] bg-text-primary px-5 py-3 text-[0.9rem] font-semibold text-background transition-opacity hover:opacity-90 md:self-auto"
            >
              Get in touch
            </Link>
          </div>
        </section>

        <p className="pb-20 text-[0.85rem] text-text-muted-2 md:pb-24">
          Study Brew is part of{" "}
          <a className={linkClass} href="https://www.onpointvc.com" target="_blank" rel="noopener noreferrer">
            OnPoint VC
          </a>{" "}
          and{" "}
          <a className={linkClass} href="https://www.ryokagroup.com" target="_blank" rel="noopener noreferrer">
            Ryoka Group
          </a>
          .
        </p>
      </div>
    </main>
  );
}
