// Checks the word game's data and rules. Run with: npm test
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import test from "node:test";
import {
  DAILY_START, GAP, dailyId, dateKey, endDaily, givesAway, hintTranslations, keyMarks, newGame, nextRound, openProgress, pickRound, readKey, replay,
  scoreGuess, shareText, streakOn, wordForms,
} from "../lib/word-game/logic.ts";

const read = (name) => JSON.parse(fs.readFileSync(new URL(`../lib/word-game/${name}`, import.meta.url), "utf8"));
const rounds = read("rounds.json");
const daily = read("daily.json");
const list = read("words.json").split(" ");
const words = new Set(list);

const tokens = (text) => text.toLowerCase().match(/[a-z]+/g) ?? [];
test("there are 500 rounds with their own id and word", () => {
  assert.equal(rounds.length, 500);
  assert.equal(new Set(rounds.map((r) => r.id)).size, rounds.length);
  assert.equal(new Set(rounds.map((r) => r.word)).size, rounds.length);
  assert.equal(new Set(rounds.map((r) => r.sentence)).size, rounds.length);
});

test("the word list has only five-letter words, once each", () => {
  assert.equal(words.size, list.length);
  for (const w of list) assert.match(w, /^[a-z]{5}$/);
});

test("every round is complete and its answer is accepted", () => {
  for (const r of rounds) {
    assert.match(r.word, /^[a-z]{5}$/, r.id);
    assert.ok(words.has(r.word), `${r.word} is not in the word list`);
    assert.equal(r.sentence.split(GAP).length, 2, `${r.id} needs exactly one gap`);
    assert.doesNotMatch(r.sentence.replace(GAP, ""), /_/, r.id);
    assert.match(r.sentence, /^(___|[A-Z]).*[.!?]$/, r.id);
    assert.ok(r.sentence.split(" ").length <= 17, `${r.id} is too long`);
    assert.ok(r.meaning.trim().length > 2, r.id);
    assert.doesNotMatch(r.sentence + r.meaning, /[\u2013\u2014]/, r.id);
    if (r.story !== undefined) assert.match(r.story, /^\/(stories|stories\/story-valley|topics\/echo-room)\/[a-z0-9-]+$/, r.id);
  }
});

test("no sentence or meaning gives its answer away", () => {
  for (const r of rounds) {
    const own = wordForms(r.word);
    for (const token of [...tokens(r.sentence), ...tokens(r.meaning)]) {
      assert.ok(!own.has(token), `${r.id}: "${token}"`);
    }
  }
});

test("the Daily list has 90 known rounds and never moves", () => {
  assert.equal(daily.length, 90);
  assert.equal(new Set(daily).size, 90);
  const ids = new Set(rounds.map((r) => r.id));
  for (const id of daily) assert.ok(ids.has(id), id);
  // The order itself. If this fails, dates have moved to other words: put daily.json back.
  assert.equal(createHash("sha256").update(JSON.stringify(daily)).digest("hex").slice(0, 16), "4d7f26b63c9b02d0");
  assert.equal(DAILY_START, "2026-12-25");
  assert.equal(dailyId("2026-12-25", daily), "judge");
  assert.equal(dailyId("2027-01-01", daily), "sheet");
  assert.equal(dailyId("2027-03-24", daily), "rugby");
  assert.equal(dailyId("2027-03-25", daily), "judge"); // day 91 starts again
  assert.equal(dailyId("2026-12-24", daily), "rugby");
});

test("the date is the visitor's own", () => {
  assert.equal(dateKey(new Date(2027, 0, 5, 23, 59)), "2027-01-05");
  assert.equal(dateKey(new Date(2027, 0, 5, 0, 1)), "2027-01-05");
});

test("repeated letters are scored correctly", () => {
  const score = (guess, answer) => scoreGuess(guess, answer).map((m) => m[0]).join("");
  assert.equal(score("bread", "bread"), "rrrrr");
  assert.deepEqual(scoreGuess("sleep", "eagle"), ["absent", "misplaced", "misplaced", "misplaced", "absent"]);
  assert.deepEqual(scoreGuess("eerie", "bread"), ["misplaced", "absent", "misplaced", "absent", "absent"]);
  assert.deepEqual(scoreGuess("geese", "these"), ["absent", "absent", "right", "right", "right"]);
  assert.deepEqual(keyMarks(["eerie", "bread"], "bread"), { e: "right", r: "right", i: "absent", b: "right", a: "right", d: "right" });
});

test("extra rounds are never a Daily word or a played one", () => {
  const played = [];
  for (;;) {
    const r = pickRound(rounds, daily, played);
    if (!r) break;
    assert.ok(!daily.includes(r.id) && !played.includes(r.id));
    played.push(r.id);
  }
  assert.equal(played.length, 410);
});

test("progress: refresh, next word, new day, all played, replay", () => {
  const today = "2026-12-25";
  let p = openProgress(null, today, rounds, daily);
  assert.deepEqual([p.view, p.daily.id], ["daily", "judge"]);
  p = { ...p, daily: { ...p.daily, guesses: ["bread", "judge"] }, played: ["judge"] };
  assert.deepEqual(openProgress(JSON.stringify(p), today, rounds, daily), p);

  p = nextRound(p, today, rounds, daily);
  assert.equal(p.view, "extra");
  p = { ...p, extra: { ...p.extra, guesses: ["bread"], draft: "ho" } };
  assert.deepEqual(openProgress(JSON.stringify(p), today, rounds, daily), p);

  // The next day starts with its Daily word; the unfinished round comes after it.
  const next = openProgress(JSON.stringify(p), "2026-12-26", rounds, daily);
  assert.deepEqual([next.view, next.daily], ["daily", newGame("relax")]);
  assert.deepEqual(nextRound(next, "2026-12-26", rounds, daily).extra, p.extra);
  // A page left open past midnight: "Next word" opens the new Daily word.
  assert.deepEqual(nextRound(p, "2026-12-26", rounds, daily).daily.id, "relax");

  const all = rounds.map((r) => r.id);
  const done = nextRound({ ...p, played: all }, today, rounds, daily);
  assert.equal(done.view, "finished");
  assert.equal(openProgress(JSON.stringify(done), today, rounds, daily).view, "finished");
  const again = replay(done, rounds, daily);
  assert.equal(again.view, "extra");
  assert.deepEqual(again.played, []);
  assert.notEqual(again.extra.id, p.extra.id);
});

test("damaged saved progress is ignored", () => {
  for (const bad of ["", "{", "null", "[]", "5", '{"date":"2026-12-25","daily":{"id":"judge","guesses":"x"},"played":3,"extra":{"id":"nope","guesses":[]},"view":"extra"}']) {
    const p = openProgress(bad, "2026-12-25", rounds, daily);
    assert.deepEqual([p.view, p.daily, p.extra, p.played], ["daily", newGame("judge"), null, []]);
  }
});

test("keys work with an input method switched on", () => {
  assert.equal(readKey({ key: "a", code: "KeyQ" }), "a"); // AZERTY
  assert.equal(readKey({ key: "A", code: "KeyA" }), "a");
  assert.equal(readKey({ key: "Process", code: "KeyB" }), "b");
  assert.equal(readKey({ key: "ㅁ", code: "KeyA" }), "a");
  assert.equal(readKey({ key: "ち", code: "KeyA" }), "a");
  assert.equal(readKey({ key: "ｂ", code: "KeyB" }), "b");
  assert.equal(readKey({ key: "Process", code: "Enter" }), "enter");
  assert.equal(readKey({ key: "Process", code: "Backspace" }), "backspace");
  assert.equal(readKey({ key: "Tab", code: "Tab" }), null);
  assert.equal(readKey({ key: "é", code: "Digit2" }), null);
  assert.equal(readKey({ key: "1", code: "Digit1" }), null);
});

test("the shared text never shows a word", () => {
  const text = shareText("Daily word:", ["bread", "judge"], "judge", "https://studybrew.co/practice/word-game");
  assert.equal(text, "Daily word: 2/6\n\n⬛⬛🟨⬛🟨\n🟩🟩🟩🟩🟩\n\nhttps://studybrew.co/practice/word-game");
  assert.match(shareText("x", Array(6).fill("bread"), "judge", "u"), /^x X\/6/);
});

test("no hint meaning has the answer or a form of it", () => {
  for (const r of rounds) assert.ok(!givesAway(r.meaning, r.word), `${r.id}: ${r.meaning}`);
});

test("translation hints: three at most, never the answer", () => {
  assert.deepEqual(hintTranslations("richten, entscheiden, finden, urteilen", "judge", true), ["richten", "entscheiden", "finden"]);
  assert.deepEqual(hintTranslations("Radio, Funkgerät, Funk", "radio", true), ["Funkgerät", "Funk"]);
  assert.deepEqual(hintTranslations("vídeo", "video", true), []);
  assert.deepEqual(hintTranslations("n. 法官, 裁判員\nvt. [法] 審理", "judge", false), ["法官", "裁判員", "審理"]);
  assert.deepEqual(hintTranslations("drink的過去式", "drank", false), []);
  assert.deepEqual(hintTranslations(null, "judge", true), []);
});

test("the streak counts Daily words solved on days in a row", () => {
  let s = endDaily({ count: 0, last: "" }, "2026-12-31", true);
  s = endDaily(s, "2027-01-01", true);
  assert.deepEqual(s, { count: 2, last: "2027-01-01" });
  assert.equal(streakOn(s, "2027-01-02"), 2);
  assert.equal(streakOn(s, "2027-01-03"), 0); // a missed day
  assert.equal(endDaily(s, "2027-01-03", true).count, 1);
  assert.equal(endDaily(s, "2027-01-02", false).count, 0);
});

test("the hint and streak are saved; a new round has no hint", () => {
  let p = openProgress(null, "2026-12-25", rounds, daily);
  p = { ...p, daily: { ...p.daily, hint: true }, streak: { count: 3, last: "2026-12-24" } };
  assert.deepEqual(openProgress(JSON.stringify(p), "2026-12-25", rounds, daily), p);
  const next = nextRound(p, "2026-12-25", rounds, daily);
  assert.equal(next.extra.hint, undefined);
  assert.equal(next.extraNo, 1);
  assert.deepEqual(openProgress(JSON.stringify(p), "2026-12-26", rounds, daily).streak, p.streak);
  assert.match(shareText("x", ["judge"], "judge", "u", true), /^x 1\/6 💡\n/);
});
