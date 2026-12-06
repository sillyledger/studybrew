// Help Center topics and articles, in the order they appear in the sidebar
// and in Previous / Next links. Set live: true once an article page exists
// at /help/[topic]/[article].

export type HelpDot = "teal" | "blue" | "coral" | "yellow";

export type HelpArticle = {
  topic: string;
  slug: string;
  title: string;
  description: string;
  live: boolean;
  /** Extra words people might search for (help search only, never shown). */
  keywords?: string[];
};

export type HelpTopic = {
  slug: string;
  title: string;
  dot: HelpDot;
  /** Short intro shown on the topic page and used as its meta description. */
  intro: string;
  articles: HelpArticle[];
};

type ArticleInput = Omit<HelpArticle, "topic" | "live"> & { live?: boolean };

function topic(slug: string, title: string, dot: HelpDot, intro: string, articles: ArticleInput[]): HelpTopic {
  return {
    slug,
    title,
    dot,
    intro,
    articles: articles.map((a) => ({ ...a, topic: slug, live: a.live ?? false })),
  };
}

export const HELP_TOPICS: HelpTopic[] = [
  topic("getting-started", "Getting started", "teal", "First five minutes, guest mode, making an account.", [
    {
      slug: "get-started-in-5-minutes",
      title: "Get started in 5 minutes",
      description: "Save your first word in about a minute, no account needed.",
      live: true,
      keywords: ["start", "begin", "first word", "quick start", "how to use", "new"],
    },
    {
      slug: "trying-without-an-account",
      title: "Trying it without an account",
      description: "What you can do as a guest, and how to keep your words.",
      live: true,
      keywords: ["guest", "no account", "sign up", "register", "keep words", "email"],
    },
    {
      slug: "using-on-your-phone",
      title: "Using it on your phone",
      description: "Use Study Brew in your phone's browser.",
      live: true,
      keywords: ["phone", "mobile", "iphone", "android", "home screen", "app"],
    },
  ]),
  topic("notes-notebooks", "Notes & notebooks", "blue", "Importing, notebooks and folders, search and trash.", [
    {
      slug: "import-into-a-note",
      title: "Import into a note",
      description: "Bring in a web page, PDF, Word file or text.",
      live: true,
      keywords: ["import", "pdf", "word", "docx", "link", "url", "web page", "paste", "upload", "file"],
    },
    {
      slug: "notebooks-and-folders",
      title: "Notebooks & folders",
      description: "Keep your notes in notebooks and coloured folders.",
      live: true,
      keywords: ["notebook", "folder", "organise", "organize", "colour", "color", "class"],
    },
    {
      slug: "search-and-trash",
      title: "Search and trash",
      description: "Find any note fast, and get deleted ones back.",
      live: true,
      keywords: ["search", "find", "cmd k", "trash", "delete note", "restore", "undo"],
    },
  ]),
  topic("words-review", "Words & review", "coral", "Saving words, reviewing them, and exporting them.", [
    {
      slug: "tap-a-word-save-it",
      title: "Tap a word, save it",
      description: "See what a word means and save it.",
      live: true,
      keywords: ["save word", "meaning", "definition", "dictionary", "translate", "tap"],
    },
    {
      slug: "how-reviewing-works",
      title: "How reviewing works",
      description: "Flip, rate, and empty the cup each day.",
      live: true,
      keywords: ["review", "cup", "streak", "sip", "flashcard", "spaced repetition", "again", "good", "easy"],
    },
    {
      slug: "export-your-words",
      title: "Export your words",
      description: "Download your words as CSV or Excel.",
      live: true,
      keywords: ["export", "csv", "excel", "xlsx", "anki", "quizlet", "download"],
    },
  ]),
  topic("stories-audio", "Stories & audio", "yellow", "Listening to stories and saving words from them.", [
    {
      slug: "listening-to-stories",
      title: "Listening to stories",
      description: "Play stories here, on Spotify or Apple Podcasts.",
      live: true,
      keywords: ["listen", "audio", "play", "spotify", "apple podcasts", "speed", "podcast"],
    },
    {
      slug: "saving-words-from-stories",
      title: "Saving words from stories",
      description: "Save words while you read and listen.",
      live: true,
      keywords: ["story", "save word", "read", "listen"],
    },
  ]),
  topic("account-plans", "Account & plans", "teal", "Free and Plus, and beta codes.", [
    {
      slug: "free-and-plus",
      title: "Free and Plus",
      description: "What each plan includes.",
      live: true,
      keywords: ["price", "plan", "plus", "free", "limits", "pay", "subscription", "cancel", "upgrade", "alipay", "china"],
    },
    {
      slug: "beta-codes",
      title: "Beta codes",
      description: "Turn on Plus with a beta code.",
      live: true,
      keywords: ["code", "beta", "redeem", "lifetime", "promo"],
    },
  ]),
  topic("privacy-data", "Privacy & data", "blue", "What Study Brew stores, and how to export or delete it.", [
    {
      slug: "what-study-brew-stores",
      title: "What Study Brew stores",
      description: "What we keep, and what we never do.",
      live: true,
      keywords: ["privacy", "data", "ai", "ads", "cookies", "safe"],
    },
    {
      slug: "export-or-delete-your-data",
      title: "Export or delete your data",
      description: "Download your words or delete your account.",
      live: true,
      keywords: ["delete account", "export", "download", "remove", "gdpr", "close account"],
    },
  ]),
];

export const HELP_ARTICLES: HelpArticle[] = HELP_TOPICS.flatMap((t) => t.articles);

export function helpArticleHref(article: Pick<HelpArticle, "topic" | "slug">): string {
  return `/help/${article.topic}/${article.slug}`;
}

/** Meta descriptions for the topic pages (search results only; the page shows
    the shorter intro). Plain sentences, under 160 characters. */
export const HELP_TOPIC_META_DESCRIPTIONS: Record<string, string> = {
  "getting-started":
    "How to start with Study Brew: save your first word in a minute, try it as a guest without an account, and use it on your phone.",
  "notes-notebooks":
    "How to import web pages, PDFs, Word files and text into notes, keep them in notebooks and folders, and search or restore them.",
  "words-review":
    "How to tap a word to see its meaning and save it, review your words each day, and export them as CSV or Excel.",
  "stories-audio":
    "How to listen to Study Brew stories here, on Spotify or on Apple Podcasts, and save new words while you read and listen.",
  "account-plans":
    "What the Free and Plus plans include, and how to turn on Plus with a beta code.",
  "privacy-data":
    "What Study Brew stores and never does with your data, and how to download your words or delete your account.",
};

export function helpTopicHref(slug: string): string {
  return `/help/${slug}`;
}

export function getHelpTopic(slug: string): HelpTopic | undefined {
  return HELP_TOPICS.find((t) => t.slug === slug);
}

/** Number of live articles in a topic. */
export function helpTopicCount(slug: string): number {
  return getHelpTopic(slug)?.articles.filter((a) => a.live).length ?? 0;
}

export function getHelpArticle(topicSlug: string, articleSlug: string): HelpArticle | undefined {
  return HELP_ARTICLES.find((a) => a.topic === topicSlug && a.slug === articleSlug);
}

/** The nearest live articles before and after this one, in HELP_ARTICLES order. */
export function getHelpNeighbours(topicSlug: string, articleSlug: string) {
  const live = HELP_ARTICLES.filter((a) => a.live);
  const i = live.findIndex((a) => a.topic === topicSlug && a.slug === articleSlug);
  if (i === -1) return { prev: undefined, next: undefined };
  return { prev: live[i - 1], next: live[i + 1] };
}
