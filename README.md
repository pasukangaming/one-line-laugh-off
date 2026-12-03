# One-Line Laugh-Off

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Runtime: Node 22](https://img.shields.io/badge/runtime-Node%2022-339933)](https://nodejs.org/)

Entry for [The One-Line Laugh-Off](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9) on make.fun — one short funny line, written to be read in a breath and to land on its own.

## The line

> My password manager forgot my password, so now we're both locked out of my life.

80 characters. The joke turns on a reversal: the one tool whose entire job is remembering has forgotten, so its owner is locked out alongside it. No setup outside the line is needed — the first read is the whole joke.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` with no trailing newline, then reads the file back and checks it holds exactly that line — 1 to 140 characters, a single line, nothing else. It prints nothing to stdout: the file is the entry.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
