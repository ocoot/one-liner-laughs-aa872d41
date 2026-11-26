// One-Liner Laughs (u-coral-404-one-liner-laughs-aa872d41)
//
// Writes a single original one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). The entry is exactly one line, 1..200 characters,
// non-whitespace, with no trailing newline, so char count == byte count.
//
// The joke: a setup (teaching a parrot a hostage cry) turns on a surprise
// (weekly police visits) and lands on a self-deprecating tag — the visits
// are more social life than the speaker had before. Punch word last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I taught my parrot to say 'help, I'm being held hostage' - the police visit weekly now, which is more of a social life than I had before.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Guard: single line, 1..200 chars, not only whitespace, ASCII only so
// character count equals byte count.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1..200 chars, got ${LINE.length}`);
}
if (!/\S/.test(LINE)) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (/[^\x00-\x7F]/.test(LINE)) {
  throw new Error("entry must be ASCII so char count equals byte count");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt: ${LINE.length} chars, single line, no trailing newline`);
