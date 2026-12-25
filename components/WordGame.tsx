"use client";

// "Find the missing word" (/practice/word-game). The rules are in
// lib/word-game/logic.ts, the rounds and the word list next to it. Progress is
// kept in localStorage; when that is blocked, in this page's memory only.

import { useCallback, useEffect, useRef, useState } from "react";
import { define, localMeaning } from "@/lib/define-word";
import { localizeHref, type Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/en";
import { fmt } from "@/lib/i18n/helpers";
import { SIGNUP } from "@/lib/site";
import dailyData from "@/lib/word-game/daily.json";
import {
  GAP,
  MAX_TRIES,
  WORD_LENGTH,
  dateKey,
  endDaily,
  hintTranslations,
  isOver,
  keyMarks,
  nextRound,
  openProgress,
  readKey,
  replay,
  scoreGuess,
  scoreText,
  shareText,
  streakOn,
  type Game,
  type KeyPress,
  type Mark,
  type Progress,
  type Round,
} from "@/lib/word-game/logic";
import roundsData from "@/lib/word-game/rounds.json";
import wordsData from "@/lib/word-game/words.json";

const ROUNDS: Round[] = roundsData;
const DAILY: string[] = dailyData;
const WORDS = new Set(wordsData.split(" "));

const STORAGE_KEY = "studybrew:word-game";
const SITE = "https://studybrew.co";
// Laid out like a real keyboard. Widths and indents are in letter keys; Backspace and Enter fill rows 1 and 2.
const ROW_UNITS = 11.25;
const KEY_ROWS = [
  { letters: "qwertyuiop", indent: 0 },
  { letters: "asdfghjkl", indent: 0.25 },
  { letters: "zxcvbnm", indent: 0.75 },
];
const keyWidth = (units: number) => `${(units / ROW_UNITS) * 100}%`;

const MARK_STYLE: Record<Mark, string> = {
  right: "border-teal bg-teal text-teal-ink",
  misplaced: "border-yellow bg-yellow text-ink",
  absent: "border-line-strong bg-line-strong text-text-primary",
};

const BTN = "inline-flex min-h-[46px] items-center justify-center rounded-[12px] border px-4 py-2.5 text-center text-[0.9rem] font-semibold transition-[opacity,background-color]";
const BTN_PRIMARY = `${BTN} border-teal bg-teal text-teal-ink hover:opacity-90`;
const BTN_SMALL =
  "inline-flex min-h-[38px] flex-auto items-center justify-center rounded-[10px] border border-line-strong px-3 py-1.5 text-center text-[0.8rem] font-semibold text-text-primary transition-colors hover:bg-panel-hover";

function load(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Storage blocked: the game still works until the page closes.
  }
}

function store(progress: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage blocked or full.
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and in-app browsers without the clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export default function WordGame({ t, locale }: { t: Dict["practice"]["wordGame"]; locale: Locale }) {
  // Null until the browser has read its date and saved progress.
  const [progress, setProgress] = useState<Progress | null>(null);
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  // Always the newest progress, so fast key presses never work on an old one.
  const latest = useRef<Progress | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const update = useCallback((next: Progress) => {
    latest.current = next;
    setProgress(next);
    store(next);
  }, []);

  useEffect(() => {
    update(openProgress(load(), dateKey(new Date()), ROUNDS, DAILY));
    // A tab left open overnight: show the new Daily word, unless the old one is under way.
    const onShow = () => {
      const p = latest.current;
      const today = dateKey(new Date());
      if (document.hidden || !p || p.date === today || p.view !== "daily") return;
      if (p.daily.guesses.length === 0 && !p.daily.draft) update(openProgress(JSON.stringify(p), today, ROUNDS, DAILY));
    };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [update]);

  const press = useCallback(
    (key: KeyPress) => {
      const p = latest.current;
      if (!p || !key || p.view === "finished") return;
      const game = p.view === "extra" && p.extra ? p.extra : p.daily;
      const round = ROUNDS.find((r) => r.id === game.id);
      if (!round || isOver(game.guesses, round.word)) return;

      const save = (changed: Game, played = p.played, streak = p.streak) =>
        update({ ...p, played, streak, ...(p.view === "extra" ? { extra: changed } : { daily: changed }) });

      if (key === "backspace") {
        setMessage("");
        save({ ...game, draft: game.draft.slice(0, -1) });
      } else if (key !== "enter") {
        setMessage("");
        if (game.draft.length < WORD_LENGTH) save({ ...game, draft: game.draft + key });
      } else if (game.draft.length < WORD_LENGTH) {
        setMessage(t.tooShort);
      } else if (!WORDS.has(game.draft)) {
        setMessage(t.notInList);
      } else {
        setMessage("");
        const guesses = [...game.guesses, game.draft];
        const over = isOver(guesses, round.word) && p.played.indexOf(round.id) === -1;
        const daily = p.view === "daily" && isOver(guesses, round.word);
        save(
          { ...game, guesses, draft: "" },
          over ? [...p.played, round.id] : p.played,
          daily ? endDaily(p.streak, p.date, game.draft === round.word) : p.streak,
        );
      }
    },
    [t, update],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
      const key = readKey(e);
      if (!key) return;
      // Enter presses the focused button or link, as everywhere else.
      if (key === "enter" && target?.closest?.("button, a")) return;
      e.preventDefault();
      if (e.repeat && key !== "backspace") return;
      press(key);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  function goTo(next: Progress) {
    setMessage("");
    setCopy("idle");
    update(next);
    // The pressed button is gone now, so keyboard and screen reader users start at the top of the game.
    topRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  function showHint() {
    const p = latest.current;
    if (!p) return;
    if (p.view === "extra" && p.extra) update({ ...p, extra: { ...p.extra, hint: true } });
    else update({ ...p, daily: { ...p.daily, hint: true } });
  }

  const heading = (
    <h1 className="pt-1 text-center text-[clamp(1.3rem,4.5vw,2rem)] font-bold leading-[1.15] [text-wrap:balance]">{t.title}</h1>
  );

  if (progress?.view === "finished") {
    return (
      <div ref={topRef} tabIndex={-1} className="outline-none">
        {heading}
        <div className="mt-6 rounded-[20px] bg-cream p-6 text-center text-cream-ink">
        <h2 className="text-[1.4rem] font-bold leading-tight">{t.finishedTitle}</h2>
        <p className="mx-auto mt-2 max-w-[42ch] text-[0.95rem] leading-[1.55] text-cream-muted">{t.finishedText}</p>
        <button type="button" className={`${BTN_PRIMARY} mt-5`} onClick={() => goTo(replay(progress, ROUNDS, DAILY))}>
          {t.replay}
        </button>
        </div>
      </div>
    );
  }

  const game = progress ? (progress.view === "extra" && progress.extra ? progress.extra : progress.daily) : null;
  const round = game ? (ROUNDS.find((r) => r.id === game.id) ?? null) : null;
  const guesses = game?.guesses ?? [];
  const over = round !== null && isOver(guesses, round.word);
  const won = round !== null && guesses.indexOf(round.word) !== -1;
  const isDaily = progress?.view !== "extra";
  const keys = round ? keyMarks(guesses, round.word) : {};
  const markText: Record<Mark, string> = { right: t.right, misplaced: t.misplaced, absent: t.absent };

  async function share() {
    if (!progress || !round) return;
    const [y, m, d] = progress.date.split("-").map(Number);
    const date = new Date(y, m - 1, d).toLocaleDateString(locale === "en" ? "en-GB" : locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const title = t.title.replace(/\u200b/g, "");
    const intro = `${title}\n${isDaily ? `${t.daily}, ${date}` : t.extra}:`;
    const url = SITE + localizeHref(locale, "/practice/word-game");
    setCopy((await copyText(shareText(intro, guesses, round.word, url, game?.hint))) ? "copied" : "failed");
  }

  const [before, after] = round ? round.sentence.split(GAP) : ["", ""];
  const last = guesses[guesses.length - 1];
  const rows = over ? guesses.length : MAX_TRIES;
  const streak = progress ? streakOn(progress.streak, dateKey(new Date())) : 0;
  const streakText = streak === 1 ? t.streakOne : t.streakMany;
  const label = isDaily ? t.daily : fmt(t.extraNumbered, { n: progress?.extraNo || 1 });

  return (
    <div ref={topRef} tabIndex={-1} className="outline-none">
      {/* During a round this block is at most one screen high: the tiles take what is left and shrink to fit. */}
      <div className={over ? "" : "flex max-h-[calc(100dvh-5.25rem)] flex-col md:max-h-[calc(100dvh-6.5rem)]"}>
        {heading}
        <p className="mt-1.5 flex justify-between gap-3 border-y border-line-soft py-1 text-[0.8rem] font-semibold text-text-muted">
          <span>{round ? label : "\u00a0"}</span>
          {progress && <span className="tabular-nums">{fmt(streakText, { n: streak })}</span>}
        </p>

        {/* The sentence */}
        <div className="mt-2 rounded-[18px] bg-cream px-4 py-2.5 text-cream-ink sm:px-6 sm:py-3.5">
          <p lang="en" className="min-h-[1.45em] text-[clamp(1.05rem,4.2vw,1.25rem)] font-medium leading-[1.4] tracking-[-0.01em]">
            {round && (
              <>
                {before}
                {over ? (
                  <b className="rounded-[6px] bg-teal/30 px-1.5 py-0.5 font-bold">{round.word}</b>
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="inline-block w-[4.6em] border-b-[3px] border-cream-ink/60 align-baseline"
                    >
                      &nbsp;
                    </span>
                    <span className="sr-only" lang={locale}>
                      ({t.missingWord})
                    </span>
                  </>
                )}
                {after}
              </>
            )}
          </p>
          {!over && (
            <div className="mt-1.5 flex min-h-[30px] items-center justify-between gap-3 text-[0.8rem] font-medium text-cream-muted">
              <div aria-live="polite" className="min-w-0">
                {round &&
                  (game?.hint ? (
                    <Hint key={round.id} round={round} locale={locale} />
                  ) : (
                    <button
                      type="button"
                      // Keeps the focus where it was, so Enter on a real keyboard still sends the word.
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={showHint}
                      className="min-h-[30px] rounded-full border border-cream-ink/30 px-3 text-[0.8rem] font-semibold text-cream-ink hover:bg-cream-ink/10"
                    >
                      {t.showHint}
                    </button>
                  ))}
              </div>
              {/* On a phone the open hint gets the whole line. */}
              {round && <span className={`shrink-0 ${game?.hint ? "max-sm:hidden" : ""}`}>{fmt(t.tryCount, { n: guesses.length + 1, total: MAX_TRIES })}</span>}
            </div>
          )}
        </div>

        {/* The tiles */}
        <div
          className={
            over
              ? "mt-2 [--tile:clamp(1.5rem,3.4dvh,2.6rem)]"
              : "mt-2 flex min-h-[9.5rem] shrink grow-0 basis-[20.5rem] justify-center [container-type:size] [--tile:min(3.2rem,13vw,calc((100cqh-1.25rem)/6))]"
          }
        >
          <div role="group" aria-label={t.board} className="mx-auto grid w-fit grid-cols-5 content-start gap-1">
            {Array.from({ length: rows * WORD_LENGTH }, (_, i) => {
              const row = Math.floor(i / WORD_LENGTH);
              const col = i % WORD_LENGTH;
              const guess = guesses[row];
              const letter = guess ? guess[col] : row === guesses.length && !over ? game?.draft[col] : undefined;
              const mark = guess && round ? scoreGuess(guess, round.word)[col] : null;
              return (
                <span
                  key={i}
                  role={letter ? "img" : undefined}
                  aria-hidden={letter ? undefined : true}
                  aria-label={letter ? (mark ? `${letter.toUpperCase()}: ${markText[mark]}` : letter.toUpperCase()) : undefined}
                  data-mark={mark ?? undefined}
                  className={`grid h-[var(--tile)] w-[var(--tile)] place-items-center rounded-[8px] border-2 text-[length:calc(var(--tile)*0.52)] font-bold uppercase leading-none transition-colors duration-200 motion-reduce:transition-none ${
                    mark ? MARK_STYLE[mark] : letter ? "border-text-muted-2 text-text-primary" : "border-line-strong"
                  }`}
                >
                  {letter}
                </span>
              );
            })}
          </div>
        </div>

        <p role="status" className={`flex items-center justify-center text-center text-[0.85rem] font-medium leading-tight text-yellow ${over ? "h-1" : "min-h-[1.6rem] py-0.5"}`}>
          {message}
          {!message && round && last && !over && (
            <span className="sr-only">
              {scoreGuess(last, round.word)
                .map((m, i) => `${last[i].toUpperCase()}: ${markText[m]}`)
                .join(". ")}
            </span>
          )}
        </p>

        {!over && <Keyboard t={t} marks={keys} markText={markText} onPress={press} disabled={!round} />}
      </div>

      {over && round ? (
        <section aria-live="polite" className="rounded-[18px] border border-line bg-panel-2 px-4 py-2 sm:px-6 sm:py-4">
          <p className="flex items-baseline justify-between gap-4 text-[0.92rem] font-semibold leading-snug">
            <span>{won ? t.won : t.lost}</span>
            <span className="tabular-nums text-text-muted">{scoreText(guesses, round.word)}</span>
          </p>
          <h2 lang="en" className="mt-1 text-[1.45rem] font-bold leading-tight text-teal">
            {round.word}
          </h2>
          <p lang="en" className="text-[0.92rem] leading-[1.4]">
            {round.meaning}
          </p>
          <Translation key={round.word} word={round.word} locale={locale} />

          <button
            type="button"
            className={`${BTN_PRIMARY} mt-2 w-full`}
            onClick={() => latest.current && goTo(nextRound(latest.current, dateKey(new Date()), ROUNDS, DAILY))}
          >
            {t.next}
          </button>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={BTN_SMALL} onClick={() => void share()}>
              {copy === "copied" ? t.copied : t.share}
            </button>
            <a href={SIGNUP.open ? SIGNUP.href : localizeHref(locale, SIGNUP.href)} className={BTN_SMALL}>
              {t.save}
            </a>
            {round.story && (
              // A plain link: Story Valley pages always need a full page load.
              <a href={localizeHref(locale, round.story)} className={BTN_SMALL}>
                {t.readStory}
              </a>
            )}
          </div>
          <p className="mt-2 text-[0.76rem] leading-[1.4] text-text-muted">{t.saveNote}</p>
          <p role="status" className="text-[0.82rem] text-coral">
            {copy === "failed" ? t.copyFailed : ""}
          </p>
        </section>
      ) : (
        <>
          <p className="mt-2 text-center text-[0.8rem] leading-[1.45] text-text-muted [text-wrap:balance]">{t.typeHint}</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[0.8rem] text-text-muted">
            {(["right", "misplaced", "absent"] as const).map((mark) => (
              <li key={mark} className="flex items-center gap-2">
                <span aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 rounded-[4px] border ${MARK_STYLE[mark]}`} />
                {markText[mark]}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** Translations of the answer in the visitor's language, else its simple English meaning. */
function Hint({ round, locale }: { round: Round; locale: Locale }) {
  // Null while the dictionary is being asked.
  const [terms, setTerms] = useState<string[] | null>(locale === "en" ? [] : null);
  useEffect(() => {
    if (locale === "en") return;
    let active = true;
    void define(round.word, locale).then((def) => {
      const latin = !/^(zh|ja|ko)/.test(locale);
      if (active) setTerms(hintTranslations(localMeaning(def, locale), round.word, latin));
    });
    return () => {
      active = false;
    };
  }, [round.word, locale]);
  const english = terms !== null && terms.length === 0;
  return (
    <p data-hint lang={english ? "en" : locale} className="break-words text-[0.9rem] leading-[1.35] text-cream-ink">
      💡 {terms === null ? "…" : english ? round.meaning : terms.join(/^(zh|ja)/.test(locale) ? "、" : ", ")}
    </p>
  );
}

function Keyboard({
  t,
  marks,
  markText,
  onPress,
  disabled,
}: {
  t: Dict["practice"]["wordGame"];
  marks: Record<string, Mark>;
  markText: Record<Mark, string>;
  onPress: (key: KeyPress) => void;
  disabled: boolean;
}) {
  const plain = "border-transparent bg-[#55555c] group-hover:bg-[#62626a]";

  // The button fills its whole cell, so a tap between two keys still counts. The visible key sits inside it.
  const key = (press: KeyPress, units: number, label: string, look: string, face: React.ReactNode) => (
    <button
      key={press}
      type="button"
      disabled={disabled}
      // Keeps the focus where it was, so Enter on a real keyboard still sends the word.
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => onPress(press)}
      data-key={press}
      aria-label={label}
      style={{ width: keyWidth(units) }}
      className="group h-[clamp(2.7rem,6.6dvh,3.4rem)] shrink-0 touch-manipulation select-none rounded-[8px] p-[1.5px] py-[3px] sm:p-[3px]"
    >
      <span
        className={`grid h-full w-full place-items-center rounded-[8px] border font-semibold transition-colors motion-reduce:transition-none ${look}`}
      >
        {face}
      </span>
    </button>
  );

  return (
    // On phones the keyboard uses most of the page's side padding, for wider keys.
    <div role="group" aria-label={t.keyboard} className="-mx-3 sm:mx-0">
      {KEY_ROWS.map(({ letters, indent }, r) => (
        <div key={letters} className="flex">
          <span aria-hidden="true" className="shrink-0" style={{ width: keyWidth(indent) }} />
          {letters.split("").map((letter) => {
            const mark = marks[letter];
            return key(
              letter,
              1,
              mark ? `${letter.toUpperCase()}: ${markText[mark]}` : letter.toUpperCase(),
              `text-[1rem] uppercase ${
                mark === "absent" ? "border-line bg-panel-hover text-text-muted-2" : mark ? MARK_STYLE[mark] : `${plain} text-text-primary`
              }`,
              letter,
            );
          })}
          {r === 0 &&
            key(
              "backspace",
              ROW_UNITS - 10,
              t.deleteLetter,
              `${plain} text-text-primary`,
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7 6-7ZM17 9.5l-5 5M12 9.5l5 5" />
              </svg>,
            )}
          {r === 1 && key("enter", ROW_UNITS - 9 - indent, t.enter, `${plain} text-[0.76rem] text-text-primary`, t.enter)}
        </div>
      ))}
    </div>
  );
}

/** The word in the visitor's language, from the tap-a-word dictionary. Nothing when it has none. */
function Translation({ word, locale }: { word: string; locale: Locale }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    if (locale === "en") return;
    let active = true;
    void define(word, locale).then((def) => {
      if (active) setText(localMeaning(def, locale));
    });
    return () => {
      active = false;
    };
  }, [word, locale]);
  if (!text) return null;
  return (
    <p data-translation className="mt-0.5 line-clamp-2 whitespace-pre-line break-words text-[0.88rem] leading-[1.4] text-text-muted">
      {text}
    </p>
  );
}
