"use client";

// The /demo page's interactive part: the "Things to try" card, the pretend app
// frame (Stories, Words & Flashcards, Review) and the "you tried it all" note.
// All state lives in memory: nothing is stored, nothing is fetched. No audio.

import { useEffect, useRef, useState } from "react";
import { SignupButton } from "@/components/FinalCta";
import { BookIcon, BookmarkIcon, CheckIcon, CupIcon, HeadphonesIcon, HomeIcon } from "@/components/Icons";
import { BTN_PRIMARY } from "@/components/product/styles";
import type { Locale } from "@/lib/i18n/config";
import { dutchSpace } from "@/lib/i18n/helpers";
import { DEMO_WORDS, STORY, type DemoWord, type Sense } from "./demo-data";

type Level = "simple" | "advanced";
type View = "stories" | "words" | "review";
type Steps = { tap: boolean; save: boolean; change: boolean; review: boolean };

/** The playground's own copy. Story text, words and meanings stay English. */
export type DemoPlaygroundText = {
  tryHeading: string;
  trySub: string;
  stepTap: string;
  stepSave: string;
  stepChange: string;
  stepReview: string;
  doneSr: string;
  appAria: string;
  navAria: string;
  navToday: string;
  navStories: string;
  navReads: string;
  navReview: string;
  navWords: string;
  sampleNote: string;
  reset: string;
  storyMeta: string;
  tapHint: string;
  wordsHeading: string;
  noWords: string;
  goToStory: string;
  reviewHeading: string;
  nothingToReview: string;
  saveFromStory: string;
  allDone: string;
  reviewAgain: string;
  tapToShow: string;
  again: string;
  gotIt: string;
  panelEmpty: string;
  levelAria: string;
  simple: string;
  advanced: string;
  changeMeaning: string;
  saveWord: string;
  saved: string;
  oneMeaning: string;
  allDoneNote: string;
  showMeaningAria: string;
  meaningsAria: string;
  cardAria: string;
  signUpFree: string;
  seeRoadmap: string;
  roadmapHref: string;
};

const NO_STEPS: Steps = { tap: false, save: false, change: false, review: false };
const STEP_KEYS: (keyof Steps)[] = ["tap", "save", "change", "review"];

const TAP_TARGET = "relative before:absolute before:-inset-x-1 before:-inset-y-3 before:content-['']";
const SMALL_BTN =
  "inline-flex min-h-[44px] items-center justify-center rounded-[10px] px-4 text-[0.88rem] font-semibold transition-colors";

type Session = { keys: string[]; i: number; flipped: boolean; gotIt: number };

export default function DemoPlayground({ locale, text }: { locale: Locale; text: DemoPlaygroundText }) {
  const en = locale === "en";
  const STEP_LABELS: { key: keyof Steps; label: string }[] = [
    { key: "tap", label: text.stepTap },
    { key: "save", label: text.stepSave },
    { key: "change", label: text.stepChange },
    { key: "review", label: text.stepReview },
  ];
  const [view, setView] = useState<View>("stories");
  const [open, setOpen] = useState<string | null>(null);
  const [level, setLevel] = useState<Level>("simple");
  const [changing, setChanging] = useState(false);
  const [saved, setSaved] = useState<Record<string, number>>({}); // key -> sense index, in save order
  const [picks, setPicks] = useState<Record<string, number>>({}); // sense picked before saving
  const [steps, setSteps] = useState<Steps>(NO_STEPS);
  const [session, setSession] = useState<Session | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const savedKeys = Object.keys(saved);
  const done = STEP_KEYS.filter((k) => steps[k]).length;
  const mark = (k: keyof Steps) => setSteps((s) => (s[k] ? s : { ...s, [k]: true }));

  const word = open ? DEMO_WORDS[open] : null;
  const isSaved = open ? open in saved : false;
  const senseIndex = open ? (isSaved ? saved[open] : picks[open] ?? 0) : 0;

  // On a phone the panel sits under the text: bring it into view after a tap.
  useEffect(() => {
    if (!open || !panelRef.current) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [open]);

  function tapWord(key: string) {
    if (open === key) {
      setOpen(null);
      return;
    }
    setOpen(key);
    setChanging(false);
    mark("tap");
  }

  function toggleSave() {
    if (!open) return;
    if (isSaved) {
      setSaved(({ [open]: _gone, ...rest }) => rest);
    } else {
      setSaved({ ...saved, [open]: senseIndex });
      mark("save");
    }
  }

  function pickSense(i: number) {
    if (!open) return;
    if (i !== senseIndex) mark("change");
    if (isSaved) setSaved({ ...saved, [open]: i });
    else setPicks({ ...picks, [open]: i });
  }

  function go(next: View) {
    setView(next);
    if (next === "review") setSession({ keys: Object.keys(saved), i: 0, flipped: false, gotIt: 0 });
  }

  function rate(gotIt: boolean) {
    setSession((s) => (s ? { ...s, i: s.i + 1, flipped: false, gotIt: s.gotIt + (gotIt ? 1 : 0) } : s));
    mark("review");
  }

  function reset() {
    setView("stories");
    setOpen(null);
    setLevel("simple");
    setChanging(false);
    setSaved({});
    setPicks({});
    setSteps(NO_STEPS);
    setSession(null);
  }

  const allDone = done === STEP_LABELS.length;

  return (
    <>
      {/* Things to try */}
      <section aria-label={text.tryHeading} className="mt-6 rounded-[18px] border border-line bg-panel-2 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-[1.05rem] font-bold tracking-[-0.01em]">{text.tryHeading}</h2>
            <p className="mt-0.5 text-[0.84rem] text-text-muted">{text.trySub}</p>
          </div>
          <span aria-live="polite" className="shrink-0 pt-0.5 text-[0.84rem] font-semibold tabular-nums text-text-muted">
            {en ? (
              <>
                {done} of {STEP_LABELS.length}
              </>
            ) : (
              <>{`${done} / ${STEP_LABELS.length}`}</>
            )}
          </span>
        </div>
        <ol className="mt-4 flex flex-wrap gap-2">
          {STEP_LABELS.map(({ key, label }) => {
            const on = steps[key];
            return (
              <li
                key={key}
                className={`inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-2 pr-4 text-[0.86rem] transition-colors ${
                  on ? "border-teal/50 bg-teal-tint text-text-primary" : "border-line-strong text-text-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                    on ? "border-teal bg-teal text-teal-ink" : "border-line-strong"
                  }`}
                >
                  {on && <CheckIcon className="h-3 w-3" />}
                </span>
                <span>
                  {label}
                  {on && <span className="sr-only">{text.doneSr}</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* The app */}
      <section
        aria-label={text.appAria}
        className="mt-6 overflow-clip rounded-[22px] border border-line-strong bg-background text-left md:grid md:grid-cols-[228px_minmax(0,1fr)]"
      >
        <nav aria-label={text.navAria} className="min-w-0 border-b border-line bg-panel-2 md:border-b-0 md:border-r md:px-3.5 md:py-5">
          <div className="hidden items-center gap-2.5 px-2 pb-5 text-[0.9rem] font-bold md:flex">
            <img src="/studybrew-logo.svg" alt="" width={26} height={26} />
            Study Brew
          </div>
          <ul className="flex overflow-x-auto px-2 md:flex-col md:gap-0.5 md:overflow-visible md:px-0">
            <NavItem icon={HomeIcon} label={text.navToday} disabled />
            <NavItem icon={HeadphonesIcon} label={text.navStories} active={view === "stories"} onClick={() => go("stories")} />
            <NavItem icon={BookIcon} label={text.navReads} disabled />
            <NavItem icon={CupIcon} label={text.navReview} count={savedKeys.length} active={view === "review"} onClick={() => go("review")} />
            <NavItem icon={BookmarkIcon} label={text.navWords} active={view === "words"} onClick={() => go("words")} />
          </ul>
          <div className="mt-8 hidden px-2 text-[0.78rem] leading-[1.5] text-text-muted md:block">
            {text.sampleNote}
            {dutchSpace(locale)}
            <button type="button" onClick={reset} className="mt-1 block min-h-[44px] font-semibold text-teal underline-offset-4 hover:underline md:min-h-0 md:py-1">
              {text.reset}
            </button>
          </div>
        </nav>

        <div className="min-w-0 px-5 pb-6 pt-7 sm:px-8 md:px-9 md:pt-9">
          {view === "stories" && (
            <>
              <div className="text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-text-muted-2">Study Brew</div>
              <h2 className="mt-1.5 text-[1.6rem] leading-[1.15] tracking-[-0.03em] sm:text-[1.9rem]">A Rainy Morning at the Market</h2>
              <p className="mt-1.5 text-[0.84rem] text-text-muted">{text.storyMeta}</p>

              <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
                <div className="min-w-0">
                  <div className="max-w-[620px] space-y-5 text-[1.15rem] leading-[2.1] text-[color-mix(in_srgb,var(--color-text-primary)_90%,transparent)] sm:text-[1.22rem]">
                    {STORY.map((para, p) => (
                      <p key={p}>
                        {para.map((part, i) => {
                          if (typeof part === "string") return part;
                          const w = DEMO_WORDS[part.key];
                          const on = open === part.key;
                          const done = part.key in saved;
                          return (
                            <button
                              key={i}
                              type="button"
                              aria-expanded={on}
                              aria-label={text.showMeaningAria.replace("{word}", w.surface)}
                              onClick={() => tapWord(part.key)}
                              className={`${TAP_TARGET} rounded px-0.5 leading-[1.3] transition-colors ${
                                on ? "bg-teal/20 text-teal" : "hover:bg-teal-tint"
                              } ${done ? "border-b-2 border-solid border-teal" : "border-b-2 border-dotted border-text-muted"}`}
                            >
                              {w.surface}
                            </button>
                          );
                        })}
                      </p>
                    ))}
                  </div>
                  <p className="mt-6 text-[0.84rem] text-text-muted">{text.tapHint}</p>
                </div>

                <div ref={panelRef} className="min-w-0 scroll-mb-4 lg:sticky lg:top-24">
                  <MeaningPanel
                    word={word}
                    level={level}
                    setLevel={setLevel}
                    senseIndex={senseIndex}
                    changing={changing}
                    setChanging={setChanging}
                    isSaved={isSaved}
                    onSave={toggleSave}
                    onPick={pickSense}
                    text={text}
                    locale={locale}
                  />
                </div>
              </div>
            </>
          )}

          {view === "words" && (
            <>
              <h2 className="text-[1.6rem] leading-[1.15] tracking-[-0.03em] sm:text-[1.9rem]">{text.wordsHeading}</h2>
              {savedKeys.length === 0 ? (
                <div className="mt-6 rounded-[14px] border border-dashed border-line-strong p-6 text-[0.95rem] leading-[1.6] text-text-muted">
                  {en ? (
                    <>
                      No saved words yet.{" "}
                      <button type="button" onClick={() => go("stories")} className="min-h-[44px] font-semibold text-teal underline-offset-4 hover:underline">
                        Go to the story and save a few
                      </button>
                      .
                    </>
                  ) : (
                    <>
                      {text.noWords}{" "}
                      <button type="button" onClick={() => go("stories")} className="min-h-[44px] font-semibold text-teal underline-offset-4 hover:underline">
                        {text.goToStory}
                      </button>
                      。
                    </>
                  )}
                </div>
              ) : (
                <ul className="mt-6 max-w-[720px]">
                  {savedKeys.map((k) => {
                    const w = DEMO_WORDS[k];
                    const s = w.senses[saved[k]];
                    return (
                      <li key={k} className="home-pop border-t border-line py-3.5 first:border-t-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5">
                          <b className="text-[1.05rem] font-semibold">{w.word}</b>
                          <span className="text-[0.8rem] text-text-muted">{s.pos}</span>
                        </div>
                        <p className="mt-1 text-[0.92rem] leading-[1.55] text-text-muted">{s[level]}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}

          {view === "review" && (
            <ReviewView
              session={session}
              saved={saved}
              level={level}
              onFlip={() => setSession((s) => (s ? { ...s, flipped: true } : s))}
              onRate={rate}
              onStory={() => go("stories")}
              onAgain={() => go("review")}
              text={text}
              locale={locale}
            />
          )}

          <div className="mt-8 text-[0.78rem] leading-[1.5] text-text-muted md:hidden">
            {text.sampleNote}
            {dutchSpace(locale)}
            <button type="button" onClick={reset} className="ml-2 inline-flex min-h-[44px] items-center font-semibold text-teal underline-offset-4 hover:underline">
              {text.reset}
            </button>
          </div>
        </div>
      </section>

      {allDone && (
        <div className="home-pop mx-auto mt-6 flex max-w-[920px] flex-col items-start justify-between gap-4 rounded-[18px] border border-teal/40 bg-teal-tint p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="text-[1rem] font-semibold leading-[1.45]">{text.allDoneNote}</p>
          <SignupButton
            className={`${BTN_PRIMARY} shrink-0`}
            label={text.signUpFree}
            closedLabel={text.seeRoadmap}
            roadmapHref={text.roadmapHref}
          />
        </div>
      )}
    </>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  disabled,
  count,
  onClick,
}: {
  icon: (p: { className?: string }) => React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  count?: number;
  onClick?: () => void;
}) {
  const base = "flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-left text-[0.84rem] md:min-h-[40px] md:whitespace-normal md:leading-[1.3]";
  const body = (
    <>
      <Icon className="hidden h-4 w-4 shrink-0 md:block" />
      {label}
      {count !== undefined && (
        <span className="ml-1 rounded-full bg-teal-tint px-1.5 text-[0.7rem] font-semibold tabular-nums text-teal md:ml-auto">{count}</span>
      )}
    </>
  );
  return (
    <li className="shrink-0 md:shrink">
      {disabled ? (
        <div aria-disabled="true" className={`${base} cursor-default text-text-muted opacity-40`}>
          {body}
        </div>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-current={active ? "page" : undefined}
          className={`${base} w-full text-left transition-colors ${
            active ? "bg-panel text-text-primary max-md:shadow-[inset_0_-2px_0_var(--accent,#5DCAA5)]" : "text-text-muted hover:text-text-primary"
          }`}
        >
          {body}
        </button>
      )}
    </li>
  );
}

function MeaningPanel({
  word,
  level,
  setLevel,
  senseIndex,
  changing,
  setChanging,
  isSaved,
  onSave,
  onPick,
  text,
  locale,
}: {
  word: DemoWord | null;
  level: Level;
  setLevel: (l: Level) => void;
  senseIndex: number;
  changing: boolean;
  setChanging: (v: boolean) => void;
  isSaved: boolean;
  onSave: () => void;
  onPick: (i: number) => void;
  text: DemoPlaygroundText;
  locale: Locale;
}) {
  const en = locale === "en";
  if (!word) {
    return (
      <div className="rounded-[16px] border border-dashed border-line-strong p-5 text-[0.92rem] leading-[1.6] text-text-muted">
        {text.panelEmpty}
      </div>
    );
  }
  const sense: Sense = word.senses[senseIndex];
  return (
    <div className="home-pop rounded-[16px] border border-line-strong bg-panel p-5" key={word.key}>
      <div className="flex items-baseline gap-2.5">
        <span className="text-[1.5rem] font-bold tracking-[-0.02em]">{word.word}</span>
        <span className="text-[0.82rem] text-text-muted">{sense.pos}</span>
      </div>

      <div role="radiogroup" aria-label={text.levelAria} className="mt-3 inline-flex rounded-[10px] border border-line bg-background p-1">
        {(["simple", "advanced"] as const).map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={level === l}
            onClick={() => setLevel(l)}
            className={`min-h-[44px] rounded-[7px] px-4 text-[0.84rem] font-semibold capitalize transition-colors md:min-h-[36px] ${
              level === l ? "bg-teal text-teal-ink" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {en ? l : l === "simple" ? text.simple : text.advanced}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-3.5 text-[0.98rem] leading-[1.55]">
        {sense[level]}
      </p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          aria-expanded={changing}
          onClick={() => setChanging(!changing)}
          className={`flex min-h-[44px] min-w-0 flex-[1.7] items-center justify-center whitespace-nowrap rounded-[10px] border px-2 text-[0.8rem] font-semibold transition-colors ${
            changing ? "border-teal text-teal" : "border-line-strong text-text-primary hover:bg-panel-hover"
          }`}
        >
          {text.changeMeaning}
          {word.senses.length > 1 ? ` \u00B7 ${word.senses.length}` : ""}
        </button>
        <button
          type="button"
          onClick={onSave}
          aria-pressed={isSaved}
          className={`flex min-h-[44px] min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border px-2 text-[0.8rem] font-semibold transition-[opacity,background-color] ${
            isSaved ? "border-teal/50 bg-teal-tint text-teal hover:bg-panel-hover" : "border-teal bg-teal text-teal-ink hover:opacity-90"
          }`}
        >
          {isSaved ? text.saved : text.saveWord}
        </button>
      </div>

      {changing && (
        <div className="mt-3">
          {word.senses.length === 1 && <p className="mb-2 text-[0.84rem] text-text-muted">{text.oneMeaning}</p>}
          <div role="radiogroup" aria-label={text.meaningsAria.replace("{word}", word.word)} className="flex flex-col gap-2">
            {word.senses.map((s, i) => {
              const on = i === senseIndex;
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => onPick(i)}
                  className={`flex min-h-[44px] items-start gap-3 rounded-[12px] border px-3.5 py-2.5 text-left transition-colors ${
                    on ? "border-teal bg-teal-tint" : "border-line bg-background hover:border-line-strong"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                      on ? "border-teal bg-teal text-teal-ink" : "border-line-strong"
                    }`}
                  >
                    {on && <CheckIcon className="h-2.5 w-2.5" />}
                  </span>
                  <span className="min-w-0 text-[0.88rem] leading-[1.5]">
                    {s[level]}
                    <span className="mt-0.5 block text-[0.74rem] text-text-muted">{s.pos}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewView({
  session,
  saved,
  level,
  onFlip,
  onRate,
  onStory,
  onAgain,
  text,
  locale,
}: {
  session: Session | null;
  saved: Record<string, number>;
  level: Level;
  onFlip: () => void;
  onRate: (gotIt: boolean) => void;
  onStory: () => void;
  onAgain: () => void;
  text: DemoPlaygroundText;
  locale: Locale;
}) {
  const en = locale === "en";
  const tw = locale === "zh-TW";
  const total = session?.keys.length ?? 0;
  return (
    <div className="max-w-[560px]">
      <h2 className="text-[1.6rem] leading-[1.15] tracking-[-0.03em] sm:text-[1.9rem]">{text.reviewHeading}</h2>
      {!session || total === 0 ? (
        <div className="mt-6 rounded-[14px] border border-dashed border-line-strong p-6 text-[0.95rem] leading-[1.6] text-text-muted">
          {en ? (
            <>
              Nothing to review yet.{" "}
              <button type="button" onClick={onStory} className="min-h-[44px] font-semibold text-teal underline-offset-4 hover:underline">
                Save a few words from the story
              </button>
              , then come back.
            </>
          ) : (
            <>
              {text.nothingToReview}{" "}
              <button type="button" onClick={onStory} className="min-h-[44px] font-semibold text-teal underline-offset-4 hover:underline">
                {text.saveFromStory}
              </button>
              {tw ? "，然後再回來。" : "，然后再回来。"}
            </>
          )}
        </div>
      ) : session.i >= total ? (
        <div className="home-pop mt-6 rounded-[18px] border border-line-strong bg-panel p-7 text-center">
          <p className="text-[1.6rem] font-bold tracking-[-0.02em]">{text.allDone}</p>
          <p className="mt-1.5 text-[0.92rem] text-text-muted">
            {en ? (
              <>
                You got {session.gotIt} of {total}.
              </>
            ) : (
              <>{tw ? `答對 ${session.gotIt} / ${total} 個。` : `答对 ${session.gotIt} / ${total} 个。`}</>
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <SignupButton
              className={BTN_PRIMARY}
              label={text.signUpFree}
              closedLabel={text.seeRoadmap}
              roadmapHref={text.roadmapHref}
            />
            <button type="button" onClick={onAgain} className={`${SMALL_BTN} text-teal hover:underline`}>
              {text.reviewAgain}
            </button>
          </div>
        </div>
      ) : (
        <ReviewCard session={session} saved={saved} level={level} total={total} onFlip={onFlip} onRate={onRate} text={text} locale={locale} />
      )}
    </div>
  );
}

function ReviewCard({
  session,
  saved,
  level,
  total,
  onFlip,
  onRate,
  text,
  locale,
}: {
  session: Session;
  saved: Record<string, number>;
  level: Level;
  total: number;
  onFlip: () => void;
  onRate: (gotIt: boolean) => void;
  text: DemoPlaygroundText;
  locale: Locale;
}) {
  const en = locale === "en";
  const tw = locale === "zh-TW";
  const key = session.keys[session.i];
  const w = DEMO_WORDS[key];
  const sense = w.senses[saved[key] ?? 0];
  return (
    <>
      <p aria-live="polite" className="mt-2 text-[0.84rem] tabular-nums text-text-muted">
        {en ? (
          <>
            Word {session.i + 1} of {total}
          </>
        ) : (
          <>{tw ? `第 ${session.i + 1} / ${total} 個` : `第 ${session.i + 1} / ${total} 个`}</>
        )}
      </p>
      <button
        key={`${session.i}-${session.flipped}`}
        type="button"
        onClick={onFlip}
        disabled={session.flipped}
        aria-label={session.flipped ? `${w.word}: ${sense[level]}` : text.cardAria.replace("{word}", w.word)}
        className="home-pop mt-4 flex min-h-[220px] w-full flex-col items-center justify-center rounded-[18px] border border-line-strong bg-panel px-6 py-8 text-center disabled:cursor-default"
      >
        <span className="text-[clamp(1.7rem,6vw,2.3rem)] font-bold tracking-[-0.03em]">{w.word}</span>
        {session.flipped ? (
          <>
            <span className="mt-1 text-[0.8rem] text-text-muted">{sense.pos}</span>
            <span className="mt-4 max-w-[36ch] text-[1rem] leading-[1.5]">{sense[level]}</span>
          </>
        ) : (
          <span className="mt-4 text-[0.82rem] text-text-muted-2">{text.tapToShow}</span>
        )}
      </button>
      {session.flipped && (
        <div className="home-pop mt-3 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onRate(false)}
            className="min-h-[44px] rounded-[10px] border border-coral/40 text-[0.9rem] font-semibold text-coral transition-colors hover:bg-coral/10"
          >
            {text.again}
          </button>
          <button
            type="button"
            onClick={() => onRate(true)}
            className="min-h-[44px] rounded-[10px] border border-teal bg-teal text-[0.9rem] font-semibold text-teal-ink transition-opacity hover:opacity-90"
          >
            {text.gotIt}
          </button>
        </div>
      )}
    </>
  );
}
