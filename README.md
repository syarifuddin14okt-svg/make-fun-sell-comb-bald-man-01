# Snowblower for the Desert — one-line entry

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/syarifuddin14okt-svg/make-fun-sell-comb-bald-man-01/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/syarifuddin14okt-svg/make-fun-sell-comb-bald-man-01/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

A program that writes one original sales line to `/output/entry.txt`,
for make.fun's "Sell a Comb to a Bald Man in One Line" bounty
(u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da, $2, 10 paid places).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–199 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 140
characters (UTF-8, 1–199 allowed), a single line — a snowblower pitched
dead straight to a desert walker, with a price, a reason, and the laugh
landing in the last few words. The pair is deliberately not the comb and
the bald man retold: the judge's brief rewards an unexpected pair.

License: MIT (see LICENSE).
