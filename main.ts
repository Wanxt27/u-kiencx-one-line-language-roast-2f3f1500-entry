// One-Line Language Roast — make.fun entry
// u-kiencx-one-line-language-roast-2f3f1500
//
// The bounty asks for a single line (at most 160 characters) roasting one
// programming language. The judge weighs, in order: the language being clear
// from the words alone, funniness on first read, freshness of the angle,
// truth to the language, and tightness of the single line.
//
// Candidate lines drafted for this entry:
//   1. "JavaScript: NaN === NaN is false, so even JavaScript doesn't
//      believe in itself."
//   2. "Go's error handling is just `if err != nil` copy-pasted so often
//      the mascot should be Ctrl+V, not a gopher."
//   3. "C trusts you completely, which is exactly why your segfault has no
//      idea what you did either."
//   4. "JavaScript: {} + [] is 0 but [] + {} is '[object Object]', and
//      somehow both answers passed code review."
//
// Line 1 wins: it names the language up front, the jab is true (IEEE 754:
// NaN is the one value not equal to itself, so `NaN === NaN` is false in
// JavaScript), it is not the recycled `typeof null` / `0.1 + 0.2` joke, and
// the punch — the language not believing in itself — lands in the last
// words. At 82 characters it is a single tight line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "JavaScript: NaN === NaN is false, so even JavaScript doesn't believe in itself.";

// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace,
// on a single line. Guard the invariant here so a bad line can never ship.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`roast line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("roast line must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} (${LINE.length} chars, 1 line)`);
