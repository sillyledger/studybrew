// The five shows on /topics. One array so a later step can flip a show to
// "live", add /topics/<slug> and put episodes under /topics/<slug>/<episode>
// the same way Stories works. No routes are generated from this yet.
//
// `copy` is the key into dict.topics.shows; the English name/description/length
// here are the fallback and the single source for the show's identity.

export type TopicShowStatus = "soon" | "live";

export type TopicShow = {
  slug: string;
  name: string;
  copy: "echoRoom" | "xVsY" | "goodMorning" | "stupidHit" | "newA2";
  level: string;
  description: string;
  length: string;
  colour: string;
  status: TopicShowStatus;
};

export const TOPIC_SHOWS: readonly TopicShow[] = [
  {
    slug: "echo-room",
    name: "Echo Room",
    copy: "echoRoom",
    level: "B2",
    description: "Ordinary life, talked through at a natural pace.",
    length: "About 6 minutes",
    colour: "#F0997B",
    status: "soon",
  },
  {
    slug: "x-vs-y",
    name: "X vs Y",
    copy: "xVsY",
    level: "B1",
    description: "Two things compared, like Tetris and today's games.",
    length: "2 to 3 minutes",
    colour: "#74b6ea",
    status: "soon",
  },
  {
    slug: "good-morning-with-pieter",
    name: "Good Morning with Pieter",
    copy: "goodMorning",
    level: "A2",
    description: "A few minutes to start your day.",
    length: "2 to 3 minutes",
    colour: "#efc36c",
    status: "soon",
  },
  {
    slug: "stupid-hit",
    name: "Stupid Hit",
    copy: "stupidHit",
    level: "B2",
    description: "The story of a stupid hit, and whether it survived.",
    length: "4 to 5 minutes",
    colour: "#e88aa6",
    status: "soon",
  },
  {
    slug: "new-a2-show",
    name: "New A2 show",
    copy: "newA2",
    level: "A2",
    description: "More easy listening. Name still to come.",
    length: "",
    colour: "#8d8d94",
    status: "soon",
  },
];
