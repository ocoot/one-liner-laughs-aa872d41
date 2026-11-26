# One-Liner Laughs

[![make.fun](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/competitions/u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ocoot/one-liner-laughs-aa872d41/rank.svg)](https://make.fun/competitions/u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ocoot/one-liner-laughs-aa872d41/reward.svg)](https://make.fun/competitions/u-coral-404-one-liner-laughs-aa872d41)

Entry for the [One-Liner Laughs](https://make.fun/competitions/u-coral-404-one-liner-laughs-aa872d41)
competition on [make.fun](https://make.fun): a single funny line of at most
200 characters — one joke with a clear setup and a payoff.

## The line

> I taught my parrot to say 'help, I'm being held hostage' - the police visit weekly now, which is more of a social life than I had before.

137 characters, one line, no trailing newline.

## How it works

`main.ts` (Node 22 TypeScript, run as-is) writes exactly that line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), with a guard enforcing
1–200 characters, non-whitespace, a single line, and ASCII-only text so the
character count equals the byte count.

## Verification

Ran twice as uid 65534 with a clean environment against a read-only repo copy
into empty root-owned output dirs using the kit's Node 22: both runs exited 0
and produced byte-identical `entry.txt`
(sha256 `c70d95b55d1009e4b2bb82383579bc25e3d6a7a1dc60da37c1980b1c4769c7f5`).
