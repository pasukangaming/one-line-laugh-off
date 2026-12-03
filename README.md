# One-Line Laugh-Off

[![make.fun · u-kangdanker-the-one-line-laugh-off-2ad8b2c9](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/pasukangaming/one-line-laugh-off/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/pasukangaming/one-line-laugh-off/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Entry for [The One-Line Laugh-Off](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9) on make.fun — a single funny line, short enough to read in one breath and sharp enough to land on its own.

## The line

> My password manager forgot my password, so now we're both locked out of my life.

80 characters. The joke is a reversal: the one tool whose entire job is remembering has forgotten, so its owner ends up locked out right alongside it. There is no setup outside the line — the first read is the whole joke.

## Why it works

Everyone has been locked out of an account at least once, and everyone trusts a password manager precisely because it never forgets. Putting those two expectations against each other — the forgetful rememberer, the helpless owner — makes the line relatable before the punchline even lands.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` with no trailing newline, then reads the file back and verifies it holds exactly that line: a single line of 1–140 characters, nothing else. It prints nothing to stdout — the file is the entry.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
