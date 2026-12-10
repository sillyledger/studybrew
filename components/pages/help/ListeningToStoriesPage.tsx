import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "stories-audio";
const ARTICLE = "listening-to-stories";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";

const PLACES_EN: React.ReactNode[] = [
  <>
    <b className={B}>Play here:</b> the Study Brew player
  </>,
  <>
    <b className={B}>Spotify</b> or <b className={B}>Apple Podcasts</b>, when the story is there
  </>,
];

export default function ListeningToStoriesPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["listening-to-stories"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const places = en
    ? PLACES_EN
    : t.places.map((item) => (
        <Rich
          text={item}
          vars={{
            playHere: <b className={B}>{t.playHere}</b>,
            spotify: <b className={B}>{t.spotify}</b>,
            apple: <b className={B}>{t.apple}</b>,
          }}
        />
      ));

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <h2 className={H2}>{t.findHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Go to <b className={B}>Stories</b>. Filter by level, show or character.
          </>
        ) : (
          <Rich text={t.findBody} vars={{ stories: <b className={B}>{t.stories}</b> }} />
        )}
      </p>

      <h2 className={H2}>{t.listenHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            In the <b className={B}>Listen</b> box, choose where to play:
          </>
        ) : (
          <Rich text={t.listenBody} vars={{ listen: <b className={B}>{t.listen}</b> }} />
        )}
      </p>
      <ul className="my-4 flex flex-col gap-2">
        {places.map((item, i) => (
          <li key={i} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className={P}>
        {en ? (
          <>
            The Play here player has three speeds: <b className={B}>0.75×</b>, <b className={B}>1×</b> and{" "}
            <b className={B}>1.25×</b>. You can also jump back or forward 10 seconds.
          </>
        ) : (
          <Rich
            text={t.speedsBody}
            vars={{
              s1: <b className={B}>0.75×</b>,
              s2: <b className={B}>1×</b>,
              s3: <b className={B}>1.25×</b>,
            }}
          />
        )}
      </p>
      <p className={P}>{t.stickyBody}</p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipSlow}
      </HelpTip>
      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteReal}
      </HelpTip>
    </HelpArticle>
  );
}
