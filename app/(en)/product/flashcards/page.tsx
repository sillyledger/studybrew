import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import SpecTable from "@/components/product/SpecTable";
import PracticeCallout from "@/components/product/PracticeCallout";
import DeckShelf from "@/components/product/demos/DeckShelf";
import DeckMovePanel from "@/components/product/demos/DeckMovePanel";
import SheetPreview from "@/components/product/demos/SheetPreview";

export const metadata: Metadata = {
  title: "Flashcards | Study Brew",
  description:
    "Make your own English flashcard decks or start with ready-made ones. Study a deck anytime and export it to CSV or Excel.",
};

export default function FlashcardsFeaturePage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          accent="yellow"
          eyebrow="Flashcards"
          title="Decks for what you're learning right now."
          lead="Start with a ready-made deck, or put your own words into a deck for a class, a trip or a test."
          secondary={{ href: "/flashcards", label: "Try free decks" }}
          tags={["Starter decks included", "Your own decks", "Export to CSV or Excel"]}
        />

        <DeckShelf id="decks" />

        <FeatureSplit
          title="Move saved words into a deck in a few taps."
          text="Pick words from your list, choose a deck, done. Study the whole deck whenever you want."
        >
          <DeckMovePanel />
        </FeatureSplit>

        <PracticeCallout
          title="Free decks, no account needed."
          text="Warm up with free decks on this site."
          button={{ href: "/flashcards", label: "Open free decks" }}
        />

        <FeatureSplit reverse title="Take your decks anywhere." text="Export any deck to CSV or Excel.">
          <SheetPreview />
        </FeatureSplit>

        <SpecTable
          title="Decks on Free and Plus."
          headers={["", "Free", "Plus"]}
          rows={[
            { label: "Own decks", values: ["1", "Unlimited"] },
            { label: "Starter decks", values: ["All", "All"] },
            { label: "Export", values: ["Yes", "Yes"] },
          ]}
        />

        <RelatedFeatures slugs={["words-and-review", "tap-a-word", "stories-and-reads"]} />

        <FeatureCTA title="Build your first deck tonight." sub="Free to start." />
      </div>
    </main>
  );
}
