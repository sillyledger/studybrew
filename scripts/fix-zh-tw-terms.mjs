// One-off Taiwan-wording pass over lib/i18n/zh-TW.ts.
// OpenCC s2twp gets the characters right but keeps a few Mainland terms.
// Each rule is printed with its hit count so the change is auditable.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const file = path.join(root, "lib/i18n/zh-TW.ts");

const rules = [
  // Required Taiwan terms.
  ["單詞", "單字"],
  ["郵箱", "電子信箱"],
  ["賬號", "帳號"],
  ["卡片", "單字卡"],
  ["回收站", "垃圾桶"],
  ["詞典", "字典"],
  ["英語", "英文"],
  ["文本", "文字"],
  ["選中", "選取"],
  ["撤銷", "復原"],
  // "1 天后" is "one day later", not the goddess 天后.
  ["天后", "天後"],
  // Swiping a card, not rowing a boat.
  ["划走", "滑走"],
  ["ogLocale\": \"zh_CN\"", "ogLocale\": \"zh_TW\""],
  // QQ Mail and 163 are named in Simplified Chinese and in texts about China
  // only. After the 電子信箱 rule above, so match its result.
  ["用 Gmail、QQ 電子信箱、163 電子信箱或任何電子信箱註冊", "用 Gmail 或其他任何電子信箱註冊"],
  ["Gmail、Outlook、QQ 電子信箱、163 電子信箱，或你自己的電子信箱。", "Gmail、Outlook，或你自己的電子信箱。"],
  // Same for the other China texts. The two China rows of the tap-a-word table
  // (中國大陸, 中文釋義) also have to be taken out by hand.
  ["在中國能用，支援支付寶付款", "點一下單字，就能看到中文意思"],
  ["銀行卡、PayPal、Apple Pay、Google Pay 或支付寶。", "線上安全付款。"],
  ["Spotify、Apple 和小宇宙上也有。", "Spotify 和 Apple 上也有。"],
  ["在這個網站上，還有 Spotify、Apple 和小宇宙。", "在這個網站上，還有 Spotify 和 Apple。"],
  ["直接在這個頁面按播放，和孩子一起聽。沒有廣告，不用註冊，在中國也能聽。", "直接在這個頁面按播放，和孩子一起聽。沒有廣告，不用註冊。"],
  ["QQ 電子信箱、163、Gmail、Outlook 都能用。", "Gmail、Outlook 或其他任何電子信箱都能用。"],
];

let text = fs.readFileSync(file, "utf8");

for (const [from, to] of rules) {
  const hits = text.split(from).length - 1;
  if (hits > 0) text = text.split(from).join(to);
  console.log(`${from} -> ${to}: ${hits}`);
}

// 里 is correct in 里程/里程碑 (milestone), so convert it everywhere else.
const liHits = (text.match(/里(?!程)/g) ?? []).length;
text = text.replace(/里(?!程)/g, "裡");
console.log(`里 -> 裡 (except 里程): ${liHits}`);

fs.writeFileSync(file, text);
