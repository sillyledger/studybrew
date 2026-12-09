import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { FileIcon, HeadphonesIcon, LinkIcon, PencilIcon } from "@/components/Icons";
import FeatureHero from "@/components/product/FeatureHero";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import FeatureSplit from "@/components/product/FeatureSplit";
import UseCaseGrid from "@/components/product/UseCaseGrid";
import StepsRow from "@/components/product/StepsRow";
import SpecTable from "@/components/product/SpecTable";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import TapWordDemo from "@/components/product/demos/TapWordDemo";
import MeaningSwitch from "@/components/product/demos/MeaningSwitch";

export const metadata: Metadata = {
  title: "Tap a Word | Study Brew",
  description:
    "Tap any English word to see its meaning right under it, then save it for review. Works in notes, stories and reads. Meanings are never made up on the spot.",
};

export default function TapAWordPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          eyebrow="Tap a word"
          title="Tap a word. See what it means."
          lead="The meaning opens right under the word, so you never leave the page. One more tap saves it to your cup for review."
          secondary={{ href: "#demo", label: "Try it below" }}
          tags={["Works in notes, stories and reads", "Simple or Advanced meanings", "Meanings never made up on the spot"]}
        />

        <AppWindowDemo id="demo" label="Try tapping a word">
          <TapWordDemo />
        </AppWindowDemo>

        <FeatureSplit
          title="Pick the meaning that fits."
          text="Every word has a Simple meaning in plain English. Want more detail? Switch to Advanced. Study Brew remembers your pick, so the word keeps the meaning you chose."
        >
          <MeaningSwitch />
        </FeatureSplit>

        <UseCaseGrid
          title="Works on anything you read."
          sub="The same tap, wherever the English comes from."
          items={[
            {
              icon: HeadphonesIcon,
              tile: "teal",
              title: "A story you listen to",
              body: "Read along with the audio and tap the words you miss.",
            },
            {
              icon: LinkIcon,
              tile: "blue",
              title: "An article from the web",
              body: "Paste a link and it becomes a clean note to read.",
            },
            {
              icon: FileIcon,
              tile: "coral",
              title: "A PDF from class",
              body: "Import the pages you need and read them word by word.",
            },
            {
              icon: PencilIcon,
              tile: "yellow",
              title: "Your own text",
              body: "Paste an email or a message and check every word.",
            },
          ]}
        />

        <StepsRow
          title="Three taps from new word to known word."
          steps={[
            { title: "Tap the word", body: "Any word in a note, story or read." },
            { title: "Read the meaning", body: "It opens under the word. The text stays where it is." },
            { title: "Save it", body: "It goes in your cup and comes back in your daily review." },
          ]}
        />

        <SpecTable
          title="At a glance."
          rows={[
            { label: "Works in", value: "Notes, stories and reads" },
            { label: "Meanings from", value: "Simple Wiktionary, WordNet and Study Brew's own meanings" },
            { label: "Words covered", value: "About 156,000" },
            { label: "Meaning levels", value: "Simple and Advanced" },
            { label: "Saved words", value: "100 on Free, unlimited on Plus" },
            { label: "Mainland China", value: "Works without a VPN" },
            { label: "Chinese meanings", value: "Traditional and Simplified", soon: true },
          ]}
        />

        <RelatedFeatures slugs={["words-and-review", "notes-and-import", "stories-and-reads"]} />

        <FeatureCTA title="Your next word is one tap away." sub="Free to start. No AI, no ads." />
      </div>
    </main>
  );
}
