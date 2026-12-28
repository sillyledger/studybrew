// The Product and "Who it's for" menus. One list feeds the desktop mega
// menu, the mobile menu, the footer, the sitemap and the pages themselves.

import {
  CapIcon,
  CardsIcon,
  CupIcon,
  DictionaryIcon,
  GlobeIcon,
  HeadphonesIcon,
  HeartIcon,
  ImportIcon,
  PinIcon,
  TapIcon,
  UsersIcon,
  type TileColor,
} from "@/components/Icons";
import type { ReactNode } from "react";

export type MenuItem = {
  slug: string;
  href: string;
  title: string;
  /** One line under the title (menu card, page hero). */
  line: string;
  /** Meta description for the page. */
  description: string;
  icon: (p: { className?: string }) => ReactNode;
  tile: TileColor;
  /** Shown with an "In development" pill. */
  inDevelopment?: boolean;
  /** The line under the preview box, and its link label. */
  previewText: string;
  previewLink: string;
};

export const PRODUCT_ITEMS: MenuItem[] = [
  {
    slug: "tap-a-word",
    href: "/product/tap-a-word",
    title: "Tap a word",
    line: "See what it means right in the text, then save it.",
    description: "Tap any word in an English text to see its meaning in place, then save it to review later.",
    icon: TapIcon,
    tile: "teal",
    previewText: "The feature Study Brew is built around.",
    previewLink: "Learn more",
  },
  {
    slug: "dictionary",
    href: "/product/dictionary",
    title: "Dictionary",
    line: "Simple and Advanced meanings, shaped by learners.",
    description:
      "Study Brew's own dictionary: a Simple and an Advanced meaning for every word, and the meanings learners pick most are shown first.",
    icon: DictionaryIcon,
    tile: "purple",
    previewText: "Meanings get better as learners pick.",
    previewLink: "Learn more",
  },
  {
    slug: "notes-and-import",
    href: "/product/notes-and-import",
    title: "Notes & import",
    line: "Bring in a link, a file, a PDF or plain text.",
    description: "Turn a web page, Word file, PDF or plain text into a note you can read and learn words from.",
    icon: ImportIcon,
    tile: "blue",
    previewText: "Anything you read in English becomes a note.",
    previewLink: "Learn more",
  },
  {
    slug: "words-and-review",
    href: "/product/words-and-review",
    title: "Words & review",
    line: "Every word you save comes back when it's time.",
    description: "The words you save come back for review at the right time, so you remember them.",
    icon: CupIcon,
    tile: "yellow",
    previewText: "A few minutes a day fills your cup.",
    previewLink: "Learn more",
  },
  {
    slug: "flashcards",
    href: "/product/flashcards",
    title: "Flashcards",
    line: "Make your own decks or start with ours.",
    description: "Make your own English flashcard decks or start with ready-made ones, then study or export them.",
    icon: CardsIcon,
    tile: "coral",
    previewText: "Study a deck, or export it to CSV or Excel.",
    previewLink: "Learn more",
  },
  {
    slug: "stories-and-reads",
    href: "/product/stories-and-reads",
    title: "Stories & Reads",
    line: "Graded stories with audio and short texts to read.",
    description: "Graded English stories with audio, and short texts to read at your level.",
    icon: HeadphonesIcon,
    tile: "teal",
    previewText: "Recorded by a fellow learner. No AI voice.",
    previewLink: "Learn more",
  },
];

export const AUDIENCE_ITEMS: MenuItem[] = [
  {
    slug: "learners",
    href: "/for/learners",
    title: "Learners worldwide",
    line: "Read, listen and keep the words you meet.",
    description: "Study Brew for English learners anywhere: read, listen and keep the words you meet.",
    icon: GlobeIcon,
    tile: "teal",
    previewText: "Free to start. No AI, no ads.",
    previewLink: "Learn more",
  },
  {
    slug: "mainland-china",
    href: "/for/mainland-china",
    title: "Learners in mainland China",
    line: "No VPN needed. Pay with Alipay.",
    description: "Study Brew works in mainland China without a VPN, and you can pay for Plus with Alipay.",
    icon: PinIcon,
    tile: "yellow",
    previewText: "Built to work in China from day one.",
    previewLink: "Learn more",
  },
  {
    slug: "students",
    href: "/for/students",
    title: "Students",
    line: "Turn class texts and PDFs into words you review.",
    description: "Study Brew for students: bring in class texts and PDFs and review the words you find.",
    icon: CapIcon,
    tile: "blue",
    previewText: "Your class texts, your words.",
    previewLink: "Learn more",
  },
  {
    slug: "parents",
    href: "/for/parents",
    title: "Parents",
    line: "Simple English stories for kids, with audio.",
    description: "Simple English stories for kids with audio, to read and listen to together.",
    icon: HeartIcon,
    tile: "coral",
    previewText: "Calm stories in simple English, for kids and parents.",
    previewLink: "Learn more",
  },
  {
    slug: "tutors",
    href: "/for/tutors",
    title: "Tutors",
    line: "A private folder for each student.",
    description: "Tutor plans for Study Brew are coming soon. Join the waitlist to hear when they open.",
    icon: UsersIcon,
    tile: "blue",
    inDevelopment: true,
    previewText: "Be the first to try it.",
    previewLink: "Join the waitlist",
  },
];

export const ALL_FEATURES_HREF = "/product";
