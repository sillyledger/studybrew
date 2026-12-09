import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import ReturnTimeline from "@/components/product/ReturnTimeline";
import WeekChart from "@/components/product/WeekChart";
import ReviewSession from "@/components/product/demos/ReviewSession";
import WordListPanel from "@/components/product/demos/WordListPanel";

export const metadata: Metadata = {
  title: "Words & Review | Study Brew",
  description:
    "Every word you save in one list, and a short daily review that brings words back before you forget them.",
};

export default function WordsAndReviewPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          accent="coral"
          eyebrow="Words & review"
          title="Every word you save comes back."
          lead="A short review each day brings your words back right before you forget them. Your cup fills as you go."
          secondary={{ href: "#demo", label: "Try a review" }}
          tags={["New words come back tomorrow", "Again, Good or Easy", "Keyboard: Space, 1, 2, 3"]}
        />

        <AppWindowDemo id="demo" label="Try a short review">
          <ReviewSession />
        </AppWindowDemo>

        <ReturnTimeline
          title="Hard words more often. Easy words less."
          points={[
            { when: "Today", what: "You save it" },
            { when: "Tomorrow", what: "First review" },
            { when: "Later", what: "Less and less often, as you know it better" },
          ]}
          sub="Again brings a word back sooner. Easy pushes it further out."
        />

        <FeatureSplit
          reverse
          title="One list for every word."
          text="Filter, sort and search. Change a word's meaning, move it to a deck, or remove a few at once. Export to CSV or Excel anytime."
        >
          <WordListPanel />
        </FeatureSplit>

        <WeekChart title="See your week add up." days={[4, 6, 5, 3, 7, 5, 2]} streak={6} />

        <RelatedFeatures slugs={["tap-a-word", "flashcards", "notes-and-import"]} />

        <FeatureCTA title="Five minutes a day is enough." sub="100 saved words free. Unlimited with Plus." />
      </div>
    </main>
  );
}
