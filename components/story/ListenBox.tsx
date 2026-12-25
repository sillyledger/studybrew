"use client";

import { useEffect, useRef, useState } from "react";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { showsXiaoyuzhou } from "@/lib/shows";

// "Listen to this story" on story pages: ▶ Play here (our own player for the
// story's audio file), Spotify, Apple and 小宇宙. The Spotify and Apple iframes
// are only rendered after their tab is clicked, so nothing from Spotify or
// Apple loads on a page view. Only the audio file's length is read on page
// load (preload="metadata"), not the whole file, until play is pressed. The page leaves out the Spotify/Apple URLs in
// mainland China, so only Play here shows there (and 小宇宙 on the Simplified Chinese pages).
//
// Once Play here has been started and scrolls out of view, a compact bar
// (play/pause, title, time, a thin progress line) is pinned to the top of the
// screen just below the site nav, so the learner can pause without scrolling
// back. It drives the same <audio>, so nothing restarts, and hides when the
// player is back in view. It sits under the nav menus (z-20), the word
// popover (z-30) and the word sheet (z-50). Not for the Spotify/Apple embeds.
//
// `links` are plain outline pills that open in a new tab (no iframes, nothing
// loads from them on the page): 小宇宙 in Simplified Chinese, and on Story Valley also
// Spotify and Apple (it passes no embeds).

type Tab = "here" | "spotify" | "apple";

// The players never open a new tab: the iframes are sandboxed without pop-ups.
const EMBED_SANDBOX = "allow-scripts allow-same-origin allow-presentation allow-forms";
const SPEEDS = [0.75, 1, 1.25] as const;

function time(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function ListenBox({
  title,
  audioUrl,
  spotifyEmbed,
  appleEmbed,
  links = [],
  locale = "en",
}: {
  title: string;
  audioUrl: string | null;
  spotifyEmbed: string | null;
  appleEmbed: string | null;
  /** Platforms as plain links that open in a new tab. */
  links?: { label: string; href: string }[];
  locale?: Locale;
}) {
  const t = getDict(locale).storyPage;
  const tabs: { value: Tab; label: string }[] = [
    ...(audioUrl ? [{ value: "here" as const, label: t.playHere }] : []),
    ...(spotifyEmbed ? [{ value: "spotify" as const, label: "Spotify" }] : []),
    ...(appleEmbed ? [{ value: "apple" as const, label: "Apple" }] : []),
  ];
  // Only Play here can be selected on load: an embed waits for its click.
  const [selected, setSelected] = useState<Tab | null>(audioUrl ? "here" : null);
  if (!tabs.length && !links.length) return null;
  // Three options on a phone: Play here on its own row, the other two side by
  // side under it, so none is left alone on a row. Simplified Chinese has 小宇宙 too.
  const even = tabs.length + links.length === 3 && !showsXiaoyuzhou(locale);

  return (
    <section aria-labelledby="listen" className="mt-8 rounded-[20px] bg-panel p-5 sm:p-6">
      <h2 id="listen" className="text-[1rem] font-bold tracking-[-0.02em]">
        {t.listenTitle}
      </h2>
      <div role="group" aria-label={t.where} className={`mt-3.5 flex flex-wrap gap-1.5 sm:gap-2 ${even ? "max-sm:grid max-sm:grid-cols-2 max-sm:[&>*]:justify-center max-sm:[&>:first-child]:col-span-2" : ""}`}>
        {tabs.map((tab) => {
          const on = selected === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(tab.value)}
              className={`inline-flex h-9 items-center rounded-full px-3.5 text-[0.8rem] sm:px-4 sm:text-[0.84rem] font-semibold transition-colors ${
                on ? "bg-accent text-teal-ink" : "border border-line-strong text-text-primary hover:bg-panel-hover"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-line-strong px-3.5 text-[0.8rem] font-semibold text-text-primary transition-colors hover:bg-panel-hover sm:px-4 sm:text-[0.84rem]"
          >
            {link.label}
            <span aria-hidden="true" className="text-[0.75em] text-text-muted">↗</span>
            <span className="sr-only">{t.opensNewTab}</span>
          </a>
        ))}
      </div>
      {selected === null && tabs.length > 0 && (
        <p className="mt-3.5 text-[0.85rem] text-text-muted">{t.choose}</p>
      )}
      {/* One player at a time: switching unmounts the other one. */}
      {selected !== null && (
        <div className="mt-4">
          {selected === "here" && audioUrl && <Player src={audioUrl} title={title} locale={locale} />}
          {selected === "spotify" && spotifyEmbed && (
            <iframe
              title={`${title} on Spotify`}
              src={spotifyEmbed}
              height={152}
              sandbox={EMBED_SANDBOX}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="block h-[152px] w-full max-w-full overflow-hidden rounded-[12px] border-0"
            />
          )}
          {selected === "apple" && appleEmbed && (
            <iframe
              title={`${title} on Apple Podcasts`}
              src={appleEmbed}
              height={175}
              sandbox={EMBED_SANDBOX}
              allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
              className="block h-[175px] w-full max-w-full overflow-hidden rounded-[12px] border-0 bg-transparent"
            />
          )}
        </div>
      )}
    </section>
  );
}

// No playable data this long after pressing play (or mid-story): give up and
// say so, instead of "Loading audio…" forever.
const STALL_MS = 15000;

const roundButton =
  "grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.72rem] sm:h-10 sm:w-10 font-semibold text-text-muted hover:bg-panel-hover hover:text-text-primary";

function Player({ src, title, locale }: { src: string; title: string; locale: Locale }) {
  const t = getDict(locale).storyPage;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [failed, setFailed] = useState(false);
  // The compact bar: shown once play was pressed, while the player is off screen.
  const playerRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(true);
  const [barTop, setBarTop] = useState(0);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    // The top 80px don't count: the sticky site nav covers them.
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  const showBar = started && !inView;

  // Just below the sticky nav (its bottom edge; 0 if there is none).
  useEffect(() => {
    if (!showBar) return;
    const measure = () => {
      const nav = document.querySelector("[data-site-nav]");
      setBarTop(nav ? Math.max(0, Math.round(nav.getBoundingClientRect().bottom)) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [showBar]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.defaultPlaybackRate = speed;
    audio.playbackRate = speed;
  }, [speed]);

  // The length can load before hydration (file in the HTTP cache), so its
  // events are missed: read it once on mount.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
  }, []);

  function fail() {
    const audio = audioRef.current;
    audio?.pause();
    setLoading(false);
    setPlaying(false);
    setFailed(true);
  }

  // Watchdog: still loading after STALL_MS → fail.
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(fail, STALL_MS);
    return () => window.clearTimeout(timer);
  }, [loading]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // After a failure, start over with a fresh request.
      if (failed) audio.load();
      setFailed(false);
      if (audio.readyState < 3) setLoading(true);
      audio.play().catch((error: unknown) => {
        const name = error instanceof DOMException ? error.name : "";
        if (name === "NotAllowedError" || name === "AbortError") setLoading(false);
        else fail();
      });
    } else {
      audio.pause();
    }
  }

  function skip(seconds: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration || 0, audio.currentTime + seconds));
  }

  const status = failed ? t.audioError : loading ? t.loading : title;
  const progress = duration > 0 ? Math.min(1, current / duration) : 0;
  const playIcon = loading ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px] animate-spin">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity={0.3} strokeWidth={2.5} />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 4.8v14.4L19.5 12z" />}
    </svg>
  );

  return (
    <div ref={playerRef} role="region" aria-label={t.storyPlayer} className="rounded-[14px] border border-line bg-panel-2 px-3 py-2.5">
      {/* Rendered in place (fixed; no ancestor is transformed), so it keeps
          the page's --accent, e.g. Story Valley's green. */}
      {showBar && (
        <div
          role="region"
          aria-label={t.storyPlayerCompact}
          style={{ top: barTop }}
          className="fixed inset-x-0 z-[19] border-b border-line bg-panel shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
        >
          <div className="mx-auto flex max-w-[1120px] items-center gap-3 py-1.5 pl-[calc(1rem+env(safe-area-inset-left))] pr-[calc(1rem+env(safe-area-inset-right))] sm:px-6">
            <button
              type="button"
              onClick={toggle}
              aria-label={loading ? t.loadingAria : playing ? t.pause : t.play}
              aria-busy={loading}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-teal-ink hover:opacity-90 sm:h-9 sm:w-9"
            >
              {playIcon}
            </button>
            <span className={`min-w-0 flex-1 truncate text-[0.82rem] font-semibold ${failed ? "text-coral" : ""}`}>
              {failed ? status : title}
            </span>
            <span className="shrink-0 text-[0.75rem] tabular-nums text-text-muted">
              {time(current)} / {time(duration)}
            </span>
          </div>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-panel-hover">
            <span className="block h-full bg-accent" style={{ width: `${progress * 100}%` }} />
          </span>
        </div>
      )}
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPlaying={() => setLoading(false)}
        onCanPlay={(e) => !e.currentTarget.paused && setLoading(false)}
        onWaiting={() => setLoading(true)}
        onPause={() => {
          setPlaying(false);
          setLoading(false);
        }}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const length = e.currentTarget.duration;
          if (Number.isFinite(length) && length > 0) setDuration(length);
          e.currentTarget.playbackRate = speed;
        }}
        onDurationChange={(e) => {
          const length = e.currentTarget.duration;
          if (Number.isFinite(length) && length > 0) setDuration(length);
        }}
        onError={fail}
      />
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:flex-nowrap sm:gap-x-2.5">
        <button type="button" onClick={() => skip(-10)} aria-label={t.back10} className={roundButton}>
          −10
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={loading ? t.loadingAria : playing ? t.pause : t.play}
          aria-busy={loading}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-teal-ink hover:opacity-90"
        >
          {playIcon}
        </button>
        <button type="button" onClick={() => skip(10)} aria-label={t.forward10} className={roundButton}>
          +10
        </button>

        <div className="order-last flex min-w-0 basis-full flex-col gap-0.5 sm:order-none sm:basis-auto sm:flex-1">
          <span role="status" className={`truncate text-[0.8rem] font-semibold ${failed ? "text-coral" : ""}`}>{status}</span>
          <div className="flex items-center gap-2 text-[0.72rem] tabular-nums text-text-muted">
            <span>{time(current)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(current, duration || 0)}
              onChange={(e) => {
                if (audioRef.current) audioRef.current.currentTime = Number(e.target.value);
              }}
              aria-label={t.progress}
              aria-valuetext={locale === "en" ? `${time(current)} of ${time(duration)}` : `${time(current)} / ${time(duration)}`}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-[var(--accent,#5DCAA5)]"
            />
            <span>{time(duration)}</span>
          </div>
        </div>

        <div role="group" aria-label={t.speed} className="ml-auto inline-flex shrink-0 rounded-[10px] border border-line bg-panel p-[3px] sm:ml-0">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={speed === s}
              onClick={() => setSpeed(s)}
              className="h-7 rounded-[7px] px-1.5 text-[0.72rem] sm:px-2 sm:text-[0.74rem] tabular-nums text-text-muted hover:text-text-primary aria-pressed:bg-panel-hover aria-pressed:font-semibold aria-pressed:text-text-primary"
            >
              {s}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
