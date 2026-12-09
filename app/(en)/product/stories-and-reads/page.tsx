import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import Section from "@/components/product/Section";
import ShowShelf from "@/components/product/ShowShelf";
import StoryPlayerDemo from "@/components/product/demos/StoryPlayerDemo";
import ReadSwitch from "@/components/product/demos/ReadSwitch";
import QuizCard from "@/components/product/demos/QuizCard";
import { STORY_SHOWS } from "@/lib/stories-list";

export const metadata: Metadata = {
  title: "Stories & Reads | Study Brew",
  description:
    "Free graded English stories with audio, recorded by a fellow learner, plus short texts to read. Tap any word, then check yourself with a quick quiz.",
};

export default function StoriesAndReadsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          eyebrow="Stories & Reads"
          title="Stories to listen to. Texts to read."
          lead="Graded stories with real audio and short reads for every level. Every story is free, and every word can be tapped."
          secondary={{ href: "/stories", label: "Browse stories" }}
          tags={["Recorded by a fellow learner", "No AI voice", "Every story is free"]}
        />

        <AppWindowDemo label="A story player">
          <StoryPlayerDemo />
        </AppWindowDemo>

        <ShowShelf
          title="Three shows, three moods."
          shows={[
            {
              name: "Study Brew",
              label: "Daily life · B1–B2",
              text: "Anna, Daniel, Lisa and Chloe at work, at home and out in town.",
              href: "/stories?show=study-brew",
              avatar: "/characters/anna.svg",
              color: STORY_SHOWS["study-brew"].color,
            },
            {
              name: "Story Brew",
              label: "Bedtime stories · B1–B2",
              text: "Calm stories with Luna, Princess Maja and friends.",
              href: "/stories?show=story-brew",
              avatar: "/characters/luna.svg",
              color: STORY_SHOWS["story-brew"].color,
            },
            {
              name: "Story Valley",
              label: "For kids · A1–A2",
              text: "Short, simple stories with Sara and friends.",
              href: "/stories/story-valley",
              avatar: "/characters/sara.svg",
              color: STORY_SHOWS["story-valley"].color,
            },
          ]}
        />

        <FeatureSplit
          reverse
          title="Short reads for a quick session."
          text="Pick a category and a level: A for A1–A2, B for B1–B2. Tap any word, then mark it as read."
        >
          <ReadSwitch />
        </FeatureSplit>

        <Section title="One question to check you got it." center>
          <QuizCard />
        </Section>

        <RelatedFeatures slugs={["tap-a-word", "words-and-review", "notes-and-import"]} />

        <FeatureCTA title="Press play on your first story." sub="No sign-up needed to listen. Sign up to save words." />
      </div>
    </main>
  );
}
