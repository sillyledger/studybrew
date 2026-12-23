// Puts invisible break marks (zero-width spaces, U+200B) between the phrases of Japanese
// headings. Japanese has no spaces, so without them a heading breaks in the middle of a
// word. app/globals.css lets Japanese headings break only at these marks.
//
// Works on scripts/translation-chunks/ja-*.json (titles, headings and questions, see
// HEADING) and on the short lines of lib/roadmap-ja.ts. Safe to run twice.
//
// Run: npm i --no-save budoux && node scripts/japanese-breaks.mjs && node scripts/merge-translation.mjs ja

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
const require = createRequire(process.env.BUDOUX ? path.join(process.env.BUDOUX, "x.js") : import.meta.url);
const parser = require("budoux").loadDefaultJapaneseParser();

const MARK = "\u200b";
const HEADING = /(title|heading|h1)\d?$|titleLine\d$|step\d$|about\.started$|\.q$|quiz\.question$|relatedFallback$|moreInApp$|yourWords$|readsTitle$|moreWith$|moreFrom$|\.more$|allWith$|moreCharacters$|episodesWith$|allEpisodes$|comingSoonTitle$|(finalCta|ctaSub)$/i;
const NOT_HEADING = /metaTitle|^menu\.|^site\.|^nav\.|titleSuffix|MetaSuffix|^demo\.title$|^beta\.title$|^waitlistConfirm\.title$|notFoundTitle/i;

// Words and set phrases the splitter cuts in two: "切り|替え" stays "切り替え".
const TOGETHER = ["切り替え", "ひと口", "一括払い", "子ども向け", "もうすぐ", "よくある", "その場", "どこからでも", "ありのまま", "知っておきたい", "ついていき", "できること", "しないこと", "必要なこと", "約束すること", "そのほか", "どのくらい", "選んでみて", "選ぶこと", "ちょうどいい", "したとき", "かないとき", "くるとき", "するもの", "見つかる", "うまくいか", "こんな方", "寝る前"];
// And long pieces it leaves whole.
const APART = [["ポッドキャストではありません", 7], ["アカウント不要です", 5], ["アプリでもっと", 4], ["ストーリーでした", 5], ["ただいま準備中です", 4], ["育てていきましょう", 3]];
const cut = new RegExp(TOGETHER.map((w) => [...w].join(`${MARK}?`)).join("|"), "g");

export function phrases(text) {
  return text
    .replaceAll(MARK, "")
    .split("\n")
    .map((line) => {
      // Placeholders and Latin names stay in one piece.
      const kept = [];
      const masked = line.replace(/\{\w+\}|[A-Za-z0-9][A-Za-z0-9 .,'’–-]*[A-Za-z0-9]|[A-Za-z0-9]/g, (m) => { kept.push(m); return String.fromCharCode(0xe000 + kept.length - 1); });
      const parts = parser.parse(masked);
      // A part of one character, or one that starts with a mark that may not start a line, joins the part before it.
      const joined = [];
      for (const part of parts) {
        if (joined.length && (part.length < 2 || /^[。、！？：）」』ーぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(part) || /[「（『]$/.test(joined.at(-1)))) joined[joined.length - 1] += part;
        else joined.push(part);
      }
      return joined
        .join(MARK)
        .replace(cut, (w) => w.replaceAll(MARK, ""))
        .replace(/.+/, (w) => APART.reduce((t, [x, at]) => t.replaceAll(x, x.slice(0, at) + MARK + x.slice(at)), w))
        .replace(/：(?=[^\u200b])/g, `：${MARK}`)
        .replace(/[\ue000-\uf8ff]/g, (c) => kept[c.charCodeAt(0) - 0xe000]);
    })
    .join(`${MARK}\n`); // the "\n" of the home headings is hidden on small screens
}

if (process.argv[1]?.endsWith("japanese-breaks.mjs")) {
  const dir = path.join(root, "scripts/translation-chunks");
  let n = 0;
  for (const f of fs.readdirSync(dir).filter((x) => /^ja-\d+\.json$/.test(x))) {
    const file = path.join(dir, f);
    const strings = JSON.parse(fs.readFileSync(file, "utf8"));
    for (const [key, value] of Object.entries(strings)) {
      if (!HEADING.test(key) || NOT_HEADING.test(key) || !/[ぁ-んァ-ヶ一-龯]/.test(value)) continue;
      // The help page's title is one sentence in two strings, with a line break only on large screens.
      strings[key] = phrases(value) + (key === "help.hub.heroTitle1" ? MARK : "");
      n++;
    }
    fs.writeFileSync(file, `${JSON.stringify(strings, null, 2).replaceAll(MARK, "\\u200b")}\n`);
  }
  const roadmap = path.join(root, "lib/roadmap-ja.ts");
  const text = fs.readFileSync(roadmap, "utf8").replace(/^( {2}".*": ")(.*)(",)$/gm, (line, a, value, b) => {
    const plain = value.replaceAll("\\u200b", "");
    return plain.endsWith("。") || plain.length < 7 ? `${a}${plain}${b}` : `${a}${phrases(plain).replaceAll(MARK, "\\u200b")}${b}`;
  });
  fs.writeFileSync(roadmap, text);
  console.log(`${n} headings`);
}
