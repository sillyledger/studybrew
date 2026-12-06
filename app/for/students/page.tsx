import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import StudyPipeline from "@/components/audience/visuals/StudyPipeline";

export const metadata: Metadata = {
  title: "English Vocabulary App for Students | Study Brew",
  description:
    "Import your course PDFs and class texts, tap the words you don't know, and review them before the test. One notebook per class.",
};

export default function StudentsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          accent="blue"
          eyebrow="Students"
          title="Your course texts, finally readable."
          lead="Import the PDF your teacher sent, tap the words you don't know, and walk into the test already knowing them."
          secondary={{ href: "/product/notes-and-import", label: "How import works" }}
        >
          <StudyPipeline />
        </AudienceHero>

        <MakerQuote
          accent="blue"
          quote="When I studied, my textbooks were full of words I didn't know. I looked them up, wrote them down and forgot them before the exam. Study Brew is the notebook I needed in class."
          byline="The maker of Study Brew"
          title="Built for the night before the test, and every night before that."
          points={[
            { lead: "Your own course material.", rest: "PDFs, Word files and pasted text become notes." },
            { lead: "One notebook per class.", rest: "Folders with colours, and ⌘K to find anything." },
            { lead: "Words that stick.", rest: "A few minutes of review a day beats one long night." },
          ]}
        />

        <BenefitGrid
          title="Why students use it."
          items={[
            { word: "300 pages", color: "blue", title: "Big course PDFs", body: "Plus imports PDFs up to 300 pages. Pick a page range or split by chapter." },
            { word: "Per class", color: "blue", title: "Notebooks for each subject", body: "Keep science, history and reading apart." },
            { word: "Less cramming", color: "blue", title: "Short daily review", body: "Words come back right before you'd forget them." },
            { word: "Export", color: "blue", title: "Word lists to share", body: "Export to CSV or Excel for a study group or a printout." },
            { word: "⌘K", color: "blue", title: "Find any note", body: "Search every notebook in seconds." },
            { word: "$19", color: "blue", title: "A year of Plus", body: "Or stay on Free with 1 notebook and 100 words." },
          ]}
        />

        <CompareTable
          accent="blue"
          title="Studying the old way vs with Study Brew."
          headers={{ usual: "The old way", ours: "With Study Brew" }}
          rows={[
            { label: "Hard word in a PDF", usual: "Highlight it and move on", ours: "Tap it, read the meaning, save it" },
            { label: "Vocabulary list", usual: "A page in your notebook", ours: "A list per class, built as you read" },
            { label: "Before the test", usual: "Cram the night before", ours: "A few minutes a day, all term" },
            { label: "Finding old notes", usual: "Scroll through folders", ours: "⌘K and type" },
          ]}
        />

        <AudienceFAQ
          title="Questions students ask."
          items={[
            {
              q: "Can I import my course PDFs?",
              a: "Yes. Free imports up to 10 pages at a time, Plus up to 300. You can pick a page range or split by chapter.",
            },
            {
              q: "Does it help with IELTS or TOEFL reading?",
              a: "You can import practice texts and learn their words. Study Brew isn't an official test course.",
            },
            { q: "Can I share my words with classmates?", a: "Export your words to CSV or Excel and share the file." },
            { q: "How many imports do I get?", a: "3 a month on Free, 100 a month on Plus." },
            { q: "Will my notes stay private?", a: "Yes. Your notes are only visible to you." },
          ]}
        />

        <OtherAudiences current="students" />

        <FeatureCTA title="Read the chapter. Keep the words." sub="Free for one notebook. Plus for the whole term." />
      </div>
    </main>
  );
}
