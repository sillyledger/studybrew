// The rules of "Find the missing word" (/practice/word-game). Pure functions
// with no imports, so tests/word-game.test.mjs can load this file directly.

export const WORD_LENGTH = 5;
export const MAX_TRIES = 6;
/** Marks the missing word in a round's sentence (exactly once). */
export const GAP = "___";

export type Round = {
  /** Never change an id: daily.json and visitors' saved progress use it. */
  id: string;
  word: string;
  sentence: string;
  meaning: string;
  /** The English path of the story the sentence comes from. */
  story?: string;
};

export type Mark = "right" | "misplaced" | "absent";

/** Colours for one guess. A letter is only yellow as often as the answer still
    has it, after the letters in the right place are taken out. */
export function scoreGuess(guess: string, answer: string): Mark[] {
  const marks: Mark[] = Array.from(guess, () => "absent" as Mark);
  const left: Record<string, number> = {};
  for (let i = 0; i < answer.length; i++) {
    if (guess[i] === answer[i]) marks[i] = "right";
    else left[answer[i]] = (left[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < guess.length; i++) {
    if (marks[i] !== "right" && left[guess[i]] > 0) {
      marks[i] = "misplaced";
      left[guess[i]]--;
    }
  }
  return marks;
}

/** The best mark each letter has had so far, for the keyboard. */
export function keyMarks(guesses: string[], answer: string): Record<string, Mark> {
  const rank: Record<Mark, number> = { absent: 0, misplaced: 1, right: 2 };
  const keys: Record<string, Mark> = {};
  guesses.forEach((guess) => {
    scoreGuess(guess, answer).forEach((mark, i) => {
      const old = keys[guess[i]];
      if (!old || rank[mark] > rank[old]) keys[guess[i]] = mark;
    });
  });
  return keys;
}

export function isOver(guesses: string[], answer: string): boolean {
  return guesses.length >= MAX_TRIES || guesses.indexOf(answer) !== -1;
}

/* ---------- The Daily word ---------- */

/** The visitor's own calendar date, as 2026-12-31. */
export function dateKey(d: Date): string {
  const two = (n: number) => (n < 10 ? `0${n}` : String(n));
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

/** The date of the first word in daily.json. Changing it moves every Daily word. */
export const DAILY_START = "2026-12-25";

function dayNumber(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

/** The round for a date: the same everywhere, and from the start again after the last one. */
export function dailyId(key: string, daily: string[]): string {
  const n = dayNumber(key) - dayNumber(DAILY_START);
  return daily[((n % daily.length) + daily.length) % daily.length];
}

/** A random round this visitor hasn't played, or null when there are none left.
    The daily list starts again when it ends, so each of its words is a future
    Daily word: none of them ever comes up here. */
export function pickRound(
  rounds: Round[],
  daily: string[],
  played: string[],
  random: () => number = Math.random,
): Round | null {
  const skip = new Set([...daily, ...played]);
  const open = rounds.filter((r) => !skip.has(r.id));
  return open.length ? open[Math.floor(random() * open.length)] : null;
}

/* ---------- Keyboard ---------- */

export type KeyPress = string | "enter" | "backspace" | null;

/** The game key for a keydown. With a Chinese, Japanese or Korean input method
    on, `key` is "Process" or a kana / jamo, so the physical key counts then. */
export function readKey(e: { key: string; code?: string }): KeyPress {
  const code = e.code ?? "";
  if (e.key === "Enter" || code === "Enter" || code === "NumpadEnter") return "enter";
  if (e.key === "Backspace" || code === "Backspace") return "backspace";
  // Full-width letters (ａ) count as plain ones.
  const key = e.key.normalize("NFKC");
  if (/^[a-z]$/i.test(key)) return key.toLowerCase();
  // Any other Latin character (é, ß) or a named key (Tab, Dead) is not a letter.
  const typedByInputMethod = key === "Process" || key === "Unidentified" || /^[^\u0000-\u024f]$/.test(key);
  const physical = /^Key([A-Z])$/.exec(code);
  return typedByInputMethod && physical ? physical[1].toLowerCase() : null;
}

/* ---------- Sharing ---------- */

const SQUARES: Record<Mark, string> = { right: "🟩", misplaced: "🟨", absent: "⬛" };

/** "4/6", or "X/6" after a loss. */
export function scoreText(guesses: string[], answer: string): string {
  return `${guesses.indexOf(answer) === -1 ? "X" : guesses.length}/${MAX_TRIES}`;
}

/** What "Share result" copies: never the word or the letters. */
export function shareText(heading: string, guesses: string[], answer: string, url: string, hint = false): string {
  const rows = guesses.map((g) => scoreGuess(g, answer).map((m) => SQUARES[m]).join(""));
  return [`${heading} ${scoreText(guesses, answer)}${hint ? " 💡" : ""}`, "", ...rows, "", url].join("\n");
}

/* ---------- Hints ---------- */

/** Forms of answers in rounds.json that the spelling rules below can't build. */
const IRREGULAR: Record<string, string> = {
  asked: "ask", began: "begin begun", birth: "born", broke: "break broken", build: "built", built: "build",
  burnt: "burn", child: "children", drank: "drink drunk", drink: "drank drunk", drive: "drove driven",
  drove: "drive driven", eaten: "eat ate", fifth: "five", found: "find", fried: "fry", given: "give gave",
  heard: "hear", known: "know knew", leave: "left", least: "less little", lived: "live", lives: "live life",
  meant: "mean", mouse: "mice", named: "name", other: "another", shake: "shook shaken", shook: "shake shaken",
  sleep: "slept", slept: "sleep", speak: "spoke spoken", spend: "spent", spent: "spend", spoke: "speak spoken",
  stand: "stood", stood: "stand", stuck: "stick", taken: "take took", teach: "taught", teeth: "tooth",
  their: "they them", think: "thought", third: "three", threw: "throw thrown", tooth: "teeth", tried: "try",
  typed: "type", waved: "wave", worse: "bad", worst: "bad", write: "wrote written", wrote: "write written",
  yours: "you your",
};

/** cook → cooks, cooked, cooking; bake → baking; study → studies; stop → stopping. */
export function wordForms(word: string): Set<string> {
  const cut = word.replace(/[ey]$/, "");
  const end = word.slice(-1);
  return new Set([
    word, `${word}s`, `${word}es`, `${word}ed`, `${word}d`, `${word}ing`, `${word}er`, `${word}r`, `${word}ly`, `${word}y`,
    `${cut}ing`, `${cut}ed`, `${cut}er`, `${cut}ies`, `${cut}ied`, `${cut}y`, `${word}${end}ing`, `${word}${end}ed`,
    ...(end === "s" ? [word.slice(0, -1)] : []),
  ]);
}

/** Whether a hint would hand over the answer: it, or a form of it, is in the text. */
export function givesAway(text: string, answer: string): boolean {
  const plain = text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (plain.indexOf(answer) !== -1) return true;
  const forms = wordForms(answer);
  (IRREGULAR[answer] ?? "").split(" ").forEach((f) => f && forms.add(f));
  return (plain.match(/[a-z]+/g) ?? []).some((token) => forms.has(token));
}

/** Up to three translations from a dictionary meaning, without any that give the
    answer away. `latin`: the language is written in Latin letters; where it isn't,
    English in the text ("drink的過去式") is dropped too. */
export function hintTranslations(meaning: string | null, answer: string, latin: boolean): string[] {
  const terms = (meaning ?? "")
    // Notes in brackets and the part of speech ("n. ", "vt. ") are not translations.
    .replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]|【[^】]*】/g, "")
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[a-z]+\.\s*)+/, ""))
    .join("\n")
    .split(/[\n,;，、；]/)
    .map((term) => term.trim())
    .filter((term) => term && !givesAway(term, answer) && (latin || !/[a-z]{2}/i.test(term)));
  return Array.from(new Set(terms)).slice(0, 3);
}

/* ---------- The streak ---------- */

/** Days in a row the Daily word was solved. `last`: the date of the latest one. */
export type Streak = { count: number; last: string };

function dayBefore(key: string): string {
  return new Date((dayNumber(key) - 1) * 86400000).toISOString().slice(0, 10);
}

/** The streak to show: it lasts through the day after the latest solved word. */
export function streakOn(streak: Streak, today: string): number {
  return streak.last === today || streak.last === dayBefore(today) ? streak.count : 0;
}

/** The streak after the Daily word of `date` was solved or lost. */
export function endDaily(streak: Streak, date: string, won: boolean): Streak {
  if (!won) return { count: 0, last: "" };
  if (streak.last === date) return streak;
  return { count: streakOn(streak, date) + 1, last: date };
}

/* ---------- Saved progress ---------- */

/** One round in progress or finished. `draft`: letters typed but not sent yet. */
export type Game = { id: string; guesses: string[]; draft: string; hint?: boolean };

export type Progress = {
  /** The date `daily` belongs to. */
  date: string;
  daily: Game;
  /** The latest round after the Daily word. */
  extra: Game | null;
  /** The number of `extra` among today's extra words. */
  extraNo: number;
  streak: Streak;
  /** What is on the screen. "finished": every round has been played. */
  view: "daily" | "extra" | "finished";
  /** Ids of finished rounds. */
  played: string[];
};

export function newGame(id: string): Game {
  return { id, guesses: [], draft: "" };
}

function readGame(value: unknown, has: (id: string) => boolean): Game | null {
  const g = value as Partial<Game> | null | undefined;
  if (!g || typeof g.id !== "string" || !has(g.id) || !Array.isArray(g.guesses)) return null;
  const word = /^[a-z]{5}$/;
  if (g.guesses.length > MAX_TRIES || !g.guesses.every((x) => typeof x === "string" && word.test(x))) return null;
  const draft = typeof g.draft === "string" && /^[a-z]{0,5}$/.test(g.draft) ? g.draft : "";
  return { id: g.id, guesses: g.guesses, draft, ...(g.hint === true ? { hint: true } : {}) };
}

/** Progress to start with today: what was saved, with a fresh Daily word on a
    new date. Anything unreadable is dropped. */
export function openProgress(saved: string | null, today: string, rounds: Round[], daily: string[]): Progress {
  const has = (id: string) => rounds.some((r) => r.id === id);
  let old: Partial<Progress> = {};
  try {
    const parsed: unknown = saved ? JSON.parse(saved) : null;
    if (parsed && typeof parsed === "object") old = parsed as Partial<Progress>;
  } catch {
    // Not ours or damaged: start again.
  }
  const played = Array.isArray(old.played) ? old.played.filter((id) => typeof id === "string" && has(id)) : [];
  const extra = readGame(old.extra, has);
  const id = dailyId(today, daily);
  const game = readGame(old.daily, has);
  const sameDay = old.date === today && game !== null && game.id === id;
  const view = sameDay && (old.view === "finished" || (old.view === "extra" && extra)) ? old.view! : "daily";
  const extraNo = old.date === today && typeof old.extraNo === "number" && old.extraNo > 0 ? old.extraNo : 0;
  let streak: Streak = { count: 0, last: "" };
  const s = old.streak;
  if (s && typeof s.count === "number" && s.count > 0 && /^\d{4}-\d\d-\d\d$/.test(s.last)) {
    streak = { count: Math.floor(s.count), last: s.last };
  } else if (!s && game && /^\d{4}-\d\d-\d\d$/.test(old.date ?? "")) {
    // Saved before streaks were counted: a solved Daily word starts one.
    const word = rounds.find((r) => r.id === game.id)!.word;
    if (game.guesses.indexOf(word) !== -1) streak = { count: 1, last: old.date! };
  }
  return { date: today, daily: sameDay ? game : newGame(id), extra, extraNo, streak, view, played };
}

/** "Next word": today's Daily word if a new day has begun, else the round left
    unfinished, else a new one. */
export function nextRound(
  p: Progress,
  today: string,
  rounds: Round[],
  daily: string[],
  random: () => number = Math.random,
): Progress {
  if (p.date !== today) {
    return { ...p, date: today, daily: newGame(dailyId(today, daily)), extraNo: 0, view: "daily" };
  }
  if (p.view === "daily" && p.extra && p.played.indexOf(p.extra.id) === -1) return { ...p, extraNo: p.extraNo || 1, view: "extra" };
  const round = pickRound(rounds, daily, p.played, random);
  return round ? { ...p, extra: newGame(round.id), extraNo: p.extraNo + 1, view: "extra" } : { ...p, view: "finished" };
}

/** Play all rounds again (the Daily word stays as it is). */
export function replay(p: Progress, rounds: Round[], daily: string[], random: () => number = Math.random): Progress {
  const round = pickRound(rounds, daily, p.extra ? [p.extra.id] : [], random);
  const extra = round ? newGame(round.id) : null;
  return { ...p, played: [], extra, extraNo: p.extraNo + 1, view: round ? "extra" : "daily" };
}
