# Chinese site translation inventory

Generated from `app/(en)/**/page.tsx` and the built sitemap at the start of `feat/zh-site-full`.
Delete this file before merging.

## Route source files in `app/(en)/`

- `/`
- `/[...missing]`
- `/about`
- `/beta`
- `/checkout`
- `/contact`
- `/cookies`
- `/demo`
- `/flashcards`
- `/flashcards/english/[slug]`
- `/for/learners`
- `/for/mainland-china`
- `/for/parents`
- `/for/students`
- `/for/tutors`
- `/help`
- `/help/account-plans`
- `/help/account-plans/beta-codes`
- `/help/account-plans/free-and-plus`
- `/help/getting-started`
- `/help/getting-started/get-started-in-5-minutes`
- `/help/getting-started/trying-without-an-account`
- `/help/getting-started/using-on-your-phone`
- `/help/notes-notebooks`
- `/help/notes-notebooks/import-into-a-note`
- `/help/notes-notebooks/notebooks-and-folders`
- `/help/notes-notebooks/search-and-trash`
- `/help/privacy-data`
- `/help/privacy-data/export-or-delete-your-data`
- `/help/privacy-data/what-study-brew-stores`
- `/help/stories-audio`
- `/help/stories-audio/listening-to-stories`
- `/help/stories-audio/saving-words-from-stories`
- `/help/words-review`
- `/help/words-review/export-your-words`
- `/help/words-review/how-reviewing-works`
- `/help/words-review/tap-a-word-save-it`
- `/practice`
- `/practice/minimal-pairs`
- `/practice/tongue-twisters`
- `/pricing`
- `/privacy`
- `/product`
- `/product/dictionary`
- `/product/flashcards`
- `/product/notes-and-import`
- `/product/stories-and-reads`
- `/product/tap-a-word`
- `/product/words-and-review`
- `/roadmap`
- `/stories`
- `/stories/[slug]`
- `/stories/characters`
- `/stories/characters/[slug]`
- `/stories/story-valley`
- `/stories/story-valley/[slug]`
- `/terms`
- `/waitlist/confirm`

## Sitemap URLs by group

### Home / About / Roadmap / Contact (4)

- `/`
- `/about`
- `/roadmap`
- `/contact`

### Product (7) — done

- All 7 pages share one component each in `components/pages/product/`, with the demo panels in `components/product/demos/` taking a `locale`.

### Who it's for (5)

- `/for/learners`
- `/for/mainland-china`
- `/for/parents`
- `/for/students`
- `/for/tutors`

### Help (22) — done

- Shared shell: `components/help/HelpArticle.tsx` (eyebrow + title + read time + prev/next + feedback), `HelpTopicPage.tsx`, `HelpSidebar.tsx`, `HelpPrevNext.tsx`, `HelpFeedback.tsx`, `HelpTip.tsx`, `SoonTag.tsx`, `HelpSearch.tsx`, `Rich.tsx` (inline `<b>`/`<Link>` inside dictionary sentences).
- Page bodies: `components/pages/HelpHubPage.tsx` + `components/pages/help/*.tsx` (15 articles); demos moved to `components/help/ImportPreview.tsx`, `TapWordPreview.tsx`, `ReviewPreview.tsx`.
- `/help` (hub, `components/pages/HelpHubPage.tsx`)
- `/help/account-plans`
- `/help/account-plans/beta-codes`
- `/help/account-plans/free-and-plus`
- `/help/getting-started`
- `/help/getting-started/get-started-in-5-minutes`
- `/help/getting-started/trying-without-an-account`
- `/help/getting-started/using-on-your-phone`
- `/help/notes-notebooks`
- `/help/notes-notebooks/import-into-a-note`
- `/help/notes-notebooks/notebooks-and-folders`
- `/help/notes-notebooks/search-and-trash`
- `/help/privacy-data`
- `/help/privacy-data/export-or-delete-your-data`
- `/help/privacy-data/what-study-brew-stores`
- `/help/stories-audio`
- `/help/stories-audio/listening-to-stories`
- `/help/stories-audio/saving-words-from-stories`
- `/help/words-review`
- `/help/words-review/export-your-words`
- `/help/words-review/how-reviewing-works`
- `/help/words-review/tap-a-word-save-it`

- Sample words, note titles and screenshot copy inside the demos stay English; only the surrounding copy is translated.

### Flashcards (5) — done

- `/flashcards` (hub, `components/pages/FlashcardsPage.tsx`)
- The four decks share `components/pages/FlashcardDeckPage.tsx` + `components/FlashcardDeck.tsx`; `/flashcards/english/[slug]` stays dynamic (same as English), `/zh/flashcards/english/[slug]` uses `generateStaticParams`. Deck titles/definitions/examples stay English.
- `/flashcards/english/everyday-words`
- `/flashcards/english/grammar`
- `/flashcards/english/idioms`
- `/flashcards/english/verbs`

### Practice (3) — done

- `/practice` (hub, `components/pages/PracticePage.tsx`)
- `/practice/minimal-pairs` (`components/MinimalPairs.tsx`, pair data in `lib/minimal-pairs.ts`; words and respellings stay English)
- `/practice/tongue-twisters` (`components/pages/TongueTwistersPage.tsx` + `components/TongueTwisters.tsx`; twister titles and lines stay English, difficulty/notes/tips translated)

### Stories (118) — done

- `/stories` (hub, `components/pages/StoriesHubPage.tsx` + `components/StoriesBrowser.tsx`)
- `/stories/story-valley` (hub, `components/pages/StoryValleyHubPage.tsx`)
- `/stories/characters`, all 9 character-detail pages, all 73 regular story URLs via `/stories/[slug]`, and all 33 Story Valley episodes via `/stories/story-valley/[slug]`.

### Legal (stay English) (3)

- `/privacy`
- `/terms`
- `/cookies`

### Existing Chinese (3)

- `/zh`
- `/zh/for/mainland-china`
- `/zh/pricing`

### Other (4) — done

- `/demo` (`components/pages/DemoPage.tsx` + `components/demo/DemoPlayground.tsx`; the sample story, words and meanings stay English)
- `/beta` (`components/pages/BetaPage.tsx` + `components/beta/CopyCode.tsx`; the little app screenshots keep English app labels)
- `/waitlist/confirm` (`components/pages/WaitlistConfirmPage.tsx`; the confirm email and the redirect follow the signup's language)
- `/pricing` — already Chinese under Existing Chinese

## Notes

- `/privacy`, `/terms` and `/cookies` stay English with the existing note.
- `/checkout` already has `/zh/checkout` but is not indexed in the sitemap.
- Story/character/deck URLs above are the concrete URLs present in the baseline sitemap; the source route uses `generateStaticParams` from the same data.
