import { DM_Sans } from "next/font/google";

// DM Sans (the app's typeface). Loaded as the variable font so the optical-
// size axis is available; the site only uses weights 400, 500, 600 and 700.
// --font-sans, --font-heading and --font-mono all point at it (globals.css).
// Shared by both root layouts (English and Chinese).
export const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
});
