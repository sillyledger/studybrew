// Words for the /demo story. Every meaning below comes from the app's real
// dictionary (studybrew-app, lib/dictionary-server.ts: lookupDefinition and
// getMeaningOptions), looked up on 2026-12-09 and copied here so the demo
// needs no network calls. Nothing is written or generated.
//
// "src" notes where each text came from: "Simple" is Simple English
// Wiktionary, "WordNet" is Open English WordNet (the Advanced dictionary),
// "Study Brew" is the app's own words-to-know meanings.

export type Sense = {
  pos: string;
  simple: string;
  advanced: string;
};

export type DemoWord = {
  /** Key used in the story text. */
  key: string;
  /** The form shown in the story. */
  surface: string;
  /** Base form shown in the panel. */
  word: string;
  senses: Sense[];
};

export const DEMO_WORDS: Record<string, DemoWord> = {
  umbrella: {
    key: "umbrella",
    surface: "umbrella",
    word: "umbrella",
    senses: [
      {
        pos: "noun",
        // Simple: lookupDefinition("umbrella", "simple")
        simple: "An umbrella is a tool to keep you dry when it rains. You hold it over your head.",
        // Advanced: WordNet, 1st noun sense in getMeaningOptions. The app's
        // Advanced default is the military-planes sense, which doesn't fit.
        advanced: "a lightweight handheld collapsible canopy",
      },
    ],
  },
  quiet: {
    key: "quiet",
    surface: "quiet",
    word: "quiet",
    senses: [
      {
        pos: "adjective",
        // Simple: Simple Wiktionary, adjective sense (the app's plain Simple
        // default is the verb "to calm", which doesn't fit "the streets were quiet").
        simple: "Not loud; making no sound or making very little sound.",
        // Advanced: lookupDefinition("quiet", "advanced"), WordNet adjective.
        advanced: "characterized by an absence or near absence of agitation or activity",
      },
    ],
  },
  fresh: {
    key: "fresh",
    surface: "fresh",
    word: "fresh",
    senses: [
      {
        pos: "adjective",
        // Simple: lookupDefinition("fresh", "simple"). Advanced: WordNet, the default.
        simple: "If something is fresh it is not old, it is new or like new. Often this means not spoiled or rotten.",
        advanced: "recently made, produced, or harvested",
      },
      {
        pos: "adjective",
        // Simple: Simple Wiktionary 2nd sense. Advanced: WordNet.
        simple: "If water is fresh it does not have salt in it.",
        advanced: "not containing or composed of salt water",
      },
    ],
  },
  stall: {
    key: "stall",
    surface: "stall",
    word: "stall",
    senses: [
      {
        pos: "noun",
        // Simple: Study Brew meaning, the app's default for "stall" in both
        // settings. Advanced: WordNet noun sense (the app's own default text
        // is the same as Simple here, so WordNet gives the Advanced wording).
        simple: "a small table or shop at a market",
        advanced: "a booth where articles are displayed for sale",
      },
      {
        pos: "verb",
        // Simple: Simple Wiktionary verb sense. Advanced: WordNet verb sense.
        simple: "If you stall, you purposefully slow things down or make people wait because you're not ready.",
        advanced: "deliberately delay an event or action",
      },
    ],
  },
  offered: {
    key: "offered",
    surface: "offered",
    word: "offer",
    senses: [
      {
        pos: "verb",
        // Simple: lookupDefinition("offer", "simple"). Advanced: WordNet verb sense.
        simple: "If I offer something to you, that means I will give it to you if you want.",
        advanced: "present for acceptance or rejection",
      },
    ],
  },
  tasted: {
    key: "tasted",
    surface: "tasted",
    word: "taste",
    senses: [
      {
        pos: "verb",
        // Simple: Simple Wiktionary verb sense. Advanced: WordNet verb sense.
        simple: "If you taste something, you put it in your mouth to see if you like it.",
        advanced: "take a sample of",
      },
    ],
  },
};

// The story: plain strings and word keys, by paragraph.
export type Part = string | { key: string };
export const STORY: Part[][] = [
  [
    "It was a rainy morning, and Lisa walked to the market with a small ",
    { key: "umbrella" },
    ". The streets were ",
    { key: "quiet" },
    ". She wanted to buy ",
    { key: "fresh" },
    " bread and some tomatoes for dinner.",
  ],
  [
    "At the first ",
    { key: "stall" },
    ", an old man smiled and ",
    { key: "offered" },
    " her a warm roll. “It’s for free,” he said. “Try it.”",
  ],
  [
    "Lisa laughed. She ",
    { key: "tasted" },
    " the roll, and it was the best bread she had ever eaten.",
  ],
];
