import localFont from "next/font/local";
import "./fonts/fallback.css";

// DM Sans (the app's typeface). The variable font with the weight and optical-
// size (opsz) axes; the site only uses weights 400, 500, 600 and 700.
// --font-sans, --font-heading and --font-mono all point at it (globals.css).
// Shared by all root layouts. The files in lib/fonts come from
// @fontsource-variable/dm-sans (licence next to them).
//
// Two files, as Google Fonts serves them: "latin", preloaded on every page, and
// "latin-ext" (ā, ǎ, ő, ş…), which a browser only downloads when a page has one
// of those letters. next/font/local gives one unicode-range per call, so each
// file has its own call, and dmSans lists the other font by its name: next/font
// names a font after its const, so keep "dmSansLatin" the same in both places.
const dmSansLatin = localFont({
  src: "./fonts/dm-sans-latin-opsz-normal.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const dmSans = localFont({
  src: "./fonts/dm-sans-latin-ext-opsz-normal.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["dmSansLatin", "'DM Sans Fallback'"],
  variable: "--font-dm-sans",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});
