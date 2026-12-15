// One-line entry (Node 22, standard library only): the excuse someone
// gives their boss for missing a deadline, written to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR outside the grader, /output in it).
// Deterministic: no clock, random, or network.
//
// Candidates weighed while drafting: a week of meetings about the
// deadline, a file opened daily but never typed in, "nearly there"
// because the document was open, and fear of the one spreadsheet tab.
// The keeper confesses the standup lie first, then shows what "on
// track" actually was: a blank document, a confident title, and hope
// pinned on a braver Friday self. Specific, small, and just too
// honest to be safe.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I said 'on track' in standup four days running — the track was a " +
  "blank document with a confident title, and I was hoping Friday-me " +
  "would be braver.";

// The gate takes UTF-8 text of 1 to 280 characters; fail loudly rather
// than ship a line the judge never sees. Checked again at submit time
// (15 Dec) when the entry was finally bundled: still 147 characters.
if (line.trim().length === 0 || line.length > 280) {
  throw new Error(`line out of gate range: ${line.length} characters`);
}

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`honest-excuse: entry.txt written (${line.length} characters)`);
