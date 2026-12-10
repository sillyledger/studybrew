// All content for the public roadmap page (/roadmap) lives here.
// Edit this file to update the roadmap; the page itself never needs changing.
// Section counts and the beta cup on the page are calculated from this data.

export type Stage = "brewing" | "next" | "served" | "someday";

export type RoadmapItem = {
  title: string;
  description: string;
  stage: Stage;
  /** Free text shown next to the item, e.g. "Started Nov 11", "Up next", "Sep". */
  date?: string;
  /** When set, a "Build log ↗" link is shown. Leave out to hide it. */
  buildLogUrl?: string;
  /** Only used for "brewing" items: how many steps are done out of the total. */
  progress?: { done: number; total: number };
};

export type BetaMilestone = {
  title: string;
  done: boolean;
};

/** Shown in the page header: "Public roadmap, updated …". */
export const ROADMAP_UPDATED = "Dec 10, 2026";

/** Milestones on the road to beta. The cup fills by done / total. */
export const BETA_MILESTONES: BetaMilestone[] = [
  { title: "Notes and notebooks", done: true },
  { title: "Tap a word and save it", done: true },
  { title: "New design", done: true },
  { title: "One home for your words", done: true },
  { title: "Review that sticks", done: true },
  { title: "A library to read from", done: true },
  { title: "Listen while you read", done: true },
  { title: "Works from anywhere", done: true },
];

/** Section copy for each stage, in the order the sections appear on the page. */
export const STAGES: {
  stage: Stage;
  tag: string;
  heading: string;
  text: string;
}[] = [
  {
    stage: "brewing",
    tag: "● Brewing now",
    heading: "On the stove.",
    text: "Being built right now. Fewer features, done properly.",
  },
  {
    stage: "next",
    tag: "○ Next pour",
    heading: "Coming soon.",
    text: "Decided and lined up. These start once the current brew is done.",
  },
  {
    stage: "served",
    tag: "✓ Served",
    heading: "In your cup.",
    text: "Live in the app today.",
  },
  {
    stage: "someday",
    tag: "Someday",
    heading: "On the shelf.",
    text: "Ideas we like. Not scheduled yet.",
  },
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  // Brewing now
  {
    stage: "brewing",
    title: "The Study Brew Dictionary",
    description:
      "Our own dictionary, built for learners. It grows from our stories and reads, and from the words learners look up.",
    date: "Started Nov 25",
  },
  {
    stage: "brewing",
    title: "Simplified Chinese (简体)",
    description:
      "The website first, then the app. Tap a word to see its meaning in Chinese.",
    date: "Started Nov 19",
  },

  // Next pour
  {
    stage: "next",
    title: "A daily word game",
    description: "One short word puzzle a day. Play, share, and save the words you learn.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "Reads picked for you",
    description: "See how much of a text you already know, and get the right next read.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "Sign in with an email code",
    description:
      "No password needed. Type your email, get a 6-digit code, and you're in. Works with QQ Mail too.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "Traditional Chinese (繁體)",
    description: "The same site and app for readers in Taiwan and Hong Kong.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "Dutch",
    description: "The site and app in Dutch.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "French",
    description: "The site and app in French.",
    date: "Planned",
  },
  {
    stage: "next",
    title: "German",
    description: "The site and app in German.",
    date: "Planned",
  },

  // Served, newest first
  {
    stage: "served",
    title: "Works on your phone",
    description: "Sign up, read and listen, save words, review and write notes on any phone browser.",
    date: "Dec 8",
  },
  {
    stage: "served",
    title: "Pay with Alipay in mainland China",
    description:
      "You can now pay for Plus with Alipay in mainland China, on the yearly plan or the one-year option that doesn't renew. Card works too.",
    date: "Dec 6",
  },
  {
    stage: "served",
    title: "Plans and pricing",
    description: "Free and Plus are live. You can buy Plus as a yearly plan.",
    date: "Nov 30",
  },
  {
    stage: "served",
    title: "A much bigger dictionary",
    description:
      'Meanings for about 156,000 words and phrases, from open dictionaries. Phrases like "look after" and forms like "ran" now work too.',
    date: "Nov 25",
  },
  {
    stage: "served",
    title: "Invite-only beta",
    description: "Sign up free.",
    date: "Nov 19",
  },
  {
    stage: "served",
    title: "Stories you can try",
    description:
      "Read any public story, tap a word to see what it means, and save it with a free account.",
    date: "Nov 18",
  },
  {
    stage: "served",
    title: "Settings that fit you",
    description:
      "Pick a daily goal, choose how saved words are underlined, and show definitions under words.",
    date: "Nov 16",
  },
  {
    stage: "served",
    title: "Story Valley for kids",
    description: "Easy A1–A2 stories with Sara, Lucy and Tom, made to share with your child.",
    date: "Nov 15",
  },
  {
    stage: "served",
    title: "Ready for China",
    description:
      "Stories, words and sign-in all load from Study Brew itself, so nothing is blocked.",
    date: "Nov 15",
  },
  {
    stage: "served",
    title: "Listen while you read",
    description: "Play every story right next to the text, with speed control. No Spotify needed.",
    date: "Nov 15",
  },
  {
    stage: "served",
    title: "A library to read from",
    description: "Stories with your favourite characters, and short reads by level and topic.",
    date: "Nov 15",
  },
  {
    stage: "served",
    title: "Save words while you read",
    description:
      "Words you tap in a read go into your words, and come back in Review the next day.",
    date: "Nov 14",
  },
  {
    stage: "served",
    title: "Your first five minutes",
    description:
      "Start without an account, read a short story and save your first word in a minute.",
    date: "Nov 14",
  },
  {
    stage: "served",
    title: "Import into notes",
    description: "Bring in a web page, a PDF, a Word or text file, or pasted text as a note.",
    date: "Nov 14",
  },
  {
    stage: "served",
    title: "Your account",
    description:
      "Make an account, reset your password, or delete your account and all your data.",
    date: "Nov 14",
  },
  {
    stage: "served",
    title: "One home for your words",
    description:
      "Every word and phrase in one place, with its status, next review, filters and export to CSV or Excel.",
    date: "Nov 13",
  },
  {
    stage: "served",
    title: "Review that sticks",
    description:
      "Daily reviews around a cup that fills as words wait for you, with real streaks and weekly progress.",
    date: "Nov 12",
  },
  {
    stage: "served",
    title: "Simple definitions",
    description:
      "Easy definitions written for learners, for 52,000 words. Switch to advanced any time.",
    date: "Nov 12",
  },
  {
    stage: "served",
    title: "Search everything",
    description: "Find any note or notebook in a second, with ⌘K from anywhere.",
    date: "Nov 12",
  },
  {
    stage: "served",
    title: "A safer Trash",
    description:
      "Deleted notes and notebooks wait 30 days, and notes move between notebooks with their words.",
    date: "Nov 12",
  },
  {
    stage: "served",
    title: "Notes replace Paste",
    description: "One simple way in: New note. Paste or write any English text and save words.",
    date: "Nov 11",
  },
  {
    stage: "served",
    title: "Settings",
    description: "Change your name and password from one simple window.",
    date: "Nov 11",
  },
  {
    stage: "served",
    title: "New design",
    description: "A calmer app built around stories and notes, with a new sidebar and Today page.",
    date: "Nov 10",
  },
  {
    stage: "served",
    title: "Tap a word, save it",
    description: "Built-in definitions on every word. Save the ones you don't know with one tap.",
    date: "Sep",
  },
  {
    stage: "served",
    title: "Notebooks and folders",
    description: "Keep your notes organised by topic, class or goal.",
    date: "Sep",
  },

  // Someday
  {
    stage: "someday",
    title: "Short conversations",
    description: "Everyday English dialogues, a new series.",
  },
  {
    stage: "someday",
    title: "Profile photos",
    description: "Make your account yours.",
  },
  {
    stage: "someday",
    title: "Apps for iPad, iPhone and Mac",
    description: "Study Brew on every device, even offline.",
  },
  {
    stage: "someday",
    title: "Sign in with WeChat",
    description: "One tap to sign in for learners in China.",
  },
  {
    stage: "someday",
    title: "Useful phrases",
    description: "Practise the everyday expressions from each story.",
  },
];

export function itemsForStage(stage: Stage): RoadmapItem[] {
  return ROADMAP_ITEMS.filter((item) => item.stage === stage);
}

export function betaProgress() {
  const total = BETA_MILESTONES.length;
  const done = BETA_MILESTONES.filter((m) => m.done).length;
  return { done, total, fraction: total === 0 ? 0 : done / total };
}
