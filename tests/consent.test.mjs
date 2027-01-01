// Checks who must be asked before analytics runs, and what a choice does. Run with: npm test
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { CONSENT_MAX_AGE, analyticsAllowed, gaCookieDeletions, mustAskFirst, needsBanner, readConsent } from "../lib/consent.ts";

test("Europe is asked first, and so is an unknown country", () => {
  const europe =
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH RE GP MQ GF YT MF AX be".split(" ");
  for (const c of [...europe, null, undefined, "", "XX", "T1", "???"]) assert.equal(mustAskFirst(c), true, String(c));
  for (const c of ["TW", "CN", "US", "JP", "KR", "BR", "TR", "UA", "RS"]) assert.equal(mustAskFirst(c), false, c);
});

test("analytics runs only after a yes in Europe, and until a no elsewhere", () => {
  assert.equal(analyticsAllowed(null, null), false); // country not known yet
  assert.equal(analyticsAllowed(null, true), false);
  assert.equal(analyticsAllowed(null, false), true);
  for (const askFirst of [null, true, false]) {
    assert.equal(analyticsAllowed("analytics", askFirst), true);
    assert.equal(analyticsAllowed("essential", askFirst), false);
  }
});

test("the banner shows only in Europe without a saved choice", () => {
  assert.equal(needsBanner(null, true), true);
  for (const [choice, askFirst] of [[null, null], [null, false], ["analytics", true], ["essential", true]])
    assert.equal(needsBanner(choice, askFirst), false);
});

test("the saved choice is read from the cookies, and anything odd is no choice", () => {
  assert.equal(readConsent("_ga=GA1.1.1; sb-consent=analytics; sb-lang=nl"), "analytics");
  assert.equal(readConsent("sb-consent=essential"), "essential");
  for (const c of ["", null, "sb-consent=", "sb-consent=yes", "x-sb-consent=analytics", "sb-lang=nl"]) assert.equal(readConsent(c), null);
  assert.equal(Math.round(CONSENT_MAX_AGE / 86400), 182);
});

test("both Google Analytics cookies are deleted, also on the parent domain", () => {
  const all = gaCookieDeletions("studybrew.co", "G-YJBP409ZS3");
  for (const name of ["_ga", "_ga_YJBP409ZS3"]) {
    assert.ok(all.includes(`${name}=; path=/; max-age=0`));
    assert.ok(all.includes(`${name}=; path=/; max-age=0; domain=.studybrew.co`));
  }
});

test("every language has the whole banner, and none names Google", () => {
  const files = fs.readdirSync(new URL("../lib/i18n/", import.meta.url));
  const dicts = files.filter((f) => /^[a-z]{2}(-[A-Z]{2})?\.ts$/.test(f));
  assert.equal(dicts.length, 10);
  const blockOf = (file) =>
    fs.readFileSync(new URL(`../lib/i18n/${file}`, import.meta.url), "utf8").match(/^ {2}"?consent"?: \{\n(.*?)^ {2}\}/ms)?.[1] ?? "";
  const keys = [...blockOf("en.ts").matchAll(/^ {4}(\w+):/gm)].map((m) => m[1]);
  assert.equal(keys.length, 12);
  for (const file of dicts) {
    for (const key of keys) assert.match(blockOf(file), new RegExp(`^ {4}"?${key}"?: ".+"`, "m"), `${file} ${key}`);
    assert.doesNotMatch(blockOf(file), /google/i, file);
  }
});
