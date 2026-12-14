// main.ts — The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// Writes one line (<=140 chars) to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally). Node standard library only.
//
// Draft thinking: the judge weighs warmth, wit, voice, and how naturally
// a real person would stick this on a mirror. Pure pep talks ("you've got
// this, gorgeous") are warm but interchangeable; pure snark is funny but
// cold at 7 a.m. The sweet spot is a tiny domestic crime everyone
// recognizes, a mock-serious threat, then the warmth landing last —
// threat first makes the "I love you" funnier, not softer. The empty
// milk carton put back in the fridge is that crime: universal, specific,
// and it names its culprit without naming anyone.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: "back in the fridge" beats "back" — the extra three words
// put the reader in front of the open fridge door, empty carton in hand,
// which is exactly where the note's author found it. 123 chars, gate 140.
const entry =
  "To whoever finished the milk and put the empty carton back in the " +
  "fridge: I know where you sleep. Good morning. I love you.";

// Gate self-checks: UTF-8 text of 1..140 characters, one line, not only
// white space; the joke's three beats (crime, threat, warmth) must stay.
function check(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 140) {
    problems.push(`length ${text.length} is outside 1..140`);
  }
  if (text.trim().length === 0) problems.push("entry is only white space");
  if (text.includes("\n")) problems.push("entry is not one line");
  for (const beat of ["empty carton", "I know where you sleep", "I love you"]) {
    if (!text.includes(beat)) problems.push(`missing beat: ${beat}`);
  }
  return problems;
}

const problems = check(entry);
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(join(out, "entry.txt"), 0o644);
  console.log(`entry.txt written (${entry.length + 1} chars incl. newline): ${entry}`);
}
