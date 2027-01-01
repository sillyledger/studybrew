import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import LegalNotice from "@/components/LegalNotice";

const h2 = "mt-10 text-[1.3rem] font-bold text-text-primary first:mt-0";
const p = "mt-3 text-[0.95rem] leading-[1.7] text-text-muted";
const ul = "mt-3 list-disc space-y-2 pl-5 text-[0.95rem] leading-[1.7] text-text-muted";
const a = "text-teal underline decoration-teal-dim underline-offset-2 hover:text-text-primary";

export const metadata: Metadata = {
  title: "Cookie Policy | Study Brew",
  description: "Which cookies Study Brew uses and how to manage them.",
};

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" lastUpdated="January 1, 2027">
      <LegalNotice />

      <p className={p}>
        This Cookie Policy explains how Study Brew uses cookies on{" "}
        <strong>app.studybrew.co</strong> and <strong>studybrew.co</strong>.
      </p>

      <h2 className={h2}>The app (app.studybrew.co)</h2>
      <p className={p}>
        The app has no tracking or analytics. It only uses cookies to keep
        you signed in and remember your language. When you sign in, our sign-in
        provider (Supabase) sets the sign-in cookies so you stay signed in
        between visits. Without them, you would need to sign in again on every page load.
      </p>

      <h2 className={h2}>The website (studybrew.co)</h2>
      <p className={p}>
        On our website, we use Google Analytics 4 to see which pages people
        visit and how they find us. It sets cookies named _ga and _ga_
        followed by an ID, and sends usage data to Google, such as pages
        viewed, device type and approximate location. We turn off Google's
        advertising features, including Google signals and ad
        personalization. The website has no sign-in, so it sets no sign-in
        cookies. If you visit from the EU, Iceland, Liechtenstein, Norway, the
        UK or Switzerland, we only use Google Analytics if you accept it. We use
        your IP address to see which country you are in and decide whether to
        show the cookie banner. Wherever you are, you can change your choice at
        any time under Cookie settings at the bottom of our website pages,
        except on our pages for kids.
      </p>

      <h2 className={h2}>Language and saved progress</h2>
      <p className={p}>
        We use one cookie, named sb-lang, to remember the language you choose.
        The website and the app share it. It is not used for tracking.
        Another cookie, named sb-consent, remembers your cookie choice for 6
        months. The word game saves your progress in your own browser, and we don't receive it.
        The app also saves a few small things in your browser, such as display
        settings and recently played audio. None of this is used for tracking.
      </p>

      <h2 className={h2}>Spotify and Apple Podcasts players</h2>
      <p className={p}>
        Story pages can show a Spotify or Apple Podcasts player. These
        players only load when you click Spotify or Apple. Once loaded,{" "}
        <a className={a} href="https://www.spotify.com/legal/cookies-policy/" target="_blank" rel="noopener noreferrer">
          Spotify
        </a>{" "}
        or{" "}
        <a className={a} href="https://www.apple.com/legal/privacy/en-ww/cookies/" target="_blank" rel="noopener noreferrer">
          Apple
        </a>{" "}
        may set their own cookies, under their own cookie policies. If you
        don't click them, nothing loads from them. Our own player (&quot;Play
        here&quot;) and Story Valley pages use no third-party players.
      </p>

      <h2 className={h2}>Checkout</h2>
      <p className={p}>
        The Paddle checkout loads only on the checkout page (studybrew.co/checkout).
        There,{" "}
        <a className={a} href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer">
          Paddle
        </a>{" "}
        may set cookies needed for payment.
      </p>

      <h2 className={h2}>Pages without analytics</h2>
      <p className={p}>
        These pages load no analytics, in any language: all Story Valley pages,
        the Parents page, and the Stories page when you filter it to Story
        Valley or open a search link. If you start typing a search on the
        Stories page, analytics stops at that moment and your search text is not
        sent to Google. They set no analytics or advertising cookies. If you
        visited other pages on our website before, Google Analytics cookies from
        those visits may still be in your browser, but nothing is sent to Google
        from these pages.
      </p>

      <h2 className={h2}>What We Don't Use</h2>
      <ul className={ul}>
        <li>No advertising or marketing cookies</li>
        <li>No ad personalization or retargeting</li>
        <li>We do not sell your data</li>
      </ul>

      <h2 className={h2}>Managing Cookies</h2>
      <p className={p}>
        You can block or clear cookies at any time in your browser settings.
        Blocking the sign-in cookies signs you out of the app. Blocking the analytics
        cookies does not change how Study Brew works. To opt out of Google
        Analytics on all websites, you can install the{" "}
        <a className={a} href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          Google Analytics opt-out add-on
        </a>
        .
      </p>

      <h2 className={h2}>Contact</h2>
      <p className={p}>
        Questions about this policy? Email us at{" "}
        <a className={a} href="mailto:pieter@point7.be">pieter@point7.be</a>.
      </p>
    </LegalLayout>
  );
}
