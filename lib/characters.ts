export interface Character {
  slug: string;
  name: string;
  role: string;
  // Short line shown on the character card in /stories
  description: string;
  // Longer paragraph shown on the character detail page
  bio: string;
  tags: string[];
  color: string;
  // Set to true once a real illustration exists at /public/characters/{slug}.svg
  hasAvatar: boolean;
  // Set to true while the character has no published stories yet
  comingSoon?: boolean;
  // Optional text for a coming-soon character, e.g. "Joins in season 2, January 2027".
  // Without it, the generic "coming soon" text and "Soon" pill are used.
  comingSoonLabel?: string;
  // Hides the corner pill ("Season 2" / "Soon") on the polaroid card
  hideSoonPill?: boolean;
  // Overrides the polaroid card link on /stories, e.g. to point straight at a published story
  href?: string;
  // Which audio show the character belongs to: Study Brew (everyday) or Story Brew (bedtime)
  show: "study" | "story";
  // Possessive pronoun, as the bio uses it ("Start with her first story")
  possessive: "her" | "his" | "their";
  // Meta description for the character page. Without it, the bio's first sentence is used.
  metaDescription?: string;
  // Small pill in the character page hero, e.g. "Season 2 · January 2027".
  heroBadge?: string;
  // Line under the character's episode list (or in place of it while there are none),
  // e.g. "New Elowen stories start in Season 2, January 2027." Setting it also lets
  // published stories show on the page while the character is comingSoon.
  seasonNote?: string;
  // Hero category label ("Story Brew · Bedtime") to use before the character has stories.
  category?: string;
}

export const characters: Character[] = [
  {
    slug: "anna",
    name: "Anna",
    role: "The Curious Traveller",
    description: "28, freelance photographer. Always exploring.",
    bio: "Anna is a 28-year-old freelance photographer who is always exploring new places. She notices small details other people miss, and she is never afraid to ask questions or start a conversation with a stranger.",
    tags: ["28 years old", "Freelance photographer", "Curious"],
    color: "#F0997B", // coral token (tailwind `coral`), same as her avatar ring
    hasAvatar: true,
    show: "study",
    possessive: "her",
  },
  {
    slug: "daniel",
    name: "Daniel",
    role: "The Quiet Problem-Solver",
    description: "31, developer. Works from home with his cat Biscuit.",
    bio: "Daniel is a 31-year-old developer who works from home with his cat Biscuit. He thinks before he speaks, likes routine, and finds calm, practical solutions to everyday problems.",
    tags: ["31 years old", "Developer", "Works from home"],
    color: "#7EB8C9",
    hasAvatar: true,
    show: "study",
    possessive: "his",
  },
  {
    slug: "lisa",
    name: "Lisa",
    role: "The New Starter",
    description: "26, marketing assistant. Just started a new job.",
    bio: "Lisa is a 26-year-old marketing assistant who has just started at a small design studio. Before that, she worked in a bookshop for three years. She gets nervous before big moments, but she asks questions, learns fast and always finds her feet.",
    tags: ["26 years old", "Marketing assistant", "New starter"],
    color: "#9DB7E0",
    hasAvatar: true,
    show: "study",
    possessive: "her",
  },
  {
    slug: "chloe",
    name: "Chloe",
    role: "The Student Abroad",
    description: "A student from Japan, starting a year abroad.",
    bio: "Chloe is 23 and comes from Japan. She has just moved abroad to study for a year, and everything is new: the buses, the supermarket, the way people make small talk. She's quiet at first, but very curious. Her phone is full of photos of signs and menus she wants to understand. Her stories are about the small, brave moments of life in a new country: opening a bank account, finding a flatmate, and saying yes to a party when she'd rather stay home.",
    tags: ["23 years old", "Year abroad", "From Japan"],
    color: "#F2C46B",
    hasAvatar: true,
    comingSoon: true,
    show: "study",
    possessive: "her",
  },
  {
    slug: "marco",
    name: "Marco",
    role: "The Friendly Neighbour",
    description: "28, community worker. Always cooking for others.",
    bio: "Marco is a 28-year-old community worker who is always cooking for others. He knows everyone on his street by name, and his door is never really closed.",
    tags: ["28 years old", "Community worker", "Always cooking"],
    color: "#A8D5A2",
    hasAvatar: true,
    comingSoon: true,
    comingSoonLabel: "Joins in season 2, January 2027",
    show: "study",
    possessive: "his",
  },
  {
    slug: "luna",
    name: "Luna",
    role: "The Wandering Cat",
    description: "Travels with a worn notebook and favourite scarf.",
    bio: "Luna is a cat who travels with a worn notebook and her favourite scarf. She turns up in the most unexpected places, and somehow always finds her way into someone else's story.",
    tags: ["Wandering", "Notebook", "Favourite scarf"],
    color: "#B8A9E8",
    hasAvatar: true,
    show: "story",
    possessive: "her",
  },
  {
    slug: "princess-maja",
    name: "Princess Maja",
    role: "The Hopeful Princess",
    description: "A princess who keeps her hopes close to her chest.",
    bio: "Princess Maja lives in a world of wooden furniture and old stone walls, but her heart is set on something bigger than the life she was born into. She writes, she waits, and she is braver than she looks.",
    tags: ["Princess", "Bedtime Stories", "Hopeful"],
    color: "#E29B9B",
    hasAvatar: true,
    show: "story",
    possessive: "her",
  },
  {
    slug: "caspian",
    name: "Caspian",
    role: "The Young Wizard",
    description: "A kind young wizard who is still learning his magic.",
    bio: "Caspian is a young wizard in a green coat. He lives in a tall tower above a quiet village. He is curious and kind, and he loves to help. His magic is strong, but he is still learning, and sometimes a spell goes a little wrong. At night, he helps anyone who needs him, from a lost cloud to a little dragon who is afraid of the dark. His tower is the closest place to the sky, so he often meets Elowen, the Star Helper.",
    tags: ["Curiosity", "Kindness", "Learning magic", "Helping others", "Small discoveries"],
    color: "#7CACDD",
    hasAvatar: true,
    show: "story",
    possessive: "his",
    metaDescription:
      "Meet Caspian, a kind young wizard who is still learning his magic. Calm B1–B2 English bedtime stories from Story Brew.",
  },
  {
    slug: "elowen",
    name: "Elowen",
    role: "The Star Helper",
    description: "A dreamy, brave girl who helps the stars at night.",
    bio: "Elowen is a girl who could not sleep. One night, a little gold star came to her window and took her to a quiet meadow in the sky, where the stars live. Now she is a Star Helper. When a star needs her, the little star comes to her window again. She lives in a magic valley, and she often crosses paths with Caspian, the young wizard in the tower. Her stories are calm night adventures about kindness, small wishes and happy memories.",
    tags: ["Night sky", "Kindness", "Quiet courage", "Small wishes", "Happy memories"],
    color: "#9A93E0",
    hasAvatar: true,
    comingSoon: true,
    comingSoonLabel: "Joins in season 2, January 2027",
    hideSoonPill: true,
    heroBadge: "Season 2 · January 2027",
    seasonNote: "New Elowen stories start in Season 2, January 2027.",
    category: "Bedtime",
    show: "story",
    possessive: "her",
    metaDescription:
      "Meet Elowen, a dreamy girl who helps the stars at night. Calm B1–B2 English bedtime stories from Story Brew, coming in Season 2.",
  },
];

/** Pill on polaroid/character cards: "Season 2" when the label names a season, else "Soon". */
export function comingSoonPill(char: Character): string {
  const season = char.comingSoonLabel?.match(/season\s+(\d+)/i);
  return season ? `Season ${season[1]}` : "Soon";
}

/** Sentence for the character page, e.g. "Marco joins in season 2, January 2027." */
export function comingSoonSentence(char: Character): string {
  const label = char.comingSoonLabel?.trim().replace(/\.$/, "");
  if (!label) return `${char.name}'s first stories are coming soon.`;
  return `${char.name} ${label.charAt(0).toLowerCase()}${label.slice(1)}.`;
}

export function getCharacter(slug: string): Character | undefined {
  return characters.find((c) => c.slug === slug);
}
