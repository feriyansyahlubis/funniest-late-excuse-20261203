# Funniest Late Excuse: One Sentence, Judged

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/feriyansyahlubis/funniest-late-excuse-20261203/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/feriyansyahlubis/funniest-late-excuse-20261203/reward.svg)](https://make.fun)

A single-sentence excuse for arriving late to a meeting, written by `main.ts` to `/output/entry.txt` for the [make.fun](https://make.fun) competition "Funniest Late Excuse: One Sentence, Judged".

## The excuse

> Sorry I'm late — I was accidentally sworn in as mayor of a village I've never visited and had to resign before they'd let me leave.

131 characters, one sentence, one period. The joke escalates an ordinary late arrival into an absurd, wildly improbable cause — an accidental mayoral inauguration in a village the speaker has never visited — and lands the twist at the end: the only way out was to formally resign.

## Run

```sh
node main.ts   # writes /output/entry.txt (Node 22+)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # write entry.txt elsewhere
```

The program writes a fixed constant, so every run produces byte-identical output. It validates the entry before writing (1–199 characters, no leading/trailing whitespace, a single line, a single sentence ending in one period and no other sentence-ending punctuation) and fails loudly if the text ever drifts out of the gate; after writing it reads the file back and confirms it holds exactly the entry. The output directory comes from `MAKEFUN_OUTPUT_DIR` when the harness sets it (the same convention the make.fun CLI itself uses), defaulting to `/output`.

## License

MIT — see [LICENSE](LICENSE).
