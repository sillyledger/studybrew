import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import Link from "next/link";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY } from "@/components/product/styles";
import KidsPlayer from "@/components/audience/visuals/KidsPlayer";
import { storyValleyCast } from "@/lib/story-valley";

export const metadata: Metadata = {
  title: "English Stories for Kids | Study Brew",
  description: "Short, slow English stories for kids at A1–A2 level, with audio. No ads and no autoplay. Free to listen.",
};

export default function ParentsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          accent="yellow"
          eyebrow="Parents"
          title="Short English stories for little listeners."
          lead="Calm stories in simple English, read slowly and clearly. Press play at bedtime, in the car or over breakfast."
          actions={
            <div className="mt-[30px] flex flex-wrap justify-center gap-3">
              <Link href="/stories/story-valley" className={BTN_PRIMARY}>
                Listen to a story
              </Link>
              <SignupButton className={BTN_GHOST} />
            </div>
          }
        >
          <KidsPlayer
            title="Lucy and the Windy Day"
            meta="A1–A2 · about 4 min"
            cast={storyValleyCast.map((c) => ({ slug: c.slug, name: c.name }))}
            chips={["No ads", "No autoplay", "Audio only"]}
          />
        </AudienceHero>

        <MakerQuote
          accent="yellow"
          quote="Kids learn a language by hearing it again and again. These stories are short, slow and kind, so a parent can press play and know exactly what their child is hearing."
          byline="The maker of Study Brew"
          title="Stories you can trust at bedtime."
          points={[
            { lead: "Read by a person.", rest: "A calm, clear voice. No AI voice." },
            { lead: "Simple English.", rest: "A1–A2 words and short sentences." },
            { lead: "Nothing in between.", rest: "No ads, no autoplay, no next video." },
          ]}
        />

        <BenefitGrid
          title="Why parents press play."
          items={[
            { word: "4 minutes", color: "yellow", title: "Short enough for bedtime", body: "One story, then lights out." },
            { word: "A1–A2", color: "yellow", title: "Easy to follow", body: "Simple words kids can catch." },
            { word: "Same friends", color: "yellow", title: "Characters kids know", body: "Sara, Lucy, Tom and Ben come back in every story." },
            { word: "No screen", color: "yellow", title: "Audio first", body: "Listen without a video to stare at." },
            { word: "Free", color: "yellow", title: "Every story", body: "No account needed to listen." },
            { word: "Anywhere", color: "yellow", title: "Your podcast app", body: "Also on Spotify, Apple and 小宇宙." },
          ]}
        />

        <CompareTable
          accent="yellow"
          title="Kids' videos vs a Study Brew story."
          headers={{ usual: "Many kids' videos", ours: "Study Brew" }}
          rows={[
            { label: "In between", usual: "Ads", ours: "Nothing" },
            { label: "When it ends", usual: "The next video starts", ours: "It stops" },
            { label: "Speed", usual: "Fast and loud", ours: "Slow and clear" },
            { label: "Screen", usual: "Needed", ours: "Not needed" },
          ]}
        />

        <AudienceFAQ
          title="Questions parents ask."
          items={[
            {
              q: "What age are the stories for?",
              a: "They're written at A1–A2 level, for kids starting English and for parents learning with them.",
            },
            { q: "Are the stories free?", a: "Yes, every story is free." },
            { q: "Who reads the stories?", a: "A real person, not an AI voice. The pace is slow on purpose." },
            { q: "Where can we listen?", a: "On this site, and on Spotify, Apple and 小宇宙." },
            { q: "Can I learn English with my child?", a: "Yes. Tap any word in the story text to see what it means." },
          ]}
        />

        <OtherAudiences current="parents" />

        <FeatureCTA title="Tonight's story is ready." sub="Free, calm and short." />
      </div>
    </main>
  );
}
