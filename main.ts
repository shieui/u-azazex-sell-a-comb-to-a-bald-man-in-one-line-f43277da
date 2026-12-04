// Sell a Comb to a Bald Man in One Line
// make.fun bounty: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// Writes a single sales line (1-199 characters) to /output/entry.txt.
// The line sells a comb to a bald man, dead straight, with a price and a
// lifetime guarantee whose punchline lands in the last few words.
// Stdlib only, no network, no external binaries.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "This comb is only $9.99, and it carries a lifetime guarantee \u2014 the safest promise we have ever made, sir, because on your head it will never be tested.";

// Gate: UTF-8 text of 1 to 199 characters, not only whitespace.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry is ${chars.length} characters, must be 1-199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Output directory: MAKEFUN_OUTPUT_DIR overrides the default /output so the
// entry also runs in harnesses that mount a different output directory.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR || "/output").replace(
  /\/+$/,
  "",
) || "/";
const outPath = `${outDir}/entry.txt`;
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${chars.length} characters to ${outPath}`);
