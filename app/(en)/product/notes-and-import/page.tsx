import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import SpecTable from "@/components/product/SpecTable";
import NotebookShelf from "@/components/product/NotebookShelf";
import ImportSwitcher from "@/components/product/demos/ImportSwitcher";
import PdfToolsPanel from "@/components/product/demos/PdfToolsPanel";

export const metadata: Metadata = {
  title: "Notes & Import | Study Brew",
  description:
    "Turn web pages, PDFs, Word files and your own text into clean notes you can read and learn from. Organise them in notebooks and folders.",
};

export default function NotesAndImportPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          accent="blue"
          eyebrow="Notes & import"
          title="Bring any English text into your notebook."
          lead="Paste a link, drop in a file or type your own text. It becomes a clean note, ready to read word by word."
          secondary={{ href: "#demo", label: "See the import" }}
          tags={["Links, PDFs, Word files and text", "Autosaves as you go", "Search every note with ⌘K"]}
        />

        <AppWindowDemo id="demo" label="Pick a source to see it become a note">
          <ImportSwitcher />
        </AppWindowDemo>

        <FeatureSplit
          title="Course PDFs, cut to the part you need."
          text="Pick a page range or split a book by chapter. Study Brew spots pages you already imported, so nothing ends up twice."
        >
          <PdfToolsPanel />
        </FeatureSplit>

        <NotebookShelf
          title="A notebook for each class, topic or goal."
          sub="Folders with their own colour. A Trash that keeps deleted notes for 30 days."
          search={{
            query: "photosynth",
            results: [
              { title: "Photosynthesis basics", notebook: "Science class" },
              { title: "Photosynthesis and light", notebook: "Science class" },
            ],
          }}
          notebooks={[
            { name: "Science class", notes: 12, tab: "bg-blue" },
            { name: "IELTS reading", notes: 8, tab: "bg-coral" },
            { name: "Work emails", notes: 5, tab: "bg-yellow" },
          ]}
        />

        <SpecTable
          title="Notes on Free and Plus."
          headers={["", "Free", "Plus"]}
          rows={[
            { label: "Notebooks", values: ["1", "Unlimited"] },
            { label: "Imports", values: ["3 a month", "100 a month"] },
            { label: "PDF pages per import", values: ["10", "300"] },
            { label: "Import types", values: ["All", "All"] },
            { label: "Trash", values: ["30 days", "30 days"] },
          ]}
          note="Plus has a cap of 20 imports a day."
        />

        <RelatedFeatures slugs={["tap-a-word", "words-and-review", "stories-and-reads"]} />

        <FeatureCTA title="Your reading, all in one place." sub="Start with one free notebook." />
      </div>
    </main>
  );
}
