// One Line to Your Younger Self — entry program.
//
// Writes exactly one line to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "Call your mother back the first time — one day the phone
// will stop ringing, and you'll keep checking it anyway."
// Addressed straight to the younger self, in second person, in one
// breath: a small daily habit (calling back the first time) against
// the day the ringing stops — and the turn lands on the last words,
// the compulsive checking that follows. No motto, no poster line:
// one particular older self, one particular phone, one habit that
// stings a little because it is lived, not sentimental.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Call your mother back the first time — one day the phone will stop ringing, and you'll keep checking it anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
