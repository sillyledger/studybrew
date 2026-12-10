// English text for the pages and components that have a Chinese version
// (nav, footer, home, pricing, checkout, /for/mainland-china). zh-CN.ts must
// have exactly the same shape: the Dict type below is taken from this file, so
// a missing or extra key in the Chinese file is a type error.
//
// Conventions:
// - "{name}" is a placeholder, filled with fmt() (helpers.ts).
// - "\n" is a line-break opportunity in a heading (see breaks() in render.tsx).
// - English learning content (the sample text in the home demo, story titles,
//   deck names, definitions) is NOT here: it stays English in every language.

import { AUDIENCE_ITEMS, PRODUCT_ITEMS } from "@/lib/site-menus";
import type { MenuText } from "./helpers";

export type MenuSlug =
  | "tap-a-word"
  | "dictionary"
  | "notes-and-import"
  | "words-and-review"
  | "flashcards"
  | "stories-and-reads"
  | "learners"
  | "mainland-china"
  | "students"
  | "parents"
  | "tutors";

/** The mega-menu items' text, taken from lib/site-menus.ts so English has one source. */
const menu = Object.fromEntries(
  [...PRODUCT_ITEMS, ...AUDIENCE_ITEMS].map((i) => [
    i.slug,
    { title: i.title, line: i.line, previewText: i.previewText, previewLink: i.previewLink },
  ]),
) as Record<MenuSlug, MenuText>;

type Feature = { text: string; note?: string };
type Cell = { text: string; note?: string };
type Plural = { one: string; other: string };
type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const en = {
  /** For <html> metadata of every page in this language (the root layout). */
  site: {
    title: "Study Brew",
    description:
      "A note-taking app for English learners. Tap a word to see its meaning, save it, and review it later. Free stories and reads included.",
    ogLocale: "en_US",
  },

  /** The /zh 404 page. (English keeps Next's own default 404 page, as before.) */
  notFound: {
    title: "Page not found",
    body: "This page isn't here, or it has moved.",
    home: "Go to the home page →",
  },

  common: {
    signUpFree: "Sign up free",
    seeRoadmap: "See the roadmap",
    signupsOpenSoon: "Sign-ups open soon",
    seePricing: "See pricing",
    soon: "Soon",
  },

  /** Passed to the client-side nav through LocaleProvider. */
  nav: {
    logoAlt: "Study Brew logo",
    beta: "Beta",
    betaTitle: "Study Brew is in beta",
    product: "Product",
    audience: "Who it's for",
    stories: "Stories",
    practice: "Practice",
    pricing: "Pricing",
    roadmap: "Roadmap",
    help: "Help",
    contact: "Contact",
    logIn: "Log in",
    signUpFree: "Sign up free",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    viewAllFeatures: "View all features →",
    soon: "Soon",
    language: "Language",
    practiceItems: {
      flashcards: { label: "Flashcards", sub: "Free decks to warm up" },
      tongueTwisters: { label: "Tongue twisters", sub: "30 classic drills" },
      minimalPairs: { label: "Minimal pairs", sub: "Hear the difference" },
    },
  },

  menu,

  /** Mini previews in the mega menu's right column (components/MenuPreviews.tsx). */
  previews: {
    saveWord: "Save word",
    shownFirst: "Shown first",
    importChips: ["Link", ".docx", ".txt", "PDF", "Paste"],
    again: "Again",
    good: "Good",
    easy: "Easy",
    cards: "{n} cards",
    learnersChecklist: [
      "Stories at your level, with audio",
      "Tap any word to see its meaning",
      "Review words before you forget them",
    ],
    chinaChecklist: ["Works without a VPN", "Pay with Alipay", "Sign up with QQ Mail or 163", "Listen on 小宇宙"],
    importPdf: "Import a PDF",
    pagesRange: "Pages 12 to 20",
    splitByChapter: "Split by chapter",
    parentsSub: "Read aloud · A1–A2",
    classLabel: "Class 3B",
    students: "{n} students",
    sharedDeck: "Shared deck",
    unitWords: "Unit 4 words",
  },

  footer: {
    product: "Product",
    audience: "Who it's for",
    explore: "Explore",
    company: "Company",
    legal: "Legal",
    allFeatures: "All features",
    flashcards: "Flashcards",
    stories: "Stories",
    practice: "Practice",
    demo: "Demo",
    pricing: "Pricing",
    app: "App",
    about: "About",
    roadmap: "Roadmap",
    contact: "Contact",
    help: "Help",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    credits: "Credits",
    copyright: "© 2026 Study Brew. All rights reserved.",
    tagline: "Made by a learner, for learners.",
  },

  waitlist: {
    join: "Join waitlist",
    note: "No spam. One email, when notes are ready.",
    joining: "Joining...",
    success: "Check your inbox to confirm your spot.",
    emailLabel: "Email address",
    placeholder: "you@email.com",
    failed: "Failed to join waitlist",
  },

  home: {
    metaTitle: "Study Brew | Note-Taking App for English Learners",
    metaDescription:
      "A note-taking app for English learners: import any text, save the words you don't know, and review them daily. With graded stories and reads.",
    heroTitle: "The notebook for\nEnglish learners.",
    heroLead: "Tap a word you don't know.",
    heroLeadUnderlined: "Its meaning shows right under it.",
    heroPoints: [
      "Works in China, pay with Alipay",
      "Works on your phone, no download needed",
      "Sign up with Gmail, QQ Mail, 163 or any email",
      "Nothing generated live, no ads",
    ],
    openingSoon: "Opening soon.",

    how: {
      eyebrow: "How it works",
      title: "From a page you read\nto a word you know.",
      lead: "Every word you save follows the same path. You read, you tap, and Study Brew brings it back until it sticks.",
      steps: [
        {
          title: "Bring it in",
          body: "A web page, a PDF, a Word file or your own text becomes a clean note.",
          aria: "How importing works",
        },
        { title: "Tap a word", body: "Its meaning opens right away. One more tap saves it.", aria: "How saving a word works" },
        { title: "It goes in your cup", body: "Saved words from every note and story wait in one place.", aria: "" },
        {
          title: "Take a sip",
          body: "A short review each day. Words come back tomorrow, then later.",
          aria: "How reviewing works",
        },
      ],
      importTabs: ["Link", "File", "Text"],
      importButton: "Import →",
      saveWord: "Save word",
      cupAria: "A cup with 12 saved words",
      cupCaption: "words in your cup",
      savedFrom: "Saved from {note}",
      again: "Again",
      good: "Good",
      easy: "Easy",
    },

    toolkit: {
      aria: "The rest of the notebook",
      eyebrow: "The rest of the notebook",
      title: "Quietly there when you need it.",
    },

    leavesOut: {
      aria: "What Study Brew leaves out",
      eyebrow: "What Study Brew leaves out",
      title: "Built for learning,\nnot for screen time.",
      items: [
        {
          title: "Nothing is generated live.",
          body: "Meanings are never made up on the spot. Stories are read by a person. Your notes are yours.",
        },
        {
          title: "No ads.",
          body: "Nothing to scroll past. We don't sell your data or use it to train AI.",
        },
        {
          title: "No locked stories.",
          body: "Every story is free, for everyone. You pay for the tools, not the stories.",
        },
      ],
    },

    pricing: {
      aria: "Pricing",
      eyebrow: "Pricing",
      title: "Free to start.",
      free: {
        name: "Free",
        period: "forever",
        features: [
          "Every story, read and practice game",
          "Save up to 100 words",
          "1 notebook and 1 deck",
          "3 imports a month",
        ],
      },
      plus: {
        name: "Plus",
        period: "year",
        cta: "Get Plus",
        features: [
          "Unlimited saved words",
          "Unlimited notebooks and decks",
          "100 imports a month",
          "Course PDFs up to 300 pages",
        ],
      },
      tutor: {
        name: "Tutor",
        badge: "Coming soon",
        join: "Join",
        features: [
          "A shared space for each student",
          "Words you mark in the lesson go straight into their review",
          "See what each student keeps forgetting",
          "Lesson notes and materials in one place",
        ],
      },
      comparePlans: "Compare plans →",
    },

    finalCta: { title: "Start with one word.", sub: "Free to start." },

    /** The pretend app window in the hero. Sample text and definitions stay English. */
    noteDemo: {
      userNotes: "Anna's notes",
      nav: { today: "Today", stories: "Stories", reads: "Reads", review: "Review", words: "Words", search: "Search" },
      notebooks: "Notebooks",
      definitionsAria: "Definitions under words",
      definitions: "Definitions",
      underWords: " under words",
      importedFrom: "Imported from {source}",
      cupAria: {
        one: "A cup with {n} saved word",
        other: "A cup with {n} saved words",
      } satisfies Plural,
      inCup: { one: "word in your cup", other: "words in your cup" } satisfies Plural,
      takeASip: "Take a sip →",
      wordsInNote: "Words in this note",
      emptyHint: "Tap a word in the note to save it.",
    },

    /** "The rest of the notebook" tabs. */
    notebookTools: {
      aria: "Notebook tools",
      tools: [
        { title: "Notebooks and folders", body: "One for each class, topic or goal." },
        { title: "Find anything", body: "Search every note with ⌘K." },
        { title: "Every word, one list", body: "See what is new, still learning or known." },
        { title: "Free stories", body: "Read by a fellow learner. Listen and save words." },
        { title: "Export anytime", body: "CSV or Excel, on every plan." },
      ],
      notesCount: "{n} notes",
      wordStates: ["New", "Learning", "Known"],
      browseStories: "Browse the stories",
      exportCsv: { name: "CSV file", sub: "Works with Anki and Quizlet" },
      exportExcel: { name: "Excel (.xlsx)", sub: "Opens in Excel and Numbers" },
    },
  },

  pricing: {
    metaTitle: "Pricing | Study Brew",
    metaDescription:
      "Study Brew is free to start. Plus is a yearly plan for bringing your own material: unlimited words, notebooks and decks, and more imports.",
    eyebrow: "Pricing",
    heroTitle: "Fair prices,\nmade for students.",
    heroLead:
      "Every story is free, for everyone. Plus is for when you bring your own material: course PDFs, class notes and more words than the free plan holds.",
    plansAria: "Plans",
    free: {
      name: "Free",
      tagline: "For learning with our stories.",
      period: "forever",
      cta: "Sign up free",
      features: [
        { text: "Every story, read and practice game" },
        { text: "Save up to {limit} words" },
        { text: "Daily review of your words" },
        { text: "1 notebook and 1 deck of your own" },
        { text: "3 imports a month", note: "PDFs up to 10 pages" },
        { text: "About 100 images in notes", note: "25 MB" },
        { text: "Export your words anytime" },
      ] as Feature[],
    },
    plus: {
      name: "Plus",
      badge: "Most popular",
      tagline: "For studying with your own material.",
      period: "year",
      billed: "Billed yearly · about {price} a month",
      cta: "Get Plus",
      features: [
        { text: "Everything in Free" },
        { text: "Unlimited saved words" },
        { text: "Unlimited notebooks and decks" },
        { text: "100 imports a month" },
        { text: "Course PDFs up to 300 pages" },
        { text: "About 10,000 images in notes", note: "2 GB" },
      ] as Feature[],
    },
    tutor: {
      name: "Tutor",
      badge: "Coming soon",
      tagline: "For private tutors who teach 1:1.",
      headline: "Join the waitlist",
      sub: "Early tutors get a say in how it works.",
      join: "Join",
      features: [
        { text: "A shared space for each student" },
        { text: "Mark words during the lesson, and they go straight into your student's review" },
        { text: "See what each student has learned and what they keep forgetting" },
        { text: "Lesson notes and materials in one place" },
      ] as Feature[],
    },
    pricesIn: "Prices in {code}.",
    compare: {
      title: "Free and Plus, side by side",
      featureAria: "Feature",
      free: "Free",
      plus: "Plus",
      rows: [
        { label: { text: "Stories, reads and practice" }, free: { text: "All of them" }, plus: { text: "All of them" } },
        { label: { text: "Saved words" }, free: { text: "{limit}" }, plus: { text: "Unlimited" } },
        { label: { text: "Daily review" }, free: { text: "Yes" }, plus: { text: "Yes" } },
        { label: { text: "Notebooks" }, free: { text: "1" }, plus: { text: "Unlimited" } },
        {
          label: { text: "Your own decks" },
          free: { text: "1", note: "Starter decks are always free" },
          plus: { text: "Unlimited" },
        },
        {
          label: { text: "Imports", note: "PDF, Word, text or a link" },
          free: { text: "3 a month" },
          plus: { text: "100 a month" },
        },
        { label: { text: "PDF size" }, free: { text: "Up to 10 pages" }, plus: { text: "Up to 300 pages" } },
        {
          label: { text: "Images in notes" },
          free: { text: "About 100", note: "25 MB" },
          plus: { text: "About 10,000", note: "2 GB" },
        },
        { label: { text: "Export your words" }, free: { text: "Yes" }, plus: { text: "Yes" } },
      ] as { label: Cell; free: Cell; plus: Cell }[],
    },
    faq: {
      title: "Good to know",
      items: [
        {
          q: "What happens when I hit a limit?",
          a: "You can't add new things until you upgrade or make room. Everything you already have stays: you can still read, edit and review all of it.",
        },
        {
          q: "If I stop paying, do I lose my words?",
          a: "No. You go back to Free and keep every word, note and deck. You just can't add more above the free limits.",
        },
        {
          q: "How can I pay?",
          a: "Plus is a yearly subscription. Pay with card, PayPal, Apple Pay, Google Pay or Alipay. It renews each year until you cancel, and you can cancel anytime. In mainland China you can pay with Alipay or card, both for the yearly plan and for a one-year option that you pay once and that doesn't renew. Prices include tax.",
        },
        {
          q: "Why are all stories free?",
          a: "Because stories are how you learn, and that shouldn't sit behind a paywall. You pay for the tools, not the stories.",
        },
      ],
    },
    closing: {
      title: "Start with the stories.",
      sub: "No card needed. Upgrade when you want to bring your own material.",
      cta: "Sign up free",
    },
  },

  checkout: {
    metaTitle: "Checkout | Study Brew",
    plusBadge: "Plus",
    closedTitle: "Checkout closed",
    closedBody: "You haven't been charged.",
    tryAgain: "Try again",
    backToPricing: "Back to pricing",
    errorTitle: "Checkout didn't load",
    errorBody: "Please try again in a moment.",
    chooseTitle: "Choose how to pay",
    yearlyPlan: "Yearly plan · ¥98, renews each year",
    oneYear: "1 year · ¥98, pay once, no renewal",
    payNote: "Pay with Alipay or card at the next step.",
    openingTitle: "Opening checkout…",
    openingBody: "This takes a few seconds.",
  },

  audience: {
    /** "Who it's for / {eyebrow}" above each audience page's title. */
    whoItsFor: "Who it's for / {eyebrow}",
    makerByline: "Maker of Study Brew",
    otherTitle: "Also made for",
    seeMore: "See more →",
  },

  china: {
    metaTitle: "English Learning App That Works in China | Study Brew",
    metaDescription:
      "An English learning app that works in mainland China without a VPN. Sign up with QQ Mail or 163, pay with Alipay, and listen to stories on 小宇宙.",
    eyebrow: "Learners in mainland China",
    title: "Learn English in China. No VPN.",
    lead: "Study Brew loads in mainland China, takes QQ Mail and 163 sign-ups, and lets you pay with Alipay. Nothing to set up first.",
    seePricing: "See prices in ¥",
    check: {
      title: "Tested from mainland China",
      rows: [
        "Site loads without a VPN",
        "Sign up with QQ Mail or 163",
        "Stories play on the site",
        "Tap a word, see the meaning",
        "Pay with Alipay",
      ],
      footnote: "Listen on 小宇宙 too.",
      passed: "All passed",
      checking: "Checking",
    },
    quote: {
      quote:
        "Too many learning apps don't open in China, or can't take your payment. I wanted Study Brew to work there from day one, so it was tested in mainland China with QQ Mail and Alipay before launch.",
      title: "Made to work behind the firewall.",
      points: [
        { lead: "No VPN needed.", rest: "The site, the app and the audio load directly." },
        { lead: "Your email works.", rest: "QQ Mail, 163 or any other address." },
        { lead: "Audio without Spotify.", rest: "Play stories on the site, or on 小宇宙." },
      ],
    },
    benefits: {
      title: "What changes for you.",
      items: [
        { word: "No VPN", title: "Open it and start", body: "No extra app to switch on before you study." },
        { word: "¥98", title: "A price in yuan", body: "Plus is ¥98 a year. No exchange rate surprises." },
        { word: "Alipay", title: "Pay the usual way", body: "Alipay or card at checkout." },
        {
          word: "Your choice",
          title: "Renew or pay once",
          body: "Pick a yearly plan that renews, or one year with no renewal.",
        },
        { word: "小宇宙", title: "Listen where you already listen", body: "Every story is also on 小宇宙." },
        { word: "Free", title: "Start without paying", body: "Every story is free, plus 100 saved words." },
      ],
    },
    compare: {
      title: "Many apps vs Study Brew in China.",
      usual: "Many learning apps",
      ours: "Study Brew",
      rows: [
        { label: "Opening the app", usual: "Needs a VPN", ours: "Works without one" },
        { label: "Signing up", usual: "Google or Apple only", ours: "QQ Mail, 163 or any email" },
        { label: "Paying", usual: "Foreign card only", ours: "Alipay or card" },
        { label: "Price", usual: "Shown in dollars", ours: "¥98 a year" },
        { label: "Listening", usual: "Spotify or YouTube", ours: "On the site and on 小宇宙" },
      ],
    },
    faq: {
      title: "Questions from learners in China.",
      items: [
        { q: "Do I need a VPN?", a: "No. Study Brew was tested from mainland China without one." },
        { q: "Can I pay with WeChat Pay?", a: "Not right now. You can pay with Alipay or a card." },
        {
          q: "What's the difference between the yearly plan and 1 year?",
          a: "Both cost ¥98. The yearly plan renews each year. 1 year is paid once and doesn't renew.",
        },
        {
          q: "Is Study Brew in Chinese?",
          a: "The main pages of the website are in Simplified Chinese: tap 中 in the menu to switch. The app, the stories and the help pages are still in English for now. A Chinese app and Chinese word meanings are on the roadmap.",
          link: { href: "/roadmap", label: "the roadmap" },
        },
        { q: "Can I listen without Spotify?", a: "Yes. Play every story on the site, or on 小宇宙." },
      ] as FaqItem[],
    },
    cta: { title: "Your English, without the VPN.", sub: "Free to start. Pay with Alipay when you're ready." },
  },

  about: {
    metaTitle: "About Us | Study Brew",
    metaDescription:
      "Pieter Borremans is the creator of Study Brew, a language-learning app for English learners at B1-B2 level.",
    eyebrow: "About Study Brew",
    title: "One app for the words you learn.",
    lead: "I was learning Traditional Chinese with a dictionary app, a flashcard app and a notes app. ",
    leadStrong: "Study Brew puts all three in one place.",
    listen: "Listen to a story",
    maker: "The maker",
    makerLine: "Pieter Borremans · Maker of Study Brew",
    imageAlt: "Pieter Borremans",
    facts: [
      { label: "Born in", value: "Indonesia" },
      { label: "Raised in", value: "Belgium" },
      { label: "Has lived in", value: "San Francisco, Shenzhen and London" },
      { label: "Lives in", value: "Taichung" },
    ],
    letter1:
      "I'm Pieter. I live in Taichung, where I'm learning Traditional Chinese, and I've spent years switching between languages.",
    letter2:
      "When I studied, I used a dictionary app to look words up, a flashcard app to review them and a notes app to write things down. ",
    letter2Strong: "Half the time I looked up a word I had already saved weeks before.",
    letter3:
      "So I started building something for myself: tap a word while you read, save it with a meaning that fits, and find it again in your notes and your review. It slowly turned into Study Brew.",
    quote:
      "I know what it feels like to understand almost everything, but still need that extra structure to make it stick.",
    quoteByline: "Maker of Study Brew",
    started: "It started with stories",
    story1: "Study Brew began as a simple podcast: slow English ",
    storyLink: "bedtime stories",
    story1After: " for B1-B2 learners. Over time it grew into more shows, short reads and an app.",
    story2:
      "I still record every story myself. I'm not a native speaker, so the pace is slow and clear, the way a learner speaks.",
    story3: "You can listen, read along, and tap any word you don't know.",
    promisesTitle: "What I promise",
    promises: [
      { title: "The stories stay free.", line: "Every story, every read and the practice games." },
      { title: "Every story is voiced by a person.", line: "I record them myself. No AI voices." },
      { title: "Independent.", line: "No investors, no ads and no data to sell." },
    ],
    charactersTitle: "The characters in the stories",
    charactersText: "Anna, Daniel, Lisa, Luna, Princess Maja, Caspian, Sara, Lucy and Tom. I give a voice to all of them.",
    ctaTitle: "Try it with a story.",
    ctaText: "Free to start. Tap a word, save it, review it later.",
    browseStories: "Browse stories",
    sayHi: "Say hi",
    sayHiText: "Questions, feedback, or just want to say hi: this inbox is read by a real person.",
    getInTouch: "Get in touch",
    footerPrefix: "Study Brew is part of ",
  },

  roadmap: {
    metaTitle: "Roadmap | Study Brew",
    metaDescription:
      "The public Study Brew roadmap: what's being built right now, what's coming next, what's already live in the app, and ideas for someday.",
    updated: "Public roadmap, updated {date}",
    title1: "Brewed in",
    title2: "the open.",
    lead:
      "A note-taking app for language learners. Every feature moves from the shelf to your cup. Here's where each one is right now.",
    legend: [
      ["served", "Served"],
      ["brewing", "Brewing"],
      ["next", "Next pour"],
      ["someday", "Someday"],
    ] as [string, string][],
    cupLabel: "Road to beta",
    cupAria: "Road to beta: {done} of {total} milestones done",
    cupCaption: "{done} of {total} beta milestones done",
    count: "{n} items",
    buildLog: "Build log ↗",
    steps: "{done} of {total} steps",
    ctaTitle: "Brew along with us.",
    ctaText:
      "Study Brew is in Beta. Sign up free, use it while we build, and see every new feature first.",
  },

  contact: {
    metaTitle: "Contact | Study Brew",
    metaDescription: "Questions, feedback, or just want to say hi: get in touch with the Study Brew team.",
    eyebrow: "Get in touch",
    title: "Say hello.",
    lead: "No forms, no bots. Just an inbox with a real human on the other end.",
    emailLabel: "Email",
    emailNote: "Questions, feedback, or just want to say hi: this inbox is read by a real person.",
  },
};

export type Dict = typeof en;
