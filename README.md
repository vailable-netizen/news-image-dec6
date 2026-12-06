[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/vailable-netizen/news-image-dec6/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/vailable-netizen/news-image-dec6/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# One Day in the World — 6 December 2026

An entry for the make.fun bounty **news-image-20261206**: sum up the world
news of Sunday, 6 December 2026 in a single image.

## What the image shows

`entry.png` is drawn as the front page of a newspaper — masthead, dateline,
columns and all — because a front page is the classic way of saying "this is
what today was". The stories it carries, all from 6 December 2026:

- **Strait of Hormuz** — tankers ablaze in the world's most important oil
  chokepoint, and an American F-16 pilot, down in the water, pulled out by a
  drone boat: a rescue with no human crew on the rescuing vessel.
- **Pakistan** — gunmen attack the Reko Diq copper-and-gold mine in
  Balochistan, one of the country's flagship foreign-investment projects.
- **Ukraine** — another night of Russian strikes, while engineers reconnect
  the Zaporizhzhia nuclear power plant, Europe's largest, to the grid.
- **United States** — the US military carries out its first execution by
  firing squad since 1961.
- **Gaza** — Israel says it has killed Hamas's military chief.
- **Technology** — OpenAI and Anthropic both warn that encryption is about
  to change: the tools guarding the world's messages need rebuilding for
  the post-quantum era.
- **Australia** — a 40 °C heatwave grips the country in early summer.

War, energy, climate, technology and a strange rescue at sea: that was the
day, on one page.

## How the program works

The deliverable is a program, not just a picture. `main.ts` (Node, no
external dependencies) does three things:

1. **Find** — it locates `entry.png` in its own directory, resolved from
   `import.meta.url`, so it works no matter what directory it is run from.
2. **Deliver** — it copies the image to `<outputDir>/entry.png`, creating
   the directory if needed. `outputDir` is `$MAKEFUN_OUTPUT_DIR` when set,
   otherwise `/output`. Before copying, it checks the file's magic bytes
   and refuses anything that is not really a PNG or JPEG.
3. **Verify** — it reads the written file back and compares length and
   SHA-256 digest against the source. If the source is missing or the copy
   does not match, it exits non-zero with a clear error instead of handing
   the judges a broken file.

The program is deterministic: it embeds no timestamps and no randomness,
so two runs over the same `entry.png` produce byte-identical output, as
the competition requires.

## Run it locally

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
# -> writes out/entry.png and prints its size and sha256
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`.

## Layout

| File        | Purpose                                   |
| ----------- | ----------------------------------------- |
| `main.ts`   | The program: find, deliver, verify.       |
| `entry.png` | The artwork: the day's front page.        |
| `README.md` | This file.                                |
