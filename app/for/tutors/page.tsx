import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import WaitlistForm from "@/components/WaitlistForm";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import { H2, LEAD, SECTION } from "@/components/product/styles";
import TutorBoard from "@/components/audience/visuals/TutorBoard";

export const metadata: Metadata = {
  title: "English Tutor Tools | Study Brew",
  description:
    "A tutor plan is coming to Study Brew: a shared space for your students and lesson words sent straight to their review. Join the waitlist.",
};

export default function TutorsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          soon
          eyebrow="Tutors"
          title="Your lesson words, in every student's review."
          lead="The tutor plan is on its way. Share stories and decks with your students, and send the words from each lesson straight into their review."
          actions={
            <WaitlistForm
              list="tutor"
              submitLabel="Join the waitlist"
              note={null}
              inputId="tutor-email-hero"
              className="mx-auto mt-8 w-full max-w-[440px] text-left"
            />
          }
        />

        <AppWindowDemo
          label="Preview of the tutor plan"
          note={<span className="text-[0.76rem] font-semibold text-yellow">Preview, not live yet</span>}
        >
          <TutorBoard />
        </AppWindowDemo>

        <MakerQuote
          quote="As a learner, my best lessons came from tutors who knew which words I kept forgetting. The tutor plan is built so those words don't stay in the lesson."
          byline="The maker of Study Brew"
          title="Built with tutors, not just for them."
          points={[
            { lead: "A shared space.", rest: "One place for you and your students." },
            { lead: "Lesson words to review.", rest: "Send the words from class into each student's daily review." },
            { lead: "Early access.", rest: "Waitlist members try it first and help shape it." },
          ]}
        />

        <BenefitGrid
          title="What the tutor plan brings."
          label="Planned"
          items={[
            { word: "Shared", color: "teal", title: "A space for your students", body: "Stories, decks and words in one place." },
            { word: "Lesson words", color: "teal", title: "Straight into their review", body: "No more word lists sent by chat." },
            { word: "Decks", color: "teal", title: "Share a deck with a class", body: "Everyone studies the same words." },
            { word: "Free stories", color: "teal", title: "Ready-made material", body: "Use any Study Brew story in a lesson, free." },
          ]}
        />

        <CompareTable
          title="After the lesson, today vs soon."
          headers={{ usual: "Today", ours: "With the tutor plan" }}
          rows={[
            { label: "Sharing words", usual: "A list sent by chat", ours: "Sent to each student's review" },
            { label: "Shared material", usual: "Links in a group chat", ours: "One space for the class" },
            { label: "Practice between lessons", usual: "Up to the student", ours: "A short daily review" },
          ]}
        />

        <AudienceFAQ
          title="Questions tutors ask."
          items={[
            { q: "When does the tutor plan open?", a: "It's being built now. Waitlist members hear first." },
            { q: "How much will it cost?", a: "The price isn't set yet." },
            { q: "Can my students use Study Brew now?", a: "Yes. They can sign up free today, and every story is free." },
            { q: "Can I use the stories in class?", a: "Yes. Every story is free to play in a lesson." },
          ]}
        />

        <OtherAudiences current="tutors" />

        <section className={`${SECTION} text-center`}>
          <h2 className={H2}>Be first in line.</h2>
          <p className={`${LEAD} mx-auto mt-4`}>One email when it opens. Nothing else.</p>
          <WaitlistForm
            list="tutor"
            submitLabel="Join the waitlist"
            note={null}
            inputId="tutor-email-bottom"
            className="mx-auto mt-7 w-full max-w-[440px] text-left"
          />
        </section>

        <FeatureCTA title="Teach the words. Let them stick." sub="Your students can start free today." />
      </div>
    </main>
  );
}
