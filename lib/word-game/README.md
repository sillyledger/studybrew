# Data for "Find the missing word" (/practice/word-game)

- `rounds.json`: the 500 rounds. `story` is the English path of the published
  story a sentence comes from; rounds without it were written for the game.
- `daily.json`: the ids of the 90 Daily words, in order. The first belongs to
  `DAILY_START` in `logic.ts`; after the last one the list starts again. Add new
  rounds to `rounds.json` only. Changing this file changes which word belongs
  to a date.
- `words.json`: every word that is accepted as a guess, separated by spaces.
  These are the five-letter words of the ENABLE word list, which is in the
  public domain (see `ENABLE-LICENSE.txt`). Every answer must be in it.

`npm test` checks all of this.
