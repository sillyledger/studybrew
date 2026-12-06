import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import ChinaCheck from "@/components/audience/visuals/ChinaCheck";

export const metadata: Metadata = {
  title: "English Learning App That Works in China | Study Brew",
  description:
    "An English learning app that works in mainland China without a VPN. Sign up with QQ Mail or 163, pay with Alipay, and listen to stories on 小宇宙.",
};

export default function MainlandChinaPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          accent="coral"
          eyebrow="Learners in mainland China"
          title="Learn English in China. No VPN."
          lead="Study Brew loads in mainland China, takes QQ Mail and 163 sign-ups, and lets you pay with Alipay. Nothing to set up first."
          secondary={{ href: "/pricing", label: "See prices in ¥" }}
        >
          <ChinaCheck
            title="Tested from mainland China"
            rows={[
              "Site loads without a VPN",
              "Sign up with QQ Mail or 163",
              "Stories play on the site",
              "Tap a word, see the meaning",
              "Pay with Alipay",
            ]}
            footnote="Listen on 小宇宙 too."
          />
        </AudienceHero>

        <MakerQuote
          accent="coral"
          quote="Too many learning apps don't open in China, or can't take your payment. I wanted Study Brew to work there from day one, so it was tested in mainland China with QQ Mail and Alipay before launch."
          byline="The maker of Study Brew"
          title="Made to work behind the firewall."
          points={[
            { lead: "No VPN needed.", rest: "The site, the app and the audio load directly." },
            { lead: "Your email works.", rest: "QQ Mail, 163 or any other address." },
            { lead: "Audio without Spotify.", rest: "Play stories on the site, or on 小宇宙." },
          ]}
        />

        <BenefitGrid
          title="What changes for you."
          items={[
            { word: "No VPN", color: "coral", title: "Open it and start", body: "No extra app to switch on before you study." },
            { word: "¥98", color: "coral", title: "A price in yuan", body: "Plus is ¥98 a year. No exchange rate surprises." },
            { word: "Alipay", color: "coral", title: "Pay the usual way", body: "Alipay or card at checkout." },
            { word: "Your choice", color: "coral", title: "Renew or pay once", body: "Pick a yearly plan that renews, or one year with no renewal." },
            { word: "小宇宙", color: "coral", title: "Listen where you already listen", body: "Every story is also on 小宇宙." },
            { word: "Free", color: "coral", title: "Start without paying", body: "Every story is free, plus 100 saved words." },
          ]}
        />

        <CompareTable
          accent="coral"
          title="Many apps vs Study Brew in China."
          headers={{ usual: "Many learning apps", ours: "Study Brew" }}
          rows={[
            { label: "Opening the app", usual: "Needs a VPN", ours: "Works without one" },
            { label: "Signing up", usual: "Google or Apple only", ours: "QQ Mail, 163 or any email" },
            { label: "Paying", usual: "Foreign card only", ours: "Alipay or card" },
            { label: "Price", usual: "Shown in dollars", ours: "¥98 a year" },
            { label: "Listening", usual: "Spotify or YouTube", ours: "On the site and on 小宇宙" },
          ]}
        />

        <AudienceFAQ
          title="Questions from learners in China."
          items={[
            { q: "Do I need a VPN?", a: "No. Study Brew was tested from mainland China without one." },
            { q: "Can I pay with WeChat Pay?", a: "Not right now. You can pay with Alipay or a card." },
            {
              q: "What's the difference between the yearly plan and 1 year?",
              a: "Both cost ¥98. The yearly plan renews each year. 1 year is paid once and doesn't renew.",
            },
            {
              q: "Is the app in Chinese?",
              a: "Not yet. The app is in English for now. A Chinese interface and Chinese meanings are on the roadmap.",
              link: { href: "/roadmap", label: "the roadmap" },
            },
            { q: "Can I listen without Spotify?", a: "Yes. Play every story on the site, or on 小宇宙." },
          ]}
        />

        <OtherAudiences current="mainland-china" />

        <FeatureCTA title="Your English, without the VPN." sub="Free to start. Pay with Alipay when you're ready." />
      </div>
    </main>
  );
}
