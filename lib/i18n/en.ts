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
    tryDemo: "Try the demo",
  },

  /** Passed to the client-side nav through LocaleProvider. */
  nav: {
    logoAlt: "Study Brew logo",
    beta: "Beta",
    betaTitle: "Study Brew is in beta",
    product: "Product",
    audience: "Who it's for",
    stories: "Stories",
    topics: "Topics",
    practice: "Practice",
    pricing: "Pricing",
    roadmap: "Roadmap",
    help: "Help",
    contact: "Contact",
    logIn: "Log in",
    signUpFree: "Sign up",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    viewAllFeatures: "View all features →",
    soon: "Soon",
    inDevelopment: "In development",
    language: "Language",
    practiceItems: {
      wordGame: { label: "Word game", sub: "Find the missing word" },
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

  // The cookie banner and the cookie settings (components/CookieCard.tsx). The title is also the footer link.
  consent: {
    banner: "We use essential cookies to keep the site running, plus optional analytics to see which pages help people. Want to allow analytics?",
    policy: "Cookie Policy",
    accept: "Accept all",
    reject: "Reject optional",
    settings: "Settings",
    title: "Cookie settings",
    essential: "Essential",
    essentialBody: "Keep the site running and remember your language.",
    alwaysOn: "Always on",
    analytics: "Analytics",
    analyticsBody: "Show us which pages people visit.",
    save: "Save settings",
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
      "Tap a word, see what it means",
      "Works on your phone, no download needed",
      "Sign up with Gmail or any other email",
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
        join: "Join",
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
      billed: "No card needed",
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
      badge: "In development",
      tagline: "For private tutors who teach one-on-one. We're building it now.",
      sub: "Join the waitlist and we'll email you when it opens.",
      join: "Join",
      features: [
        { text: "A private folder for each student" },
        { text: "Lesson notes your student sees live during the call" },
        { text: "Words you highlight go into your student's review" },
        { text: "Private notes only you can see" },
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
    yearlyPlan: "Yearly plan · {cnyYearly}, renews each year",
    oneYear: "1 year · {cnyYearly}, pay once, no renewal",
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
        { word: "{cnyYearly}", title: "A price in yuan", body: "Plus is {cnyYearly} a year. No exchange rate surprises." },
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
        { label: "Price", usual: "Shown in dollars", ours: "{cnyYearly} a year" },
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
          a: "Both cost {cnyYearly}. The yearly plan renews each year. 1 year is paid once and doesn't renew.",
        },
        {
          q: "Is Study Brew in Chinese?",
          a: "Yes. The website and the app are both in Simplified and Traditional Chinese. Switch with the language button in the menu. When you tap a word, you see its Chinese meaning too. The stories stay in English. See what's next on the roadmap.",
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
    lead: "I was learning Traditional Chinese with a dictionary app, a flashcard app and a notes app.",
    leadStrong: "Study Brew puts all three in one place.",
    listen: "Listen to a story",
    maker: "The maker",
    makerLine: "Pieter · Maker of Study Brew",
    imageAlt: "Pieter",
    facts: [
      { label: "Born in", value: "Indonesia" },
      { label: "Raised in", value: "Belgium" },
      { label: "Has lived in", value: "San Francisco, Shenzhen and London" },
      { label: "Lives in", value: "Taichung" },
    ],
    letter1:
      "I'm Pieter. I live in Taichung, where I'm learning Traditional Chinese, and I've spent years switching between languages.",
    letter2:
      "When I studied, I used a dictionary app to look words up, a flashcard app to review them and a notes app to write things down.",
    letter2Strong: "Half the time I looked up a word I had already saved weeks before.",
    letter3:
      "So I started building something for myself: tap a word while you read, save it with a meaning that fits, and find it again in your notes and your review. It slowly turned into Study Brew.",
    quote:
      "I know what it feels like to understand almost everything, but still need that extra structure to make it stick.",
    quoteByline: "Maker of Study Brew",
    started: "It started with stories",
    story1: "Study Brew began as a simple podcast: slow English",
    storyLink: "bedtime stories",
    story1After: "for B1-B2 learners. Over time it grew into more shows, short reads and an app.",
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
    footerPrefix: "Study Brew is part of",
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
    audiencePages: {
    "learners": {
      "metaTitle": "For English Learners | Study Brew",
      "metaDescription": "Stop switching between a dictionary, notes, flashcards and podcasts. Study Brew puts reading, meanings, saved words and review in one place. Built by a learner.",
      "mergeApps": "Four apps",
      "mergeNotebook": "One notebook",
      "eyebrow": "Learners worldwide",
      "title": "Stop switching apps to learn English.",
      "lead": "A dictionary here, notes there, flashcards somewhere else. Study Brew puts reading, meanings, saved words and review in one place.",
      "apps": [
        {
          "name": "Dictionary app",
          "line": "Copy, switch, paste, look up"
        },
        {
          "name": "Notes app",
          "line": "A word list you never open"
        },
        {
          "name": "Flashcard app",
          "line": "Type every card by hand"
        },
        {
          "name": "Podcast app",
          "line": "Audio with no text to check"
        }
      ],
      "rows": [
        {
          "text": "Tap a word, the meaning shows under it",
          "tag": "no switching"
        },
        {
          "text": "Save it with one more tap",
          "tag": "no copying"
        },
        {
          "text": "Its flashcard is made for you",
          "tag": "no typing"
        },
        {
          "text": "Stories with audio and text together",
          "tag": "no guessing"
        }
      ],
      "quote": "I learned English as a second language. I had a dictionary app, a notes app and a flashcard app, and I still forgot most new words within a week. So I put all three in one app.",
      "quoteTitle": "Built by a learner, not a language school.",
      "points": [
        {
          "lead": "Every story is recorded by a non-native speaker.",
          "rest": "The pace is slow and clear, the way a learner speaks."
        },
        {
          "lead": "Real voices, nothing generated live.",
          "rest": "Every story is recorded by a person, and meanings are never made up on the spot."
        },
        {
          "lead": "Independent, no investors.",
          "rest": "No ads to show you and no data to sell."
        }
      ],
      "benefitsTitle": "What you get out of it.",
      "benefits": [
        {
          "word": "Less time",
          "title": "Look up words without leaving the text",
          "body": "No more copying a word into another app and losing your place."
        },
        {
          "word": "More words",
          "title": "Keep what you look up",
          "body": "Saved words come back in a short daily review, right before you forget them."
        },
        {
          "word": "Your texts",
          "title": "Learn from what you already read",
          "body": "Bring in articles, PDFs and emails. Your own reading becomes your lesson."
        },
        {
          "word": "One price",
          "title": "{plusYearly} a year for Plus",
          "body": "About {plusMonthly} a month for everything. Free to start, no card needed."
        },
        {
          "word": "Any email",
          "title": "Sign up from anywhere",
          "body": "Gmail, Outlook or your own domain."
        },
        {
          "word": "Any way to pay",
          "title": "Pay the way you already do",
          "body": "Pay safely online."
        }
      ],
      "compareTitle": "Four apps, or one.",
      "compareHeaders": {
        "usual": "The usual way",
        "ours": "With Study Brew"
      },
      "compareRows": [
        {
          "label": "Look up a word",
          "usual": "Copy it, open a dictionary app, paste",
          "ours": "Tap it"
        },
        {
          "label": "Keep the word",
          "usual": "Write it in a notes app",
          "ours": "Tap Save"
        },
        {
          "label": "Make a flashcard",
          "usual": "Type the word and meaning again",
          "ours": "Already done"
        },
        {
          "label": "Practise listening",
          "usual": "A podcast with no text",
          "ours": "Stories with audio and tappable text"
        },
        {
          "label": "Review",
          "usual": "When you remember to",
          "ours": "A few minutes a day, planned for you"
        }
      ],
      "faqTitle": "Questions learners ask.",
      "faq": [
        {
          "q": "Who makes Study Brew?",
          "a": "A solo maker who learned English as a second language, and who also records the stories. No language school, no investors."
        },
        {
          "q": "Is it free?",
          "a": "Yes. Every story is free, and you can save up to 100 words. Plus adds unlimited words, notebooks and decks for {plusYearly} a year.",
          "link": {
            "href": "/pricing",
            "label": "Compare plans"
          }
        },
        {
          "q": "Can it replace my dictionary and flashcard apps?",
          "a": "For English, yes. You look up, save and review in the same place, and you can export your words to CSV or Excel anytime."
        },
        {
          "q": "What level is it for?",
          "a": "Stories are mostly B1–B2, with some A1–A2. Notes and import work at any level, since you bring your own texts."
        },
        {
          "q": "Is there AI in the app?",
          "a": "Every story is recorded by a person, not an AI voice. Meanings are never made up on the spot."
        }
      ],
      "ctaTitle": "One app for the English you meet.",
      "ctaSub": "Free to start, from anywhere."
    },
    "parents": {
      "metaTitle": "English Stories for Kids | Study Brew",
      "metaDescription": "Short, slow English stories for kids at A1–A2 level, with audio. No ads and no autoplay. Free to listen.",
      "eyebrow": "Parents",
      "title": "Short English stories for little listeners.",
      "lead": "Calm stories in simple English, read slowly and clearly. Press play at bedtime, in the car or over breakfast.",
      "listen": "Listen to a story",
      "player": {
        "title": "Lucy and the Windy Day",
        "meta": "A1–A2 · about 4 min",
        "chips": [
          "No ads",
          "No autoplay",
          "Audio only"
        ]
      },
      "quote": "Kids learn a language by hearing it again and again. These stories are short, slow and kind, so a parent can press play and know exactly what their child is hearing.",
      "quoteTitle": "Stories you can trust at bedtime.",
      "points": [
        {
          "lead": "Read by a person.",
          "rest": "A calm, clear voice. No AI voice."
        },
        {
          "lead": "Simple English.",
          "rest": "A1–A2 words and short sentences."
        },
        {
          "lead": "Nothing in between.",
          "rest": "No ads, no autoplay, no next video."
        }
      ],
      "benefitsTitle": "Why parents press play.",
      "benefits": [
        {
          "word": "4 minutes",
          "title": "Short enough for bedtime",
          "body": "One story, then lights out."
        },
        {
          "word": "A1–A2",
          "title": "Easy to follow",
          "body": "Simple words kids can catch."
        },
        {
          "word": "Same friends",
          "title": "Characters kids know",
          "body": "Sara, Lucy, Tom and Ben come back in every story."
        },
        {
          "word": "No screen",
          "title": "Audio first",
          "body": "Listen without a video to stare at."
        },
        {
          "word": "Free",
          "title": "Every story",
          "body": "No account needed to listen."
        },
        {
          "word": "Anywhere",
          "title": "Your podcast app",
          "body": "Also on Spotify and Apple."
        }
      ],
      "compareTitle": "Kids' videos vs a Study Brew story.",
      "compareHeaders": {
        "usual": "Many kids' videos",
        "ours": "Study Brew"
      },
      "compareRows": [
        {
          "label": "In between",
          "usual": "Ads",
          "ours": "Nothing"
        },
        {
          "label": "When it ends",
          "usual": "The next video starts",
          "ours": "It stops"
        },
        {
          "label": "Speed",
          "usual": "Fast and loud",
          "ours": "Slow and clear"
        },
        {
          "label": "Screen",
          "usual": "Needed",
          "ours": "Not needed"
        }
      ],
      "faqTitle": "Questions parents ask.",
      "faq": [
        {
          "q": "What age are the stories for?",
          "a": "They're written at A1–A2 level, for kids starting English and for parents learning with them."
        },
        {
          "q": "Are the stories free?",
          "a": "Yes, every story is free."
        },
        {
          "q": "Who reads the stories?",
          "a": "A real person, not an AI voice. The pace is slow on purpose."
        },
        {
          "q": "Where can we listen?",
          "a": "On this site, and on Spotify and Apple."
        },
        {
          "q": "Can I learn English with my child?",
          "a": "Yes. Tap any word in the story text to see what it means."
        }
      ],
      "ctaTitle": "Tonight's story is ready.",
      "ctaSub": "Free, calm and short."
    },
    "students": {
      "metaTitle": "English Vocabulary App for Students | Study Brew",
      "metaDescription": "Import your course PDFs and class texts, tap the words you don't know, and review them before the test. One notebook per class.",
      "eyebrow": "Students",
      "title": "Your course texts, finally readable.",
      "lead": "Import the PDF your teacher sent, tap the words you don't know, and walk into the test already knowing them.",
      "secondary": {
        "href": "/product/notes-and-import",
        "label": "How import works"
      },
      "quote": "When I studied, my textbooks were full of words I didn't know. I looked them up, wrote them down and forgot them before the exam. Study Brew is the notebook I needed in class.",
      "quoteTitle": "Built for the night before the test, and every night before that.",
      "points": [
        {
          "lead": "Your own course material.",
          "rest": "PDFs, Word files and pasted text become notes."
        },
        {
          "lead": "One notebook per class.",
          "rest": "Folders with colours, and ⌘K to find anything."
        },
        {
          "lead": "Words that stick.",
          "rest": "A few minutes of review a day beats one long night."
        }
      ],
      "benefitsTitle": "Why students use it.",
      "benefits": [
        {
          "word": "300 pages",
          "title": "Big course PDFs",
          "body": "Plus imports PDFs up to 300 pages. Pick a page range or split by chapter."
        },
        {
          "word": "Per class",
          "title": "Notebooks for each subject",
          "body": "Keep science, history and reading apart."
        },
        {
          "word": "Less cramming",
          "title": "Short daily review",
          "body": "Words come back right before you'd forget them."
        },
        {
          "word": "Export",
          "title": "Word lists to share",
          "body": "Export to CSV or Excel for a study group or a printout."
        },
        {
          "word": "⌘K",
          "title": "Find any note",
          "body": "Search every notebook in seconds."
        },
        {
          "word": "{plusYearly}",
          "title": "A year of Plus",
          "body": "Or stay on Free with 1 notebook and 100 words."
        }
      ],
      "compareTitle": "Studying the old way vs with Study Brew.",
      "compareHeaders": {
        "usual": "The old way",
        "ours": "With Study Brew"
      },
      "compareRows": [
        {
          "label": "Hard word in a PDF",
          "usual": "Highlight it and move on",
          "ours": "Tap it, read the meaning, save it"
        },
        {
          "label": "Vocabulary list",
          "usual": "A page in your notebook",
          "ours": "A list per class, built as you read"
        },
        {
          "label": "Before the test",
          "usual": "Cram the night before",
          "ours": "A few minutes a day, all term"
        },
        {
          "label": "Finding old notes",
          "usual": "Scroll through folders",
          "ours": "⌘K and type"
        }
      ],
      "faqTitle": "Questions students ask.",
      "faq": [
        {
          "q": "Can I import my course PDFs?",
          "a": "Yes. Free imports up to 10 pages at a time, Plus up to 300. You can pick a page range or split by chapter."
        },
        {
          "q": "Does it help with IELTS or TOEFL reading?",
          "a": "You can import practice texts and learn their words. Study Brew isn't an official test course."
        },
        {
          "q": "Can I share my words with classmates?",
          "a": "Export your words to CSV or Excel and share the file."
        },
        {
          "q": "How many imports do I get?",
          "a": "3 a month on Free, 100 a month on Plus."
        },
        {
          "q": "Will my notes stay private?",
          "a": "Yes. Your notes are only visible to you."
        }
      ],
      "ctaTitle": "Read the chapter. Keep the words.",
      "ctaSub": "Free for one notebook. Plus for the whole term."
    },
    "tutors": {
      "metaTitle": "English Tutor Tools | Study Brew",
      "metaDescription": "A tutor plan is in development at Study Brew: a private folder for each student, and lesson words that go straight into their review. Join the waitlist.",
      "eyebrow": "Tutors",
      "title": "Your lesson words, in every student's review.",
      "statusLabel": "In development",
      "lead": "Study Brew for tutors gives you a private folder for each student. We're building it now.",
      "joinWaitlist": "Join the waitlist",
      "previewLabel": "Preview of the tutor plan",
      "previewNote": "Preview, not live yet",
      "quote": "As a learner, my best lessons came from tutors who knew which words I kept forgetting. The tutor plan is built so those words don't stay in the lesson.",
      "quoteTitle": "Built with tutors, not just for them.",
      "points": [
        {
          "lead": "A private folder.",
          "rest": "One for each student, for your lessons together."
        },
        {
          "lead": "Lesson words to review.",
          "rest": "The words from each lesson go into that student's daily review."
        },
        {
          "lead": "Early access.",
          "rest": "Waitlist members try it first and help shape it."
        }
      ],
      "benefitsTitle": "What the tutor plan brings.",
      "benefitsLabel": "In development",
      "benefits": [
        {
          "word": "Private",
          "title": "A folder for each student",
          "body": "One private place for your lessons together. Only you and that student can open it."
        },
        {
          "word": "Live",
          "title": "Notes they see live",
          "body": "Write during the call, and your student follows along on their own screen."
        },
        {
          "word": "Lesson words",
          "title": "Straight into their review",
          "body": "Highlight a word in the lesson, and it's ready for your student to review the next day."
        },
        {
          "word": "Only you",
          "title": "Your own private notes",
          "body": "Every note stays private until you share it."
        }
      ],
      "compareTitle": "After the lesson, today vs soon.",
      "compareHeaders": {
        "usual": "Today",
        "ours": "With the tutor plan"
      },
      "compareRows": [
        {
          "label": "Sharing words",
          "usual": "A list sent by chat",
          "ours": "Highlighted in the lesson, saved to their review"
        },
        {
          "label": "Lesson notes",
          "usual": "Documents and links in different places",
          "ours": "One folder for each student"
        },
        {
          "label": "Practice between lessons",
          "usual": "Up to the student",
          "ours": "A short daily review"
        }
      ],
      "faqTitle": "Questions tutors ask.",
      "faq": [
        {
          "q": "When does the tutor plan open?",
          "a": "It's being built now. Waitlist members hear first."
        },
        {
          "q": "How much will it cost?",
          "a": "The price isn't set yet."
        },
        {
          "q": "Can my students use Study Brew now?",
          "a": "Yes. They can sign up free today, and every story is free."
        },
        {
          "q": "Can I use the stories in class?",
          "a": "Yes. Every story is free to play in a lesson."
        }
      ],
      "bottomTitle": "Be first in line.",
      "bottomText": "One email when it opens. Nothing else.",
      "ctaTitle": "Teach the words. Let them stick.",
      "ctaSub": "Your students can start free today."
    }
  },
  "charactersPage": {
      "metaTitle": "Characters | Study Brew",
      "metaDescription": "Meet the characters of the Study Brew audio stories: the people you'll follow through everyday, bedtime and Story Valley stories for English learners.",
      "back": "← Stories",
      "eyebrow": "Characters",
      "title1": "Meet the",
      "title2": "characters.",
      "lead": "The people you'll follow through every story, from Anna's travels and Luna's bedtime trips to Sara's garden.",
      "countOne": "character",
      "countOther": "characters",
      "showTaglines": {
        "study": "Everyday stories",
        "story": "Bedtime stories",
        "kids": "English stories for kids",
        "why": "Everyday why questions"
      },
      "roles": {
        "anna": "The Curious Traveller",
        "daniel": "The Quiet Problem-Solver",
        "lisa": "The New Starter",
        "chloe": "The Student Abroad",
        "luna": "The Wandering Cat",
        "princess-maja": "The Hopeful Princess",
        "caspian": "The Young Wizard",
        "elowen": "The Star Helper",
        "marco": "The Friendly Neighbour",
        "sara": "The Curious Girl",
        "lucy": "The Little Orange Cat",
        "tom": "The Little Builder",
        "ben": "The Little Baker"
      },
      "comingSoon": "Coming soon"
    },
    "storyPage": {
    "notFoundTitle": "Story Not Found | Study Brew",
    "metaSuffix": "| Study Brew",
    "defaultDescription": "A short, calm audio story for B1–B2 English learners.",
    "backFallback": "Stories",
    "wordsHeading": "Before you listen: {n} {label} to know",
    "wordOne": "word",
    "wordOther": "words",
    "tapAny": "Tap any word to see what it means",
    "endTitle": "Keep the words from this story",
    "endBody": "Save words as you read, see them again in a short daily review, and take notes on anything you read in English. Free to start.",
    "moreWith": "More with {name}",
    "moreFrom": "More from {name}",
    "min": "{n} min",
    "listenTitle": "Listen to this story",
    "playHere": "▶ Play here",
    "where": "Where to listen",
    "choose": "Choose where to listen.",
    "opensNewTab": " (opens in a new tab)",
    "audioError": "Couldn't load the audio. Press play to try again.",
    "loading": "Loading audio…",
    "loadingAria": "Loading audio",
    "play": "Play",
    "pause": "Pause",
    "back10": "Back 10 seconds",
    "forward10": "Forward 10 seconds",
    "progress": "Progress",
    "speed": "Speed",
    "storyPlayer": "Story player",
    "storyPlayerCompact": "Story player (compact)",
    "quizEyebrow": "Finished? One quick question",
    "quizRight": "That's right. Nice listening!",
    "quizWrong": "Not quite. The right answer is in green.",
    "meaningOf": "Meaning of {word}",
    "loadingShort": "Loading…",
    "noMeaning": "No meaning found for this word.",
    "saved": "✓ Saved",
    "saveWord": "+ Save word",
    "close": "Close",
    "yourWords": "Your words from this story",
    "emptyWords": "Tap any word in the story, then save the ones you want to remember.",
    "notKept": "Not kept yet.",
    "signUpKeep": "Sign up free to keep them.",
    "signupsSoon": "Sign-ups open soon.",
    "saveTitle": "Save this word",
    "signupBody": "Sign up free to keep the words you save. They come back in a short daily review, so you really remember them.",
    "signupSoonBody": "Sign-ups open soon. See what we're building.",
    "tick1": "Save words from every story and read",
    "tick2": "A daily review that takes 4 minutes",
    "tick3": "Notes for anything you read in English",
    "already": "Already have an account?",
    "login": "Log in",
    "alsoOn": "Also on",
    "oneOff": "One-off",
    "listenLabel": "🎧 Listen"
  },
    "characterPage": {
    "back": "← All characters",
    "startHere": "Start here · Episode 1",
  "startHereSection": "Start here",
    "listenRead": "▶ Listen & read",
    "readAlongTitle": "Read along with {name}.",
    "readAlongBody": "Every story has its full text and 3 words to know. In the app, every word you tap goes to your notes.",
    "moreCharacters": "More {show} characters",
    "allCharacters": "All characters →",
    "browseAll": "Browse all stories",
    "startWith": "▶ Start with {possessive} first story",
    "story": "story",
    "stories": "stories",
    "level": "level",
    "minEach": "min each",
    "sort": "Sort stories",
    "newest": "Newest",
    "fromStart": "From the start",
    "allWith": "All stories with {name}",
    "comingSoon": "Coming soon",
    "soon": "Soon",
    "season": "Season {n}"
  },
    "characterDetails": {
    "anna": {
      "role": "The Curious Traveller",
      "bio": "Anna is a 28-year-old freelance photographer who is always exploring new places. She notices small details other people miss, and she is never afraid to ask questions or start a conversation with a stranger.",
      "tags": [
        "28 years old",
        "Freelance photographer",
        "Curious"
      ]
    },
    "daniel": {
      "role": "The Quiet Problem-Solver",
      "bio": "Daniel is a 31-year-old developer who works from home with his cat Biscuit. He thinks before he speaks, likes routine, and finds calm, practical solutions to everyday problems.",
      "tags": [
        "31 years old",
        "Developer",
        "Works from home"
      ]
    },
    "lisa": {
      "role": "The New Starter",
      "bio": "Lisa is a 26-year-old marketing assistant who has just started at a small design studio. Before that, she worked in a bookshop for three years. She gets nervous before big moments, but she asks questions, learns fast and always finds her feet.",
      "tags": [
        "26 years old",
        "Marketing assistant",
        "New starter"
      ]
    },
    "chloe": {
      "role": "The Student Abroad",
      "bio": "Chloe is 23 and comes from Japan. She has just moved abroad to study for a year, and everything is new: the buses, the supermarket, the way people make small talk. She's quiet at first, but very curious. Her phone is full of photos of signs and menus she wants to understand. Her stories are about the small, brave moments of life in a new country: opening a bank account, finding a flatmate, and saying yes to a party when she'd rather stay home.",
      "tags": [
        "23 years old",
        "Year abroad",
        "From Japan"
      ],
      "comingSoonLabel": "Joins in season 2, January 2027"
    },
    "marco": {
      "role": "The Friendly Neighbour",
      "bio": "Marco is a 28-year-old community worker who is always cooking for others. He knows everyone on his street by name, and his door is never really closed.",
      "tags": [
        "28 years old",
        "Community worker",
        "Always cooking"
      ],
      "comingSoonLabel": "Joins in season 2, January 2027"
    },
    "luna": {
      "role": "The Wandering Cat",
      "bio": "Luna is a cat who travels with a worn notebook and her favourite scarf. She turns up in the most unexpected places, and somehow always finds her way into someone else's story.",
      "tags": [
        "Wandering",
        "Notebook",
        "Favourite scarf"
      ]
    },
    "princess-maja": {
      "role": "The Hopeful Princess",
      "bio": "Princess Maja lives in a world of wooden furniture and old stone walls, but her heart is set on something bigger than the life she was born into. She writes, she waits, and she is braver than she looks.",
      "tags": [
        "Princess",
        "Bedtime Stories",
        "Hopeful"
      ]
    },
    "caspian": {
      "role": "The Young Wizard",
      "bio": "Caspian is a young wizard in a green coat. He lives in a tall tower above a quiet village. He is curious and kind, and he loves to help. His magic is strong, but he is still learning, and sometimes a spell goes a little wrong. At night, he helps anyone who needs him, from a lost cloud to a little dragon who is afraid of the dark. His tower is the closest place to the sky, so he often meets Elowen, the Star Helper.",
      "tags": [
        "Curiosity",
        "Kindness",
        "Learning magic",
        "Helping others",
        "Small discoveries"
      ],
      "metaDescription": "Meet Caspian, a kind young wizard who is still learning his magic. Calm B1–B2 English bedtime stories from Story Brew."
    },
    "elowen": {
      "role": "The Star Helper",
      "bio": "Elowen is a girl who could not sleep. One night, a little gold star came to her window and took her to a quiet meadow in the sky, where the stars live. Now she is a Star Helper. When a star needs her, the little star comes to her window again. She lives in a magic valley, and she often crosses paths with Caspian, the young wizard in the tower. Her stories are calm night adventures about kindness, small wishes and happy memories.",
      "tags": [
        "Night sky",
        "Kindness",
        "Quiet courage",
        "Small wishes",
        "Happy memories"
      ],
      "metaDescription": "Meet Elowen, a dreamy girl who helps the stars at night. Calm B1–B2 English bedtime stories from Story Brew."
    }
  },
    "storyValleyPage": {
    "metaSuffix": "| Story Valley | Study Brew",
    "notFound": "Story Not Found | Study Brew",
    "defaultDescription": "A simple A1-A2 English story for kids, read aloud by a non-native speaker. No AI voices.",
    "back": "Story Valley",
    "grownTitle": "For grown-ups.",
    "grownBody": "This page uses no analytics, no tracking cookies and no ads, and children never need an account. Learning English yourself?",
    "grownLink": "Study Brew",
    "grownAfter": "helps you keep the words.",
    "coffee": "Like the stories?",
    "coffeeLink": "Buy us a coffee on Ko-fi.",
    "more": "More from Story Valley",
    "moreWith": "More with {name}"
  },
  "topics": {
    "metaTitle": "English Listening Practice for Learners | Study Brew",
    "metaDescription": "Five English listening shows from A2 to B2, recorded by a real person. No AI voices. Tap any word to see what it means.",
    "eyebrow": "Listening practice",
    "title": "Real English, recorded by me.",
    "lead": "Five shows from A2 to B2. No AI voices and no actors, just me talking at a natural pace. Tap any word to see what it means and keep the ones you want.",
    "switchStories": "Stories",
    "switchTopics": "Topics",
    "photoCaption": "Hi, it's me",
    "photoAlt": "Portrait",
    "note": "I'm not a native speaker either. I was born in Indonesia, grew up in Belgium and have lived in Shenzhen and London. I record every episode myself, so what you hear is a real person speaking clear English. I don't polish every recording. A cough or a slip-up stays in, because that is what real speaking sounds like.",
    "tags": [
      "Human voice",
      "No AI",
      "Not over-edited"
    ],
    "showsTitle": "The shows",
    "availableSoon": "Available soon",
    "listenNow": "Listen now",
    "shows": {
      "echoRoom": {
        "name": "Echo Room",
        "description": "Ordinary life, talked through at a natural pace.",
        "length": "About 6 minutes"
      },
      "xVsY": {
        "name": "X vs Y",
        "description": "Two things compared, like Tetris and today's games.",
        "length": "2 to 3 minutes"
      },
      "goodMorning": {
        "name": "Good Morning with Pieter",
        "description": "A few minutes to start your day.",
        "length": "2 to 3 minutes"
      },
      "stupidHit": {
        "name": "Stupid Hit",
        "description": "The story of a stupid hit, and whether it survived.",
        "length": "4 to 5 minutes"
      },
      "newA2": {
        "name": "New A2 show",
        "description": "More easy listening. Name still to come.",
        "length": ""
      }
    }
  },
  "echoRoomPage": {
    "metaTitle": "Echo Room: B2 English Listening Practice | Study Brew",
    "metaDescription": "Echo Room is a B2 English listening show: ordinary life, talked through at a natural pace by a real person. Read along and tap any word to see what it means.",
    "back": "Topics",
    "eyebrow": "B2 listening show",
    "title": "Echo Room",
    "lead": "Ordinary life, talked through at a natural pace. One voice, no script and no characters. Listen, read along and tap any word to see what it means.",
    "episodesTitle": "Episodes",
    "comingSoonTitle": "First episodes coming soon",
    "comingSoonBody": "New episodes appear here as soon as they are out.",
    "min": "{n} min",
    "episodeNotFound": "Episode Not Found | Study Brew",
    "episodeMetaSuffix": " | Echo Room | Study Brew",
    "episodeDescription": "A B2 English listening episode from Echo Room, recorded by a real person. Read along and tap any word to see what it means.",
    "backToShow": "Echo Room",
    "more": "More from Echo Room"
  },
  "storiesHub": {
    "metaTitle": "Short English Stories for Learners | Study Brew",
    "metaDescription": "Short English stories read by a fellow learner, from A1 to B2. Listen, read along and keep the words you want to remember.",
    "eyebrow": "Stories for English learners",
    "titleLine1": "Short stories,",
    "titleLine2": "read by a fellow learner.",
    "intro": "English stories with characters you'll get to know, from easy A1 to confident B2. Read by a non-native speaker who learned English too, so you hear clear, real English, not AI voices. Listen, read along, and keep the words you want to remember.",
    "showsHeading": "Four shows",
    "notJustTitle": "Not just a podcast.",
    "notJustBody": "On Study Brew every story comes with its text, so you can read along and keep the words.",
    "strip": [
      { "title": "Listen", "text": "Play it here, at your own speed. No Spotify needed." },
      { "title": "Read along", "text": "The full text, with 3 words to know before you start." },
      { "title": "Keep the words", "text": "Tap a word to see what it means. In the app, it goes to your notes." }
    ],
    "meetTitle": "Meet the characters",
    "allCharacters": "All characters \u2192",
    "alsoOn": "Also on",
    "visitValley": "Visit Story Valley \u2192",
    "seeStories": "See stories \u2193",
    "newThisWeek": "New this week",
    "latestStory": "Latest story",
    "listenRead": "\u25b6 Listen & read",
    "moreWith": "More with {name}",
    "searchStories": "Search stories",
    "searchPlaceholder": "Title, character or word",
    "levelAria": "Level",
    "storiesAria": "Stories",
    "allLevels": "All levels",
    "allShows": "All shows",
    "noMatch": "No stories match. Try another word or filter.",
    "removeFilter": "Remove filter",
    "showMore": "Show more ({n} left)",
    "moreInApp": "More in the app",
    "moreInAppBody": "The full library, with every word you tap saved to your notes and a daily review.",
    "showCards": {
      "studyBrew": "Everyday stories, about 5 minutes. Daily life, travel and work.",
      "storyBrew": "Bedtime stories. Slow, calm English to fall asleep to.",
      "storyValley": "Easy stories to share with your child, with Sara, Lucy, Tom and Ben.",
      "simplyWhy": "One everyday \u201cwhy\u201d question in very easy English. About 3 minutes.",
      "simplyWhySoon": "Coming in 2027",
      "storyValleyNote": "\u25cf Played right here \u00b7 no tracking"
    },
    "categories": {
      "daily-life": "Daily life",
      "travel": "Travel",
      "career": "Career",
      "bedtime": "Bedtime",
      "fantasy": "Fantasy"
    }
  },
  "storyValleyHub": {
    "metaTitle": "Story Valley | Study Brew",
    "metaDescription": "Easy A1\u2013A2 English stories with Sara, Lucy, Tom and Ben, read by a non-native speaker who learned English too. Made to share with your child.",
    "back": "\u2190 All stories",
    "eyebrow": "Story Valley for Kids",
    "title": "Easy English stories to share with your child",
    "intro": "Short stories about Sara, Lucy, Tom and Ben, read slowly by a non-native speaker who learned English too. Listen together, and learn the words yourself along the way.",
    "playNewest": "\u25b6 Play the newest story",
    "howCta": "How it works",
    "alsoOn": "Also on",
    "whoTitle": "Who it's for",
    "whoIntro": "Made for kids to enjoy, and for grown-ups who are learning English.",
    "audiences": [
      { "title": "Parents learning English", "text": "Listen with your child. You both hear the same easy words, and you save the ones you want to keep." },
      { "title": "Beginners (A1\u2013A2)", "text": "Slow, clear English in short sentences. A gentle start before Study Brew and Story Brew." },
      { "title": "Teachers", "text": "A 3\u20134 minute story to start a class, with the key words ready to go over together." }
    ],
    "howTitle": "How it works",
    "steps": [
      { "title": "Listen together", "text": "Press play right on this page and listen with your child. No ads and no sign-up." },
      { "title": "Read along", "text": "Every story has its full text, so you can follow every word as you listen, and read it again later." },
      { "title": "Keep the words", "text": "Every story has its full text and words to know. With a Study Brew account, the words you save come back in a daily review." }
    ],
    "meetTitle": "Meet the characters",
    "everyone": "Everyone",
    "allCharacters": "All characters",
    "allBadge": "All",
    "comingSoon": "Coming soon",
    "episodeOne": "{n} episode",
    "episodeMany": "{n} episodes",
    "episodesWith": "Episodes with {name}",
    "allEpisodes": "All episodes",
    "noEpisodesActive": "{name}'s first stories are coming soon.",
    "noEpisodes": "No episodes yet.",
    "pageLine": "Page {page} of {last} \u00b7 {from}\u2013{to} of {count}",
    "prev": "\u2190 Previous",
    "next": "Next \u2192",
    "grownTitle": "For grown-ups.",
    "grownBody": "Story Valley is a Study Brew show for adults learning English with their kids. This page uses no analytics, no tracking cookies and no ads, and children never need an account.",
    "coffee": "Like the stories?",
    "coffeeLink": "Buy us a coffee on Ko-fi.",
    "castLine": {
      "sara": "6 years old. Loves her garden.",
      "lucy": "A small orange cat who explores.",
      "tom": "7 years old. Likes to fix things.",
      "ben": "6 years old. Helps at the bakery."
    }
  },
  "product": {
    "relatedFallback": "Goes well with",
    "hub": {
      "metaTitle": "Features | Study Brew",
      "metaDescription": "Everything in Study Brew: tap a word, the dictionary, notes and import, words and review, flashcards, and stories and reads.",
      "title": "Everything in Study Brew",
      "line": "Six tools for reading, saving and keeping English words.",
      "learnMore": "Learn more \u2192",
      "ctaTitle": "Start with one word.",
      "ctaSub": "Free to start."
    },
    "dictionary": {
      "metaTitle": "Dictionary | Study Brew",
      "metaDescription": "Study Brew's own dictionary, shaped by learners: a Simple and an Advanced meaning for every word, and the meanings learners pick most are shown first. Nothing is generated live.",
      "eyebrow": "Dictionary",
      "title": "A dictionary shaped by learners.",
      "lead": "Study Brew is building its own dictionary. Meanings are never made up on the spot, and the ones learners pick most move to the top.",
      "secondary": "Try the example",
      "tags": ["Simple and Advanced meanings", "Learners pick what comes first", "Our story words first"],
      "demoLabel": "Pick the meaning that fits",
      "demoNote": "Example, not live data",
      "stepsTitle": "How a meaning moves up.",
      "steps": [
        { "title": "Save a word", "body": "It is saved with a meaning, Simple or Advanced, whichever you chose in Settings." },
        { "title": "Change the meaning", "body": "Not the right one? Open Change meaning and pick the one that fits. Your word keeps your pick." },
        { "title": "Favourites move up", "body": "When a meaning is picked most often, the next learner who looks up that word sees it first. We check once a day." }
      ],
      "orderTitle": "Our own meanings come first.",
      "orderText": "Every story and read has words to know, each with one of Study Brew's own meanings. You see those first, in Simple and in Advanced. Every new story adds more, and a word nobody has looked up before is found once and kept for the next learner.",
      "simpleTitle": "Simple or Advanced.",
      "simpleSub": "Simple is the default. Switch in Settings, under Definitions. It applies to the new words you save.",
      "specTitle": "At a glance.",
      "specRows": [
        { "label": "Meaning levels", "value": "Simple (default) and Advanced" },
        { "label": "Switch in", "value": "Settings, under Definitions" },
        { "label": "Order shown", "value": "Study Brew meanings, then Simple, then Advanced" },
        { "label": "Change a saved word", "value": "In notes, stories, reads and your word list" },
        { "label": "Learner favourites", "value": "Checked once a day" },
        { "label": "Our own meanings", "value": "Study Brew's own meanings, for the words in our stories and reads" },
        { "label": "Generated live", "value": "Nothing. Meanings are never made up on the spot." }
      ],
      "specNoteBefore": "The sources are listed on the",
      "specNoteLink": "Credits page",
      "relatedTitle": "Where you will see it.",
      "ctaTitle": "Help it get the word right.",
      "ctaSub": "Free to start. Pick the meaning that fits."
    },
    "flashcards": {
      "metaTitle": "Flashcards | Study Brew",
      "metaDescription": "Make your own English flashcard decks or start with ready-made ones. Study a deck anytime and export it to CSV or Excel.",
      "eyebrow": "Flashcards",
      "title": "Decks for what you're learning right now.",
      "lead": "Start with a ready-made deck, or put your own words into a deck for a class, a trip or a test.",
      "secondary": "Try free decks",
      "tags": ["Starter decks included", "Your own decks", "Export to CSV or Excel"],
      "moveTitle": "Move saved words into a deck in a few taps.",
      "moveText": "Pick words from your list, choose a deck, done. Study the whole deck whenever you want.",
      "calloutTitle": "Free decks, no account needed.",
      "calloutText": "Warm up with free decks on this site.",
      "calloutButton": "Open free decks",
      "exportTitle": "Take your decks anywhere.",
      "exportText": "Export any deck to CSV or Excel.",
      "specTitle": "Decks on Free and Plus.",
      "specHeaders": ["", "Free", "Plus"],
      "specRows": [
        { "label": "Own decks", "values": ["1", "Unlimited"] },
        { "label": "Starter decks", "values": ["All", "All"] },
        { "label": "Export", "values": ["Yes", "Yes"] }
      ],
      "ctaTitle": "Build your first deck tonight.",
      "ctaSub": "Free to start."
    },
    "notesAndImport": {
      "metaTitle": "Notes & Import | Study Brew",
      "metaDescription": "Turn web pages, PDFs, Word files and your own text into clean notes you can read and learn from. Organise them in notebooks and folders.",
      "eyebrow": "Notes & import",
      "title": "Bring any English text into your notebook.",
      "lead": "Paste a link, drop in a file or type your own text. It becomes a clean note, ready to read word by word.",
      "secondary": "See the import",
      "tags": ["Links, PDFs, Word files and text", "Autosaves as you go", "Search every note with \u2318K"],
      "demoLabel": "Pick a source to see it become a note",
      "pdfTitle": "Course PDFs, cut to the part you need.",
      "pdfText": "Pick a page range or split a book by chapter. Study Brew spots pages you already imported, so nothing ends up twice.",
      "shelfTitle": "A notebook for each class, topic or goal.",
      "shelfSub": "Folders with their own colour. A Trash that keeps deleted notes for 30 days.",
      "shelfNotebooks": [
        { "name": "Science class", "notes": 12 },
        { "name": "IELTS reading", "notes": 8 },
        { "name": "Work emails", "notes": 5 }
      ],
      "shelfSearchQuery": "photosynth",
      "shelfSearchResults": [
        { "title": "Photosynthesis basics", "notebook": "Science class" },
        { "title": "Photosynthesis and light", "notebook": "Science class" }
      ],
      "specTitle": "Notes on Free and Plus.",
      "specHeaders": ["", "Free", "Plus"],
      "specRows": [
        { "label": "Notebooks", "values": ["1", "Unlimited"] },
        { "label": "Imports", "values": ["3 a month", "100 a month"] },
        { "label": "PDF pages per import", "values": ["10", "300"] },
        { "label": "Import types", "values": ["All", "All"] },
        { "label": "Trash", "values": ["30 days", "30 days"] }
      ],
      "specNote": "Plus has a cap of 20 imports a day.",
      "ctaTitle": "Your reading, all in one place.",
      "ctaSub": "Start with one free notebook."
    },
    "wordsAndReview": {
      "metaTitle": "Words & Review | Study Brew",
      "metaDescription": "Every word you save in one list, and a short daily review that brings words back before you forget them.",
      "eyebrow": "Words & review",
      "title": "Every word you save comes back.",
      "lead": "A short review each day brings your words back right before you forget them. Your cup fills as you go.",
      "secondary": "Try a review",
      "tags": ["New words come back tomorrow", "Again, Good or Easy", "Keyboard: Space, 1, 2, 3"],
      "demoLabel": "Try a short review",
      "timelineTitle": "Hard words more often. Easy words less.",
      "timelinePoints": [
        { "when": "Today", "what": "You save it" },
        { "when": "Tomorrow", "what": "First review" },
        { "when": "Later", "what": "Less and less often, as you know it better" }
      ],
      "timelineSub": "Again brings a word back sooner. Easy pushes it further out.",
      "listTitle": "One list for every word.",
      "listText": "Filter, sort and search. Change a word's meaning, move it to a deck, or remove a few at once. Export to CSV or Excel anytime.",
      "chartTitle": "See your week add up.",
      "ctaTitle": "Five minutes a day is enough.",
      "ctaSub": "100 saved words free. Unlimited with Plus."
    },
    "tapAWord": {
      "metaTitle": "Tap a Word | Study Brew",
      "metaDescription": "Tap any English word to see its meaning right under it, then save it for review. Works in notes, stories and reads. Meanings are never made up on the spot.",
      "eyebrow": "Tap a word",
      "title": "Tap a word. See what it means.",
      "lead": "The meaning opens right under the word, so you never leave the page. One more tap saves it to your cup for review.",
      "secondary": "Try it below",
      "tags": ["Works in notes, stories and reads", "Simple or Advanced meanings", "Meanings never made up on the spot"],
      "demoLabel": "Try tapping a word",
      "switchTitle": "Pick the meaning that fits.",
      "switchText": "Every word has a Simple meaning in plain English. Want more detail? Switch to Advanced. Study Brew remembers your pick, so the word keeps the meaning you chose.",
      "useTitle": "Works on anything you read.",
      "useSub": "The same tap, wherever the English comes from.",
      "useCases": [
        { "title": "A story you listen to", "body": "Read along with the audio and tap the words you miss." },
        { "title": "An article from the web", "body": "Paste a link and it becomes a clean note to read." },
        { "title": "A PDF from class", "body": "Import the pages you need and read them word by word." },
        { "title": "Your own text", "body": "Paste an email or a message and check every word." }
      ],
      "stepsTitle": "Three taps from new word to known word.",
      "steps": [
        { "title": "Tap the word", "body": "Any word in a note, story or read." },
        { "title": "Read the meaning", "body": "It opens under the word. The text stays where it is." },
        { "title": "Save it", "body": "It goes in your cup and comes back in your daily review." }
      ],
      "specTitle": "At a glance.",
      "specRows": [
        { "label": "Works in", "value": "Notes, stories and reads" },
        { "label": "Meanings from", "value": "Simple Wiktionary, WordNet and Study Brew's own meanings" },
        { "label": "Words covered", "value": "About 156,000" },
        { "label": "Meaning levels", "value": "Simple and Advanced" },
        { "label": "Saved words", "value": "100 on Free, unlimited on Plus" }
      ] as { label: string; value: string; soon?: boolean }[],
      // Last row of the table in every language except English and Simplified
      // Chinese (TapAWordPage). Name the language itself: "Deutsche Bedeutungen".
      "ownLanguageRow": { "label": "Meanings in your language", "value": "Right under the English meaning" },
      "ctaTitle": "Your next word is one tap away.",
      "ctaSub": "Free to start. No AI, no ads."
    },
    "storiesAndReads": {
      "metaTitle": "Stories & Reads | Study Brew",
      "metaDescription": "Free graded English stories with audio, recorded by a fellow learner, plus short texts to read. Tap any word, then check yourself with a quick quiz.",
      "eyebrow": "Stories & Reads",
      "title": "Stories to listen to. Texts to read.",
      "lead": "Graded stories with real audio and short reads for every level. Every story is free, and every word can be tapped.",
      "secondary": "Browse stories",
      "tags": ["Recorded by a fellow learner", "No AI voice", "Every story is free"],
      "demoLabel": "A story player",
      "shelfTitle": "Three shows, three moods.",
      "shelfShows": [
        { "name": "Study Brew", "label": "Daily life \u00b7 B1\u2013B2", "text": "Anna, Daniel, Lisa and Chloe at work, at home and out in town." },
        { "name": "Story Brew", "label": "Bedtime stories \u00b7 B1\u2013B2", "text": "Calm stories with Luna, Princess Maja and friends." },
        { "name": "Story Valley", "label": "For kids \u00b7 A1\u2013A2", "text": "Short, simple stories with Sara and friends." }
      ],
      "shelfListenPrefix": "Listen to ",
      "shelfListenSuffix": " \u2192",
      "readsTitle": "Short reads for a quick session.",
      "readsText": "Pick a category and a level: A for A1\u2013A2, B for B1\u2013B2. Tap any word, then mark it as read.",
      "quizTitle": "One question to check you got it.",
      "ctaTitle": "Press play on your first story.",
      "ctaSub": "No sign-up needed to listen. Sign up to save words."
    },
    "demo": {
      "ofLabel": " of ",
      "cardsInline": " cards",
      "cardsWord": "cards",
      "meaningPick": {
        "yourNote": "Your note",
        "changeMeaning": "Change meaning: which one fits?",
        "empty": "Tap a meaning. We'll show what happens to it next.",
        "saved": "Your word is saved with this meaning.",
        "nextLead": "When a meaning is picked most often, it is shown first to the next learner who looks up",
        "nextTail": ":",
        "shownFirst": "Shown first",
        "startAgain": "Start again"
      },
      "meaningOrder": {
        "rows": [
          { "name": "Study Brew", "text": "Study Brew's own meanings for our stories and reads, and the ones learners pick most." },
          { "name": "Simple", "text": "Easier English. Skipped if you use Advanced." },
          { "name": "Advanced", "text": "The full dictionary." }
        ]
      },
      "simpleAdvanced": {
        "cards": [
          { "name": "Simple", "tag": "Default", "points": ["Meanings in easier English.", "If a word has no Simple meaning, you see the Advanced one."] },
          { "name": "Advanced", "tag": null, "points": ["Meanings from the full dictionary.", "More detail, and more meanings to choose from."] }
        ]
      },
      "deckShelf": {
        "aria": "Decks",
        "starter": "Starter",
        "yours": "Yours",
        "showMeaning": "Show meaning",
        "cardsInline": " cards",
        "ofOne": " \u00b7 1 of ",
        "decks": [
          { "name": "Travel words", "count": 24, "kind": "Starter" },
          { "name": "Work email", "count": 18, "kind": "Starter" },
          { "name": "Everyday verbs", "count": 30, "kind": "Starter" },
          { "name": "Science class", "count": 15, "kind": "Yours" },
          { "name": "IELTS week 3", "count": 22, "kind": "Yours" }
        ]
      },
      "deckMove": {
        "deck": "IELTS week 3",
        "move": "Move 3 words",
        "moved": "\u2713 Moved. Undo"
      },
      "sheet": { "word": "Word", "meaning": "Meaning", "deck": "Deck" },
      "meaningSwitch": {
        "aria": "Meaning level",
        "simple": "simple",
        "advanced": "advanced",
        "verb": "verb",
        "savedSimple": "\u2713 Saved with this meaning",
        "savedAdvanced": "\u2713 Saved with the Advanced meaning"
      },
      "import": {
        "aria": "Import from",
        "before": "Before",
        "after": "After",
        "pasteText": "Paste text",
        "sources": ["Link", ".docx", ".txt", "PDF", "Paste"],
        "kinds": ["Word file \u00b7 2 pages", "Text file \u00b7 3 KB", "PDF \u00b7 4 pages"]
      },
      "pdf": {
        "pages": "Pages",
        "to": "to",
        "split": "Split by chapter",
        "skipped": "2 pages already imported, skipped"
      },
      "notebook": { "notes": " notes" },
      "review": {
        "tapSpace": "Tap or press Space to flip",
        "again": "Again",
        "good": "Good",
        "easy": "Easy",
        "cupFull": "Cup full. See you tomorrow.",
        "startAgain": "Start again",
        "reviewedToday": "reviewed today",
        "ofTotal": "{a} of {b}",
        "showMeaningAria": "{word}. Show the meaning"
      },
      "wordList": {
        "search": "Search words",
        "export": "Export",
        "filters": ["All", "New", "Learning", "Known"],
        "word": "Word",
        "meaning": "Meaning",
        "status": "Status",
        "ariaFilter": "Filter words"
      },
      "week": {
        "learnedThisWeek": "Learned this week",
        "streakOne": "{n} day streak",
        "streakMany": "{n} day streak",
        "dailyGoal": "Daily goal",
        "wordsADay": "words a day",
        "chartAria": "Words learned each day: {days}. Daily goal {goal}.",
        "days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      },
      "tapWord": {
        "sidebarTitle": "Luna's notes",
        "nav": ["Today", "Stories", "Reads", "Review", "Words", "Notebooks"],
        "hint": "Tap a dotted word. In the app, every word works.",
        "saveWord": "Save word",
        "saved": "\u2713 Saved",
        "wordsInCup": "words in your cup",
        "yourWords": "Your words from this story",
        "empty": "Tap a word, then save it. It shows up here and in your next review."
      },
      "readSwitch": {
        "category": "Daily life",
        "aria": "Level",
        "markRead": "Mark as read",
        "read": "Read \u2713"
      },
      "quiz": { "right": "\u2713 Right", "wrong": "\u2717 Wrong" },
      "player": {
        "ariaPosition": "Position",
        "ariaBack": "Back 10 seconds",
        "ariaForward": "Forward 10 seconds",
        "ariaPlay": "Play",
        "ariaPause": "Pause",
        "ariaSpeed": "Speed",
        "download": "Download once, keep it on your device.",
        "ariaAlsoOn": "Also on",
        "ariaBefore": "Before you listen",
        "wordsHeading": "Before you listen: {n} words to know"
      }
    }
  },
  "flashcards": {
    "metaTitle": "Free English Flashcards | Study Brew",
    "metaDescription": "Free B1\u2013B2 English flashcard decks: everyday words, verbs, idioms and grammar. No account needed.",
    "eyebrow": "Free practice \u00b7 no account needed",
    "titleLine1": "Flashcards,",
    "titleLine2": "on the house.",
    "intro": "Short decks of everyday words, verbs, idioms and grammar for B1\u2013B2 learners. Flip, check yourself, and see which words you already know.",
    "decksAria": "Decks",
    "study": "Study \u2192",
    "soon": "Soon",
    "ownTitle": "Want your own decks?",
    "ownBody": "In the Study Brew app, every word you save from your notes becomes a card, with a daily review.",
    "ownCta": "Sign up free",
    "deckMetaSuffix": " Flashcards | Study Brew",
    "deckNotFound": "Deck Not Found | Study Brew",
    "categories": {
      "everyday-words": { "name": "Everyday Words", "description": "The words that come up constantly. Start here." },
      "verbs": { "name": "Verbs", "description": "Actions, states, and the words that make sentences move." },
      "idioms": { "name": "Idioms", "description": "Phrases that don't mean what they literally say." },
      "grammar": { "name": "Grammar", "description": "The patterns and structures behind natural English." }
    },
    "deck": {
      "back": "\u2190 Flashcards",
      "shuffle": "Shuffle",
      "startOver": "Start over",
      "cardOf": "Card {n} of {total}",
      "backForAnother": "Back for another go",
      "roundProgress": "Round progress",
      "flipCard": "Flip card: {word}",
      "backOfCard": "Back of card: {word}",
      "tapSpace": "Tap or press Space to flip",
      "example": "Example",
      "stillLearning": "Still learning",
      "comesBack": "Comes back at the end",
      "press1": " \u00b7 press 1",
      "knewIt": "I knew it",
      "nextCard": "Next card",
      "press2": " \u00b7 press 2",
      "backButton": "Back",
      "backArrow": "\u2190 ",
      "flipToRate": "Flip the card to rate it",
      "skip": "Skip \u2192",
      "thisRound": "This round",
      "knew": "Knew it",
      "toGo": "To go",
      "kbdSpace": "Space",
      "kbdFlip": " flip \u00b7 ",
      "kbd1": "1",
      "kbdStill": " still learning \u00b7 ",
      "kbd2": "2",
      "kbdKnew": " knew it \u00b7",
      "kbdMove": " move",
      "keepTitle": "Keep these words?",
      "keepBody": "Save your \u201cstill learning\u201d cards to a daily review in the Study Brew app.",
      "signUp": "Sign up free",
      "finished": "Deck finished",
      "youKnew": "You knew {knew} of {total} {noun}.",
      "lineAll": "Every single one. Nice brew.",
      "lineSkipped": "Nice brew. Start over to see the cards you skipped.",
      "lineOne": "Nice brew. This one is still learning, so give it another go or save it for later.",
      "lineMany": "Nice brew. These {n} are still learning, so give them another go or save them for later.",
      "studyOne": "Study this one again",
      "studyMany": "Study these {n} again",
      "pickAnother": "Pick another deck",
      "cupAria": "A nearly full cup",
      "nouns": { "everyday-words": "everyday words", "verbs": "verbs", "idioms": "idioms", "grammar": "grammar cards" },
      "kindVerb": "Verb",
      "kindIdiom": "Idiom",
      "kindGrammar": "Grammar",
      "kindWord": "Word"
    }
  },

  "help": {
    "chrome": {
      "helpCenter": "Help center",
      "titleSuffix": " | Study Brew Help",
      "backToHelp": "\u2190 Help Center",
      "navAria": "Help articles",
      "soon": "Soon",
      "previous": "\u2190 Previous",
      "next": "Next \u2192",
      "moreAria": "More help articles",
      "feedbackQuestion": "Was this article helpful?",
      "yes": "Yes",
      "no": "No",
      "thanks": "Thanks for the feedback.",
      "searchPlaceholder": "Search for an answer\u2026",
      "searchAria": "Search help articles",
      "resultsAria": "Help articles",
      "noResults": "No articles found. Try another word, or {contact}.",
      "contactLink": "contact us",
      "tipLabel": "Tip:",
      "noteLabel": "Note:",
      "articleCountOne": "{n} article",
      "articleCountMany": "{n} articles"
    },
    "hub": {
      "metaTitle": "Help | Study Brew",
      "metaDescription": "Short guides for notes, words, review, stories and your account, with previews of where each thing happens in the app.",
      "heroEyebrow": "Help center",
      "heroTitle1": "What can we help ",
      "heroTitle2": "you figure out?",
      "heroIntro": "Pick a topic and see the answers in context, with little previews of where each thing happens in the app.",
      "chips": {
        "import": "Import a note",
        "definitions": "Definitions",
        "cup": "The cup",
        "beta": "Beta codes"
      },
      "newHere": "New here?",
      "noteCrumb": "MY NOTEBOOK / WHY WE SLEEP",
      "tourCta": "Take the 2-minute tour \u2192",
      "topicsLabel": "Topics",
      "startLabel": "Start here",
      "rail": {
        "notes-notebooks": "Notes & notebooks",
        "words-review": "Words & review",
        "stories-audio": "Stories & audio",
        "account-plans": "Account & plans",
        "privacy-data": "Privacy & data"
      },
      "stillStuck": "Still stuck?",
      "stillStuckBody": "Real questions shape what gets fixed next.",
      "contactCta": "Contact us \u2192",
      "startHeading": "Start with these",
      "startSub": "The three things worth knowing in your first week.",
      "guides": [
        { "title": "Get started in 5 minutes", "body": "Read a short story, tap a word and save it. No account needed." },
        { "title": "Bring in your own text", "body": "Import a web page, PDF, Word file or pasted text as a note." },
        { "title": "How reviewing works", "body": "Why saved words return tomorrow, what the cup means, how streaks count." }
      ],
      "pickHeading": "Pick a topic",
      "pickSub": "Each card shows where the answer lives in the app.",
      "topicCards": {
        "getting-started": { "body": "First five minutes, guest mode, making an account." },
        "notes-notebooks": { "body": "Importing links and files, folders, search and trash." },
        "words-review": { "body": "Definitions, statuses, decks, exports and the cup." },
        "stories-audio": { "body": "Listening with the transcript, levels, saved words." },
        "account-plans": { "body": "Beta codes, Plus, details and deleting your data." },
        "privacy-data": { "body": "What Study Brew stores, and how to export or delete it." }
      },
      "articlesCount": "{n} articles \u2192",
      "demo": {
        "importTitle": "Import into a note",
        "importSub": "Web page \u00b7 PDF \u00b7 Word \u00b7 text",
        "savedWord": "saved word",
        "free": "Free",
        "plusBeta": "PLUS \u00b7 BETA",
        "privacyBold": "Your words stay yours",
        "privacyRest": " \u00b7 export or delete any time"
      },
      "faqHeading": "Good to know",
      "faq": [
        {
          "q": "Do I need an account to try it?",
          "a": "No. Read any public story and save a word as a guest. An account keeps your notes, words and streak when you come back."
        },
        {
          "q": "Does Study Brew use AI for definitions?",
          "a": "No. Definitions come from free dictionaries imported into the app, plus meanings learners save over time. No AI writes your notes or speaks the stories."
        },
        {
          "q": "Where does story audio load from?",
          "a": "From Study Brew itself. You don't need another account or app to listen. Just press play next to the story."
        },
        {
          "q": "When do saved words come back?",
          "a": "Words you save are due the next day, then on a spaced-repetition schedule. The cup on Today shows how many are waiting."
        },
        {
          "q": "Is there a phone app?",
          "a": "The app works in the browser on your phone with a mobile menu. Native iPad, iPhone and Mac apps are on the roadmap."
        }
      ]
    },
    "topics": {
      "getting-started": {
        "title": "Getting started",
        "intro": "First five minutes, guest mode, making an account.",
        "metaDescription": "How to start with Study Brew: save your first word in a minute, try it as a guest without an account, and use it on your phone.",
        "articles": {
          "get-started-in-5-minutes": {
            "title": "Get started in 5 minutes",
            "description": "Save your first word in about a minute, no account needed."
          },
          "trying-without-an-account": {
            "title": "Trying it without an account",
            "description": "What you can do as a guest, and how to keep your words."
          },
          "using-on-your-phone": {
            "title": "Using it on your phone",
            "description": "Use Study Brew in your phone's browser."
          }
        }
      },
      "notes-notebooks": {
        "title": "Notes & notebooks",
        "intro": "Importing, notebooks and folders, search and trash.",
        "metaDescription": "How to import web pages, PDFs, Word files and text into notes, keep them in notebooks and folders, and search or restore them.",
        "articles": {
          "import-into-a-note": {
            "title": "Import into a note",
            "description": "Bring in a web page, PDF, Word file or text."
          },
          "notebooks-and-folders": {
            "title": "Notebooks & folders",
            "description": "Keep your notes in notebooks and coloured folders."
          },
          "search-and-trash": {
            "title": "Search and trash",
            "description": "Find any note fast, and get deleted ones back."
          }
        }
      },
      "words-review": {
        "title": "Words & review",
        "intro": "Saving words, reviewing them, and exporting them.",
        "metaDescription": "How to tap a word to see its meaning and save it, review your words each day, and export them as CSV or Excel.",
        "articles": {
          "tap-a-word-save-it": {
            "title": "Tap a word, save it",
            "description": "See what a word means and save it."
          },
          "how-reviewing-works": {
            "title": "How reviewing works",
            "description": "Flip, rate, and empty the cup each day."
          },
          "export-your-words": {
            "title": "Export your words",
            "description": "Download your words as CSV or Excel."
          }
        }
      },
      "stories-audio": {
        "title": "Stories & audio",
        "intro": "Listening to stories and saving words from them.",
        "metaDescription": "How to listen to Study Brew stories here, on Spotify or on Apple Podcasts, and save new words while you read and listen.",
        "articles": {
          "listening-to-stories": {
            "title": "Listening to stories",
            "description": "Play stories here, on Spotify or Apple Podcasts."
          },
          "saving-words-from-stories": {
            "title": "Saving words from stories",
            "description": "Save words while you read and listen."
          }
        }
      },
      "account-plans": {
        "title": "Account & plans",
        "intro": "Free and Plus, and beta codes.",
        "metaDescription": "What the Free and Plus plans include, and how to turn on Plus with a beta code.",
        "articles": {
          "free-and-plus": {
            "title": "Free and Plus",
            "description": "What each plan includes."
          },
          "beta-codes": {
            "title": "Beta codes",
            "description": "Turn on Plus with a beta code."
          }
        }
      },
      "privacy-data": {
        "title": "Privacy & data",
        "intro": "What Study Brew stores, and how to export or delete it.",
        "metaDescription": "What Study Brew stores and never does with your data, and how to download your words or delete your account.",
        "articles": {
          "what-study-brew-stores": {
            "title": "What Study Brew stores",
            "description": "What we keep, and what we never do."
          },
          "export-or-delete-your-data": {
            "title": "Export or delete your data",
            "description": "Download your words or delete your account."
          }
        }
      }
    },
    "articles": {
      "get-started-in-5-minutes": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Get started in 5 minutes | Study Brew",
        "metaDescription": "Save your first English word in about a minute, with no account. Here is how Study Brew works on day one.",
        "intro": "Save your first English word in about a minute. You don't need an account to start.",
        "previewLabel": "Preview",
        "previewWhere": "Where it happens",
        "flow": ["Read", "Tap a word", "Save it", "Review"],
        "stepsHeading": "Your first five minutes",
        "steps": [
          { "title": "Press Start.", "body": "Go to {app} and press {start}. No email or password yet." },
          { "title": "Pick a topic.", "body": "Choose what you want to read about, like Travel, Food or Health. You get a short, easy story. Not sure? Tap {surprise}." },
          { "title": "Tap a word.", "body": "Tap any word you don't know. Its meaning shows right under it." },
          { "title": "Save it.", "body": "Tap {save}. Save as many as you like, then tap {next}." },
          { "title": "Meet your first word.", "body": "You see your first word card, with its meaning and an example." }
        ],
        "start": "Start",
        "surprise": "Surprise me",
        "save": "Save word",
        "next": "Next",
        "backHeading": "When your words come back",
        "backBody": "Saved words come back so you don't forget them. Each review is a sip.",
        "sips": [
          { "when": "Tomorrow", "sip": "1st sip" },
          { "when": "In 3 days", "sip": "2nd sip" },
          { "when": "In a week", "sip": "3rd sip" }
        ],
        "cupBody": "The cup on {today} shows how many words are waiting.",
        "today": "Today",
        "keepHeading": "Keep your words",
        "keepBody": "Tap {keep} and type your email. Then tap the link in the email from Study Brew. Your words move to your account, so you can use them on any phone or computer.",
        "keep": "Keep my words",
        "tipEmail": "Gmail, Outlook or any other email works.",
        "noteDevice": "Without an account, your words are on this device only."
      },
      "trying-without-an-account": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Trying it without an account | Study Brew",
        "metaDescription": "What you can do as a guest, and how to keep your words.",
        "intro": "You can use Study Brew right away as a guest. No email, no password.",
        "guestHeading": "What you can do as a guest",
        "guest": ["Read every story and read", "Tap words and save them", "Review your words every day", "Paste text into a note"],
        "accountHeading": "What needs a free account",
        "account": ["Importing links and files", "Using a beta code", "Your words on another phone or computer"],
        "makeHeading": "Make your account",
        "steps": [
          { "title": "Tap Make an account.", "body": "You find it at the top of {today}." },
          { "title": "Type your email.", "body": "Gmail, Outlook or any other email works." },
          { "title": "Tap the link", "body": "in the email from Study Brew." }
        ],
        "today": "Today",
        "makeAccount": "Make an account",
        "stays": "Everything you saved as a guest stays with you.",
        "note": "As a guest, your words are on this device only. Guest accounts that are not used for a long time may be deleted."
      },
      "using-on-your-phone": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Using it on your phone | Study Brew",
        "metaDescription": "Use Study Brew in your phone's browser.",
        "intro": "Study Brew works in the browser on your phone. There is nothing to install.",
        "steps": [
          { "title": "Open {app}", "body": "in Safari, Chrome or any browser." },
          { "title": "Sign in", "body": "with your email. Your notes and words are the same on every device." }
        ],
        "aroundHeading": "Getting around",
        "around": [
          "Tap the {menu} button at the top left to open Today, Stories, Reads, Review, Words and your notebooks.",
          "Tap {search} at the top to find a note.",
          "Story audio keeps playing at the bottom of the screen while you read and tap words."
        ],
        "menu": "menu",
        "search": "Search",
        "tipHome": "Add app.studybrew.co to your home screen to open it in one tap.",
        "noteApps": "Apps for iPhone, iPad and Mac are on the {roadmap}.",
        "roadmap": "roadmap"
      },
      "import-into-a-note": {
        "readTime": "3 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Import into a note | Study Brew",
        "metaDescription": "Bring in a web page, a Word file, a PDF or your own text as a note in Study Brew.",
        "intro": "Bring in a web page, a class file or your own text. Study Brew turns it into a clean note in your notebook, ready to read and mark up. Every word in it can be tapped for its meaning.",
        "previewLabel": "Preview",
        "previewWhere": "Where it happens",
        "previewTitle": "Import into a note",
        "previewBadge": "NEW",
        "previewAria": "Import type",
        "previewTabs": [
          { "label": "Paste a link", "box": "news-site.com/why-we-sleep", "hint": "Web page" },
          { "label": "Upload a file", "box": "Drop a .docx, .txt or PDF here", "hint": "PDF \u00b7 Word \u00b7 text" },
          { "label": "Paste text", "box": "Paste or type your text\u2026", "hint": "Any length" }
        ],
        "previewCta": "Import \u2192",
        "waysHeading": "Three ways in",
        "steps": [
          { "title": "Paste a link.", "body": "Paste the address of an article or web page. Study Brew keeps the text and leaves out menus and ads." },
          { "title": "Upload a file.", "body": "Choose a Word file ({docx}), a text file ({txt}) or a PDF." },
          { "title": "Paste text.", "body": "Paste or type anything: class notes, an email, a chapter." }
        ],
        "docx": ".docx",
        "txt": ".txt",
        "afterSteps": "Then press {import}. The note opens straight away and is saved in the notebook you imported it into.",
        "import": "Import",
        "tipGuest": "Trying Study Brew without an account? You can paste text right away. Importing links and files needs a free account.",
        "pdfHeading": "PDFs",
        "pdfBody": "PDF import is in beta. Your PDF is read in your browser and never uploaded. Only its text is sent. You can pick a page range before you import.",
        "limitsHeading": "Limits",
        "limitSr": "Limit",
        "free": "Free",
        "plus": "Plus",
        "limits": [
          { "label": "Imports per month", "free": "3", "plus": "100" },
          { "label": "PDF pages per import", "free": "10", "plus": "300" },
          { "label": "Word or text file size", "free": "4 MB", "plus": "4 MB" },
          { "label": "PDF file size", "free": "50 MB", "plus": "50 MB" }
        ],
        "noteLimits": "Limits only stop new imports. Reading, editing, review and export always work."
      },
      "notebooks-and-folders": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Notebooks & folders | Study Brew",
        "metaDescription": "Keep your notes in notebooks and coloured folders.",
        "intro": "Notebooks keep your notes in order. Make one for each class, topic or goal.",
        "makeHeading": "Make a notebook",
        "makeBody": "Go to {notebooks} and tap {newNotebook}. Give it a name.",
        "notebooks": "Notebooks",
        "newNotebook": "New notebook",
        "addHeading": "Add notes",
        "addBody": "Open a notebook and tap {newNote}. You can also {import} a web page, a file or text.",
        "newNote": "New note",
        "import": "import",
        "foldersHeading": "Folders",
        "steps": [
          { "title": "Tap New folder", "body": "inside a notebook." },
          { "title": "Name it and pick a colour.", "body": "" },
          { "title": "Move notes in", "body": "with {moveTo} in a note's menu." }
        ],
        "moveTo": "Move to",
        "noFolder": "Notes that are not in a folder are listed under {label}.",
        "noFolderLabel": "Notes not in a folder",
        "wordsHeading": "Words in this notebook",
        "wordsBody": "Each notebook lists the words you saved in its notes, under {label}.",
        "wordsLabel": "Words in this notebook",
        "notePlan": "Free includes 1 notebook with as many folders as you like. {plus} has unlimited notebooks.",
        "plus": "Plus"
      },
      "search-and-trash": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Search and trash | Study Brew",
        "metaDescription": "Find any note fast, and get deleted ones back.",
        "searchHeading": "Search",
        "searchBody": "Press {cmd} ({ctrl} on Windows), or tap {search} in the menu. Type to find notebooks and notes by title or text.",
        "cmd": "\u2318K",
        "ctrl": "Ctrl+K",
        "search": "Search",
        "searchBody2": "Before you type, you see your 5 latest notes. Use the arrow keys and {enter} to open one, and {esc} to close.",
        "enter": "Enter",
        "esc": "Esc",
        "trashHeading": "Trash",
        "trashBody": "Deleted notebooks and notes go to {trash}, in the menu under My notes.",
        "trash": "Trash",
        "thButton": "Button",
        "thDoes": "What it does",
        "buttons": [
          { "label": "Restore", "does": "Puts it back where it was" },
          { "label": "Delete forever", "does": "Removes it now" },
          { "label": "Empty trash", "does": "Removes everything in Trash" }
        ],
        "noteTrash": "Items in Trash are deleted for good after 30 days."
      },
      "tap-a-word-save-it": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Tap a word, save it | Study Brew",
        "metaDescription": "Tap any word in Study Brew to see what it means, then save it so it comes back in Review.",
        "intro": "Don't know a word? Tap it. You see what it means right away, and you can save it with one more tap.",
        "previewLabel": "Preview",
        "previewWhere": "Where it happens",
        "previewSave": "Save word",
        "previewSaved": "Saved",
        "storiesHeading": "In stories and reads",
        "steps": [
          { "title": "Tap a word.", "body": "Its meaning opens in a small box." },
          { "title": "Tap Save word.", "body": "The word gets a teal underline everywhere it appears in the text." }
        ],
        "notesHeading": "In your own notes",
        "notesBody": "Select a word or a phrase, then tap {saveWord}. Its meaning shows right under it in your note. To hide the meanings, turn off {defs} at the top of the note.",
        "saveWord": "+ Save word",
        "defs": "Definitions under words",
        "afterHeading": "After you save",
        "afterBody": "Every saved word goes to {words} and {review}. In the word list next to your text, open a word's menu to:",
        "words": "Words",
        "review": "comes back in Review",
        "menu": [
          { "title": "Change meaning:", "body": "pick another meaning from the dictionary" },
          { "title": "Move to a deck", "body": "" },
          { "title": "Remove", "body": "" }
        ],
        "tipDotted": "A {dotted} marks a word to know for that text. Tap it to see what it means.",
        "dotted": "dotted yellow line",
        "noteMeanings": "Meanings come from free dictionaries, not AI."
      },
      "how-reviewing-works": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "How reviewing works | Study Brew",
        "metaDescription": "How saved words come back in Study Brew: flip the card, rate it, and watch the cup empty.",
        "intro": "Every word you save comes back in Review. A short review each day helps you keep it.",
        "previewLabel": "Preview",
        "previewWhere": "Where it happens",
        "previewFront": "Flip card to the front",
        "previewBack": "Flip card to see the meaning",
        "previewHint": "Click to flip, or press space",
        "again": "Again",
        "good": "Good",
        "easy": "Easy",
        "stepsHeading": "A review, step by step",
        "steps": [
          { "title": "Open Review.", "body": "Tap {review} in the menu, or start it from {today}." },
          { "title": "Flip the card.", "body": "Look at the word and try to remember what it means. Then tap the card to flip it." },
          { "title": "Rate it.", "body": "Tap {again} if you forgot, {good} if you knew it, or {easy} if it was very easy." }
        ],
        "review": "Review",
        "today": "Today",
        "whenHeading": "When words come back",
        "thYou": "You tap",
        "thBack": "The word comes back",
        "ratings": [
          { "label": "Again", "when": "Later in the same review" },
          { "label": "Good", "when": "In 1 day, then 3 days, then a little longer each time" },
          { "label": "Easy", "when": "In 4 days, then much later" }
        ],
        "cupHeading": "The cup",
        "cupBody": "The cup shows how many words are waiting. {good} and {easy} take a sip. {again} keeps the word in the cup until you get it.",
        "cupBody2": "The more words are waiting, the bigger the cup:",
        "cups": [
          { "name": "Espresso", "size": "Up to 50 words" },
          { "name": "Americano", "size": "Up to 100" },
          { "name": "Large latte", "size": "Up to 200" }
        ],
        "streakHeading": "Your streak",
        "streakBody": "Review at least one word each day to keep your streak going. You can see it in Review, next to {learned} and {reviewed}.",
        "learned": "Learned this week",
        "reviewed": "Reviewed today",
        "tipKeys": "On a computer, press {space} to flip the card and {one}, {two} or {three} to rate it.",
        "space": "Space",
        "one": "1",
        "two": "2",
        "three": "3"
      },
      "export-your-words": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Export your words | Study Brew",
        "metaDescription": "Download your words as CSV or Excel.",
        "intro": "Your words are yours. Download them any time, on Free or Plus.",
        "steps": [
          { "title": "Go to Words.", "body": "" },
          { "title": "Tap Export.", "body": "" },
          { "title": "Choose a format:", "body": "CSV file or Excel (.xlsx)." }
        ],
        "afterSteps": "Select words first to export only those. Otherwise you get all your words.",
        "fileHeading": "What's in the file",
        "fileBody": "One row per word, with these columns:",
        "columns": [
          "Word",
          "Part of speech",
          "Meaning",
          "Example",
          "Status",
          "Source",
          "From",
          "Deck",
          "Next review",
          "Saved on"
        ],
        "tipCsv": "CSV works with Anki, Quizlet and most apps. Excel opens in Excel and Numbers."
      },
      "listening-to-stories": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Listening to stories | Study Brew",
        "metaDescription": "Play stories here, on Spotify or Apple Podcasts.",
        "intro": "Every story is free. Read it, listen to it, or both at once.",
        "findHeading": "Find a story",
        "findBody": "Go to {stories}. Filter by level, show or character.",
        "stories": "Stories",
        "listenHeading": "Listen",
        "listenBody": "In the {listen} box, choose where to play:",
        "listen": "Listen",
        "places": [
          "{playHere} the Study Brew player",
          "{spotify} or {apple}, when the story is there"
        ],
        "playHere": "Play here:",
        "spotify": "Spotify",
        "apple": "Apple Podcasts",
        "speedsBody": "The Play here player has three speeds: {s1}, {s2} and {s3}. You can also jump back or forward 10 seconds.",
        "stickyBody": "When you scroll down, the player stays at the bottom of the screen, so you can read along.",
        "tipSlow": "Try 0.75\u00d7 the first time, then listen again at 1\u00d7.",
        "noteReal": "Every story is read by a real person, not AI."
      },
      "saving-words-from-stories": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Saving words from stories | Study Brew",
        "metaDescription": "Save words while you read and listen.",
        "intro": "Save words from a story the same way as in reads.",
        "steps": [
          { "title": "Tap a word.", "body": "Its meaning opens in a small box." },
          { "title": "Tap Save word.", "body": "It gets a teal underline and goes to {words}, with the story it came from." }
        ],
        "words": "Words",
        "knowHeading": "Words to know",
        "knowBody": "Many stories start with 3 words to know. They have a {dotted} in the text until you save them.",
        "dotted": "dotted yellow line",
        "quizHeading": "Quiz",
        "quizBody": "Some stories end with one short question, to check what you understood.",
        "tipKeep": "Keep the audio playing while you tap words. The player stays at the bottom of the screen."
      },
      "free-and-plus": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Free and Plus | Study Brew",
        "metaDescription": "What each plan includes.",
        "intro": "Every story is free, for everyone. Plus is for when you bring your own material.",
        "featureSr": "Feature",
        "free": "Free",
        "plus": "Plus",
        "plans": [
          { "label": "Stories, reads and practice", "free": "All", "plus": "All" },
          { "label": "Daily review", "free": "Yes", "plus": "Yes" },
          { "label": "Saved words", "free": "100", "plus": "Unlimited" },
          { "label": "Notebooks", "free": "1", "plus": "Unlimited" },
          { "label": "Your own decks", "free": "1", "plus": "Unlimited" },
          { "label": "Imports", "free": "3 a month", "plus": "100 a month" },
          { "label": "PDF size", "free": "Up to 10 pages", "plus": "Up to 300 pages" },
          { "label": "Images in notes", "free": "About 100", "plus": "About 10,000" },
          { "label": "Export your words", "free": "Yes", "plus": "Yes" }
        ],
        "limitHeading": "When you hit a limit",
        "limitBody": "You can't add new things above the limit. Everything you already have stays: you can still read, edit, review and export it.",
        "payHeading": "Paying for Plus",
        "payBody": "Plus is a yearly subscription. It renews each year until you cancel, and you can cancel anytime. In mainland China you can also choose one year that you pay once and that doesn't renew. Alipay and card work for both the yearly plan and the one-year option there. See the prices on the {pricing}.",
        "pricing": "Pricing page",
        "noteStop": "If you stop paying, you go back to Free and keep every word, note and deck."
      },
      "beta-codes": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Beta codes | Study Brew",
        "metaDescription": "Turn on Plus with a beta code.",
        "intro1": "The beta is closed. Codes are sent by invitation only, so we can't send one on request.",
        "intro2": "During the beta, some people get a code that turns on Plus.",
        "stepAccount": "Make a free account.",
        "stepAccountBody": " Codes don't work for guests.",
        "stepSettings": "Open Settings",
        "stepSettingsBody": ", then {plan}.",
        "plan": "Plan",
        "stepCode": "Enter your code",
        "stepCodeBody": " and tap {apply}.",
        "apply": "Apply",
        "troubleHeading": "If it doesn't work",
        "trouble": [
          { "title": "Check the code.", "body": "Capitals and spaces don't matter." },
          { "title": "Used up:", "body": "the code has no uses left." },
          { "title": "Already on Plus:", "body": "you don't need a code." }
        ],
        "noteOne": "Each account can use one code.",
        "stuck": "Still stuck? {contact}.",
        "contact": "Contact us"
      },
      "what-study-brew-stores": {
        "readTime": "2 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "What Study Brew stores | Study Brew",
        "metaDescription": "What we keep, and what we never do.",
        "intro": "Study Brew keeps only what it needs to run your account.",
        "keepHeading": "What we keep",
        "keep": [
          "Your email, and your password in a safe, scrambled form",
          "Your name, if you add one",
          "What you make: saved words, notes, notebooks, decks, review history and settings",
          "What you import: pasted text, files and links"
        ],
        "neverHeading": "What we don't do",
        "never": ["We don't sell your data", "We don't show ads", "We don't use your data to train AI"],
        "noTracking": "The app has no tracking or analytics. The website uses Google Analytics to count visits.",
        "tipPdf": "PDFs are read in your browser and never uploaded. Only their text is sent.",
        "policy": "All the details are in the {policy}.",
        "policyLink": "Privacy Policy"
      },
      "export-or-delete-your-data": {
        "readTime": "1 min read \u00b7 Last updated Nov 2026",
        "metaTitle": "Export or delete your data | Study Brew",
        "metaDescription": "Download your words or delete your account.",
        "downloadHeading": "Download your words",
        "downloadBody": "Go to {words} and tap {export}.",
        "words": "Words",
        "export": "Export",
        "deleteHeading": "Delete your account",
        "stepSettings": "Open Settings",
        "stepSettingsBody": ", then {account}.",
        "account": "Account",
        "stepDelete": "Tap Delete my account",
        "stepDeleteBody": " at the bottom.",
        "afterDelete": "This deletes your account, notebooks, saved words, decks and review history. You can't undo it.",
        "tipExport": "Export your words first if you want to keep them.",
        "elseHeading": "Anything else",
        "elseBody": "{email} and we'll help you see, fix or delete your data.",
        "email": "Email us"
      }
    }
  },

  "practice": {
    "hub": {
      "metaTitle": "Practice | Study Brew",
      "metaDescription": "Drills and exercises to sharpen your ear and pronunciation. Free to browse. No account needed.",
      "title": "Practice",
      "intro": "Drills and exercises to sharpen your ear and pronunciation. Free to browse. No account needed.",
      "drills": {
        "word-game": {
          "name": "Find the missing word",
          "description": "An English sentence has lost a word. Guess it in six tries.",
          "count": "500 words, with a new Daily word every day"
        },
        "tongue-twisters": {
          "name": "Tongue Twisters",
          "description": "Classic English tongue twisters to sharpen pronunciation.",
          "count": "6 classic drills"
        },
        "minimal-pairs": {
          "name": "Minimal Pairs",
          "description": "Word pairs that sound almost identical, except for one sound.",
          "count": "25 pairs across 5 sound contrasts"
        }
      }
    },
    "wordGame": {
      "metaTitle": "Daily Word Game for English Learners | Study Brew",
      "metaDescription": "Guess the missing five-letter word in an English sentence. A free word game with a new daily word and more to play. No sign-up needed.",
      "title": "Find the missing word",
      "missingWord": "missing word",
      "daily": "Daily word",
      "extra": "Extra word",
      "showHint": "Show hint",
      "extraNumbered": "Extra word {n}",
      "streakOne": "Streak: {n} day",
      "streakMany": "Streak: {n} days",
      "tryCount": "Try {n} of {total}",
      "board": "Your guesses",
      "keyboard": "Keyboard",
      "enter": "Enter",
      "deleteLetter": "Delete letter",
      "typeHint": "Type on your own keyboard, or click or tap the letters.",
      "right": "Right letter, right place",
      "misplaced": "Right letter, wrong place",
      "absent": "Not in the word",
      "tooShort": "Type five letters first.",
      "notInList": "That word is not in our word list.",
      "won": "You found the word!",
      "lost": "No tries left. This was the word:",
      "next": "Next word",
      "share": "Share result",
      "copied": "Copied",
      "copyFailed": "Copying did not work. Please try again.",
      "save": "Save this word",
      "saveNote": "You need a free account to save words.",
      "readStory": "Read the story",
      "finishedTitle": "You played every word",
      "finishedText": "A new Daily word is waiting tomorrow. You can also play all the other words again.",
      "replay": "Play again"
    },
    "minimalPairs": {
      "metaTitle": "Minimal Pairs Practice | Study Brew",
      "metaDescription": "Word pairs that sound almost identical except for one sound. Sharpen your ear for tricky English contrasts.",
      "eyebrow": "Practice \u00b7 train your ear",
      "titleLine1": "Hear the",
      "titleLine2": "difference.",
      "intro": "Pairs of words that sound almost the same except for one sound. Listen to both, say both, then test your ear.",
      "groupsAria": "Sound groups",
      "playWord": "Play {word}",
      "vs": "vs",
      "groups": {
        "Short/Long Vowels": {
          "label": "Ship / sheep",
          "tip": "Short I vs long EE: keep the short one quick and relaxed, and stretch the long one."
        },
        "L vs R": {
          "label": "L vs R",
          "tip": "For L, touch the tongue tip behind your top teeth. For R, don't touch anything and curl the tongue back a little."
        },
        "TH Sounds": {
          "label": "TH sounds",
          "tip": "For TH, put the tip of your tongue between your teeth and blow gently. S and F never need your tongue out."
        },
        "V vs W": {
          "label": "V vs W",
          "tip": "For V, your top teeth touch your bottom lip and buzz. For W, round your lips and don't use your teeth."
        },
        "Final Consonant Voicing": {
          "label": "Final sounds",
          "tip": "The last sound changes the word. Make it clear: a short stop for P/T/K/S, a voiced buzz for B/D/G/Z."
        }
      },
      "quiz": {
        "heading": "Can you hear it?",
        "question": "Which word did you hear?",
        "press": "Press play, then pick the word.",
        "playAria": "Play the word",
        "playAgain": "Play again",
        "right": "Right.",
        "wrong": "Not quite. It was {word}.",
        "round": "Round {n} of {total}",
        "done": "You heard {score} of {total}.",
        "perfect": "Perfect ears.",
        "tryAgain": "Have another go, or try a different sound.",
        "again": "Play again",
        "note": "Uses your device's voice, so it may sound a little different on each phone."
      },
      "noSpeech": {
        "heading": "Can you hear it?",
        "body": "Your browser can't play words out loud, so the listening quiz is turned off. You can still read each pair out loud and feel the difference."
      }
    },
    "tongueTwisters": {
      "metaTitle": "Tongue Twisters Practice | Study Brew",
      "metaDescription": "Classic English tongue twisters to sharpen your pronunciation, sound by sound.",
      "eyebrow": "Practice \u00b7 say it out loud",
      "titleLine1": "Twist your",
      "titleLine2": "tongue.",
      "intro": "30 classic English tongue twisters, the ones native speakers grew up tripping over. Start slow, read it three times, then speed up.",
      "filterLabel": "Filter by difficulty",
      "filters": { "all": "All", "easy": "Easy", "medium": "Medium", "hard": "Hard" },
      "difficulty": { "Easy": "Easy", "Medium": "Medium", "Hard": "Hard" },
      "listAria": "Tongue twisters",
      "focusPrefix": "Focus: ",
      "focusSounds": "Focus sounds",
      "speedLabel": "Speed",
      "colon": ": ",
      "speeds": { "Slow": "Slow", "Normal": "Normal", "Fast": "Fast" },
      "speedHints": {
        "Slow": "One word at a time.",
        "Normal": "Like you're talking to a friend.",
        "Fast": "As fast as you can, without tripping."
      },
      "nextLine": "Next line \u2192",
      "readTimes": "Read it 3 times",
      "readAria": "Read {n} of {total}",
      "doneTitle": "Nice! Try it faster.",
      "nextTwister": "Next twister \u2192",
      "tipPrefix": "Tip for {focus}:",
      "keyboard": "Enter or Space: next line \u00b7 \u2191 \u2193: previous or next twister",
      "notes": {
        "fiveTimesFast": "Say it five times fast.",
        "keepGoing": "Keep going as long as you can.",
        "repeatMany": "Repeat as many times as you can without tripping up."
      },
      "tips": {
        "S / SH": "For S, your tongue sits just behind your top teeth and your lips are relaxed. For SH, round your lips a little and pull your tongue back.",
        "P": "Close your lips, then let a small puff of air out. Hold a hand in front of your mouth: you should feel it on every P.",
        "W / CH": "For W, round your lips like a small O. For CH, start with your tongue on the roof of your mouth, then release it with a short burst.",
        "F / W": "For F, your top teeth gently touch your bottom lip. For W, your teeth don't touch anything: just round your lips.",
        "SL": "Say the S first, then let your tongue tip move up for the L. Keep the S short.",
        "R / L": "For L, your tongue tip touches just behind your top teeth. For R, your tongue doesn't touch anything: curl it back a little.",
        "SH / S / CH": "For S, smile a little and keep your tongue behind your teeth. For SH, round your lips. For CH, start like a T, then slide into SH.",
        "SH / EE": "Round your lips for SH, then pull them into a wide smile for the long EE.",
        "S / CR": "Keep the S short. For CR, start with K at the back of your mouth, then curl your tongue back for the R.",
        "F / T / D": "For F, your top teeth touch your bottom lip. T and D tap the same spot behind your top teeth; D just uses your voice.",
        "F": "Top teeth gently on your bottom lip, then blow. If your lips close, it becomes a P.",
        "K": "Lift the back of your tongue to the roof of your mouth, then let a small puff of air out.",
        "T": "Tap your tongue tip just behind your top teeth, quick and light.",
        "B": "Close your lips and use your voice. B is like P, but softer.",
        "N / Y": "For N, your tongue tip touches behind your top teeth. \u201cUnique\u201d and \u201cyou\u201d start with a Y sound, like a quick EE.",
        "B / T": "Close your lips for B. In the middle of a word, keep the T light: butter, better, bitter.",
        "P / K": "P is made with your lips, K at the back of your mouth. Switch cleanly between front and back.",
        "F / SH": "For F, your top teeth touch your bottom lip. For SH, round your lips and pull your tongue back.",
        "L": "Touch your tongue tip just behind your top teeth for every L, also at the end of a word.",
        "CL / CR": "Both start with K at the back of your mouth. For L, touch behind your teeth. For R, don't touch anything.",
        "T / B": "Switch between your tongue (T) and your lips (B). Keep the OY sound round and clear.",
        "R / W / ST": "For W, round your lips. For R, curl your tongue back without touching. In \u201cwristwatch\u201d, don't skip the ST.",
        "L / W / TH": "L: tongue tip behind your top teeth. W: round your lips. TH: tongue tip between your teeth.",
        "TH": "Put your tongue tip lightly between your teeth and blow. It shouldn't sound like S, F or T.",
        "R / L / W": "Three shapes: L touches behind your teeth, R curls back without touching, W rounds your lips."
      },
      "storiesHeading": "Hear these sounds in real stories",
      "storiesSub": "Slow, clear English stories. Listen and read along.",
      "browseAll": "Browse all stories",
      "saveWords": "Save the words you tap and review them later."
    }
  },
  "demo": {
    "title": "Try Study Brew: Live Demo, No Sign-up",
    "description": "Try Study Brew in your browser with a sample story. Tap a word, save it, change its meaning and review it. No sign-up, and nothing is saved when you leave.",
    "eyebrow": "Live demo \u00b7 No sign-up",
    "h1": "Try Study Brew right here.",
    "lead": "This works like the real app, with a sample story. Tap a word, save it and review it. Nothing is saved when you leave.",
    "ctaHeading": "Like how it feels? It's better with your own notes.",
    "ctaBody": "Free to start: every story, read and practice game, up to {limit} saved words and nothing to set up.",
    "ctaPricing": "See pricing",
    "playground": {
      "tryHeading": "Things to try",
      "trySub": "Follow along, in any order",
      "stepTap": "Tap a word",
      "stepSave": "Save it",
      "stepChange": "Change a meaning (try \u201cstall\u201d)",
      "stepReview": "Review your words",
      "doneSr": " (done)",
      "appAria": "Study Brew demo",
      "navAria": "Demo app",
      "navToday": "Today",
      "navStories": "Stories",
      "navReads": "Reads",
      "navReview": "Review",
      "navWords": "Words & Flashcards",
      "sampleNote": "Sample story. Edits reset when you leave.",
      "reset": "Reset demo",
      "storyMeta": "B1-B2 \u00b7 Sample story",
      "tapHint": "Tap any underlined word.",
      "wordsHeading": "Words & Flashcards",
      "noWords": "No saved words yet.",
      "goToStory": "Go to the story and save a few",
      "reviewHeading": "Review now",
      "nothingToReview": "Nothing to review yet.",
      "saveFromStory": "Save a few words from the story",
      "allDone": "All done",
      "reviewAgain": "Review again",
      "tapToShow": "Tap to show the meaning",
      "again": "Again",
      "gotIt": "Got it",
      "panelEmpty": "Tap a word to see its meaning. Save the ones you want to keep.",
      "levelAria": "Meaning level",
      "simple": "simple",
      "advanced": "advanced",
      "changeMeaning": "Change meaning",
      "saveWord": "Save word",
      "saved": "Saved \u2713",
      "oneMeaning": "This word has one meaning.",
      "allDoneNote": "You tried it all. It's better with your own notes and stories.",
      "showMeaningAria": "{word}: show meaning",
      "meaningsAria": "Meanings of {word}",
      "cardAria": "{word}. Show the meaning"
    }
  },
  "beta": {
    "title": "Study Brew Beta invite",
    "description": "You're invited to the Study Brew Beta. Sign up free and use your code to get Study Brew Plus free, for life.",
    "badge": "Beta invite",
    "h1": "You're invited to the Study Brew Beta.",
    "lead": "Get Study Brew Plus free, for life. Unlimited words, notebooks and decks.",
    "codeLabel": "Your code",
    "stepsHeading": "How to use your code",
    "step1": "Sign up free",
    "step2": "Open Settings \u2192 Plan",
    "step3": "Paste the code",
    "cta": "Sign up free",
    "copy": "Copy",
    "copied": "Copied",
    "copyAria": "Copy code {code}",
    "copiedAria": "Code copied",
    "haveAccount": "Already have an account?",
    "login": "Log in"
  },
  "waitlistConfirm": {
    "title": "Confirm your spot | Study Brew",
    "badge": "Waitlist",
    "successHeading": "You're confirmed.",
    "successBody": "You're on the tutor waitlist. We'll email you when the tutor workspace is ready.",
    "successLink": "Back to homepage",
    "invalidHeading": "This link is invalid or has expired.",
    "invalidBody": "Confirm links expire after 48 hours.",
    "invalidLink": "Try again"
  },
  /** Labels inside the preview pictures (beta steps, tutor board, student steps, PDF panel). */
  pictureLabels: {
    beta: {
      settings: "Settings",
      account: "Account",
      plan: "Plan",
      haveCode: "Have a code?",
      redeem: "Redeem",
    },
    tutor: {
      students: "Students",
      lesson: "Lesson {n}",
      sees: "{name} sees this",
      privateNotes: "Private notes",
      onlyYou: "Only you",
    },
    student: { pages: "pages {a} to {b}", wordsSaved: "words saved", review: "Review", minutes: "{n} minutes" },
    pdfPages: "{n} pages",
  },
};

export type Dict = typeof en;
