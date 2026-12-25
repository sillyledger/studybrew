// The dictionary lookup behind tap-a-word (components/story/StoryWords.tsx) and
// the word game (components/WordGame.tsx): the app's public define endpoint.
// Client-safe. Results are kept in memory for as long as the page is open.

import type { Locale } from "@/lib/i18n/config";

const DEFINE_URL = "https://app.studybrew.co/api/public/define?word=";

// nl: the Dutch meaning for nl readers (Wiktionary + Open Dutch WordNet, same as the app).
// de: the German meaning for de readers (Wiktionary).
// fr: the French meaning for fr readers (Wiktionary + WOLF, same as the app).
// ko: the Korean meaning for ko readers (Wiktionary, same as the app).
// ja: the Japanese meaning for ja readers (Wiktionary, JMdict and Japanese WordNet, same as the app).
// es: the Spanish meaning for es readers (Wiktionary + the Spanish WordNet, same as the app).
// pt: the Brazilian Portuguese meaning for pt-BR readers (Wiktionary + OpenWN-PT, same as the app).
// zh: the Chinese meaning for zh-CN / zh-TW readers (ECDICT, same as the app).
export type Definition = { word: string; part_of_speech: string | null; phonetic: string | null; meaning: string; zh?: string; nl?: string; de?: string; fr?: string; ko?: string; ja?: string; es?: string; pt?: string };

// One lookup per word per page view (shared across taps). The app needs to know
// the page language (no cookie crosses to app.studybrew.co), so it goes in the URL.
const cache = new Map<string, Promise<Definition | null>>();
export function define(key: string, locale: Locale): Promise<Definition | null> {
  const id = `${locale}:${key}`;
  let hit = cache.get(id);
  if (!hit) {
    hit = fetch(DEFINE_URL + encodeURIComponent(key) + "&lang=" + locale)
      .then((r) => (r.ok ? (r.json() as Promise<Definition>) : null))
      .then((d) => (d && d.meaning ? d : null))
      .catch(() => {
        cache.delete(id); // a network error can be retried
        return null;
      });
    cache.set(id, hit);
  }
  return hit;
}

/** The meaning in the page's own language, or null (always null in English). */
export function localMeaning(def: Definition | null, locale: Locale): string | null {
  if (!def || locale === "en") return null;
  const text =
    locale === "zh-CN" || locale === "zh-TW" ? def.zh : locale === "pt-BR" ? def.pt : def[locale];
  return text?.trim() || null;
}
