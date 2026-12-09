import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import FeatureSplit from "@/components/product/FeatureSplit";
import Section from "@/components/product/Section";
import StepsRow from "@/components/product/StepsRow";
import SpecTable from "@/components/product/SpecTable";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import MeaningPickDemo from "@/components/product/demos/MeaningPickDemo";
import MeaningOrder from "@/components/product/demos/MeaningOrder";
import SimpleAdvancedCards from "@/components/product/demos/SimpleAdvancedCards";

export const metadata: Metadata = {
  title: "Dictionary | Study Brew",
  description:
    "Study Brew's own dictionary, shaped by learners: a Simple and an Advanced meaning for every word, and the meanings learners pick most are shown first. Nothing is generated live.",
};

export default function DictionaryPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          accent="purple"
          eyebrow="Dictionary"
          title="A dictionary shaped by learners."
          lead="Study Brew is building its own dictionary. Meanings are never made up on the spot, and the ones learners pick most move to the top."
          secondary={{ href: "#demo", label: "Try the example" }}
          tags={["Simple and Advanced meanings", "Learners pick what comes first", "Our story words first"]}
        />

        <AppWindowDemo
          id="demo"
          label="Pick the meaning that fits"
          note={
            <span className="inline-flex rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-[0.74rem] font-semibold text-purple">
              Example, not live data
            </span>
          }
        >
          <MeaningPickDemo />
        </AppWindowDemo>

        <StepsRow
          title="How a meaning moves up."
          steps={[
            {
              title: "Save a word",
              body: "It is saved with a meaning, Simple or Advanced, whichever you chose in Settings.",
            },
            {
              title: "Change the meaning",
              body: "Not the right one? Open Change meaning and pick the one that fits. Your word keeps your pick.",
            },
            {
              title: "Favourites move up",
              body: "When a meaning is picked most often, the next learner who looks up that word sees it first. We check once a day.",
            },
          ]}
        />

        <FeatureSplit
          title="Our own meanings come first."
          text="Every story and read has words to know, each with one of Study Brew's own meanings. You see those first, in Simple and in Advanced. Every new story adds more, and a word nobody has looked up before is found once and kept for the next learner."
        >
          <MeaningOrder />
        </FeatureSplit>

        <Section title="Simple or Advanced." sub="Simple is the default. Switch in Settings, under Definitions. It applies to the new words you save.">
          <SimpleAdvancedCards />
        </Section>

        <SpecTable
          title="At a glance."
          rows={[
            { label: "Meaning levels", value: "Simple (default) and Advanced" },
            { label: "Switch in", value: "Settings, under Definitions" },
            { label: "Order shown", value: "Study Brew meanings, then Simple, then Advanced" },
            { label: "Change a saved word", value: "In notes, stories, reads and your word list" },
            { label: "Learner favourites", value: "Checked once a day" },
            { label: "Our own meanings", value: "Study Brew's own meanings, for the words in our stories and reads" },
            { label: "Generated live", value: "Nothing. Meanings are never made up on the spot." },
          ]}
          note={
            <>
              The sources are listed on the{" "}
              <a href="https://app.studybrew.co/credits" className="text-teal underline-offset-4 hover:underline">
                Credits page
              </a>
              .
            </>
          }
        />

        <RelatedFeatures title="Where you will see it." slugs={["tap-a-word", "words-and-review", "stories-and-reads"]} />

        <FeatureCTA title="Help it get the word right." sub="Free to start. Pick the meaning that fits." />
      </div>
    </main>
  );
}
