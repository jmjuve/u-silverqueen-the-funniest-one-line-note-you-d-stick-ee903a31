# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

[![make.fun](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/jmjuve/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/jmjuve/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

> To whoever finished the milk and put the empty carton back in the fridge:
> I know where you sleep. Good morning. I love you.

A tiny domestic crime, a mock-serious threat, and the warmth landing last —
the note a real housemate or partner would actually stick on the mirror.

## Run it

Node standard library only, no network, no dependencies. It self-checks
the 1–140 character gate and writes `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set), mode 0644:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Files

- `main.ts` — the entry program and its gate self-checks.
- `LICENSE` — MIT, committed by `makefun init`.
