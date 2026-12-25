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
export function shareText(heading: string, guesses: string[], answer: string, url: string): string {
  const rows = guesses.map((g) => scoreGuess(g, answer).map((m) => SQUARES[m]).join(""));
  return [`${heading} ${scoreText(guesses, answer)}`, "", ...rows, "", url].join("\n");
}

/* ---------- Saved progress ---------- */

/** One round in progress or finished. `draft`: letters typed but not sent yet. */
export type Game = { id: string; guesses: string[]; draft: string };

export type Progress = {
  /** The date `daily` belongs to. */
  date: string;
  daily: Game;
  /** The latest round after the Daily word. */
  extra: Game | null;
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
  return { id: g.id, guesses: g.guesses, draft };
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
  return { date: today, daily: sameDay ? game : newGame(id), extra, view, played };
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
    return { ...p, date: today, daily: newGame(dailyId(today, daily)), view: "daily" };
  }
  if (p.view === "daily" && p.extra && p.played.indexOf(p.extra.id) === -1) return { ...p, view: "extra" };
  const round = pickRound(rounds, daily, p.played, random);
  return round ? { ...p, extra: newGame(round.id), view: "extra" } : { ...p, view: "finished" };
}

/** Play all rounds again (the Daily word stays as it is). */
export function replay(p: Progress, rounds: Round[], daily: string[], random: () => number = Math.random): Progress {
  const round = pickRound(rounds, daily, p.extra ? [p.extra.id] : [], random);
  return { ...p, played: [], extra: round ? newGame(round.id) : null, view: round ? "extra" : "daily" };
}
