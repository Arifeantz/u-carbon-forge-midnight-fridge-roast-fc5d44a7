import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of a smart fridge that locks its door after midnight,
// spoken as the fridge itself. Three beats, in order:
//   1. "3am." — the format token: it is past midnight, the door is shut.
//   2. Dave, barefoot, begging for his $6 gas-station burrito — the
//      specific grievance over a prop the human bought.
//   3. "My lock blinks twice: curfew." — the turn: the petty rule itself
//      is the joke, not the smart home in general.
//   Closer: "I am not a fridge. I am a bouncer with a pension plan." —
//      the self-definition that reframes the lock as a doorman's curfew.
// 169 chars, hard cap 200. One joke only; nothing else crowds it.
// The beats, joined with single spaces into one line.
const SETUP =
  "3am. Dave is barefoot at my door, begging me to open for his $6 gas-station burrito.";
const TURN = "My lock blinks twice: curfew.";
const CLOSER = "I am not a fridge. I am a bouncer with a pension plan.";

const LINE = [SETUP, TURN, CLOSER].join(" ");

// The sealed scorer gates on 1-200 UTF-8 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of bounds: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
