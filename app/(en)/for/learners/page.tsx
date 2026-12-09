import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { BookIcon, CardsIcon, HeadphonesIcon, PencilIcon } from "@/components/Icons";
import AudienceHero from "@/components/audience/AudienceHero";
import AppMerge from "@/components/audience/AppMerge";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";

export const metadata: Metadata = {
  title: "For English Learners | Study Brew",
  description:
    "Stop switching between a dictionary, notes, flashcards and podcasts. Study Brew puts reading, meanings, saved words and review in one place. Built by a learner.",
};

export default function LearnersPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          eyebrow="Learners worldwide"
          title="Stop switching apps to learn English."
          lead="A dictionary here, notes there, flashcards somewhere else. Study Brew puts reading, meanings, saved words and review in one place."
        >
          <AppMerge
            apps={[
              { icon: <BookIcon className="h-[18px] w-[18px]" />, name: "Dictionary app", line: "Copy, switch, paste, look up" },
              { icon: <PencilIcon className="h-[18px] w-[18px]" />, name: "Notes app", line: "A word list you never open" },
              { icon: <CardsIcon className="h-[18px] w-[18px]" />, name: "Flashcard app", line: "Type every card by hand" },
              { icon: <HeadphonesIcon className="h-[18px] w-[18px]" />, name: "Podcast app", line: "Audio with no text to check" },
            ]}
            rows={[
              { dot: "teal", text: "Tap a word, the meaning shows under it", tag: "no switching" },
              { dot: "blue", text: "Save it with one more tap", tag: "no copying" },
              { dot: "coral", text: "Its flashcard is made for you", tag: "no typing" },
              { dot: "yellow", text: "Stories with audio and text together", tag: "no guessing" },
            ]}
          />
        </AudienceHero>

        <MakerQuote
          quote="I learned English as a second language. I had a dictionary app, a notes app and a flashcard app, and I still forgot most new words within a week. So I put all three in one app."
          title="Built by a learner, not a language school."
          points={[
            { lead: "Every story is recorded by a non-native speaker.", rest: "The pace is slow and clear, the way a learner speaks." },
            { lead: "Real voices, nothing generated live.", rest: "Every story is recorded by a person, and meanings are never made up on the spot." },
            { lead: "Independent, no investors.", rest: "No ads to show you and no data to sell." },
          ]}
        />

        <BenefitGrid
          title="What you get out of it."
          items={[
            { word: "Less time", color: "teal", title: "Look up words without leaving the text", body: "No more copying a word into another app and losing your place." },
            { word: "More words", color: "coral", title: "Keep what you look up", body: "Saved words come back in a short daily review, right before you forget them." },
            { word: "Your texts", color: "blue", title: "Learn from what you already read", body: "Bring in articles, PDFs and emails. Your own reading becomes your lesson." },
            { word: "One price", color: "yellow", title: "$19 a year for Plus", body: "About $1.60 a month for everything. Free to start, no card needed." },
            { word: "Any email", color: "teal", title: "Sign up from anywhere", body: "Gmail, Outlook, QQ Mail, 163 or your own domain." },
            { word: "Any way to pay", color: "coral", title: "Pay the way you already do", body: "Card, PayPal, Apple Pay, Google Pay or Alipay." },
          ]}
        />

        <CompareTable
          title="Four apps, or one."
          rows={[
            { label: "Look up a word", usual: "Copy it, open a dictionary app, paste", ours: "Tap it" },
            { label: "Keep the word", usual: "Write it in a notes app", ours: "Tap Save" },
            { label: "Make a flashcard", usual: "Type the word and meaning again", ours: "Already done" },
            { label: "Practise listening", usual: "A podcast with no text", ours: "Stories with audio and tappable text" },
            { label: "Review", usual: "When you remember to", ours: "A few minutes a day, planned for you" },
          ]}
        />

        <AudienceFAQ
          title="Questions learners ask."
          items={[
            {
              q: "Who makes Study Brew?",
              a: "A solo maker who learned English as a second language, and who also records the stories. No language school, no investors.",
            },
            {
              q: "Is it free?",
              a: "Yes. Every story is free, and you can save up to 100 words. Plus adds unlimited words, notebooks and decks for $19 a year.",
              link: { href: "/pricing", label: "Compare plans" },
            },
            {
              q: "Can it replace my dictionary and flashcard apps?",
              a: "For English, yes. You look up, save and review in the same place, and you can export your words to CSV or Excel anytime.",
            },
            {
              q: "What level is it for?",
              a: "Stories are mostly B1–B2, with some A1–A2. Notes and import work at any level, since you bring your own texts.",
            },
            {
              q: "Is there AI in the app?",
              a: "Every story is recorded by a person, not an AI voice. Meanings are never made up on the spot.",
            },
          ]}
        />

        <OtherAudiences current="learners" />

        <FeatureCTA title="One app for the English you meet." sub="Free to start, from anywhere." />
      </div>
    </main>
  );
}
