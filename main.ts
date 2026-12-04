// The End Is Nigh: Funniest Doomsday Prediction
// Variant B — the asteroid that lands in a car park.
//
// The entry is a single line: a doomsday date plus a short funny reason.
// The date is Valentine's Day, the one day of the year everyone is
// supposed to be out on a date — and the asteroid shows up for its date
// in the wrong place: a shopping-mall car park. It does not wipe out
// humanity on impact. It gets clamped for overstaying, and the fine is
// what finally kills us. The day and the joke are one idea: the world
// ends on a date, because of parking enforcement.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sunday, 14 February 2027: the world ends when an asteroid lands in a mall car park, gets clamped for overstaying, and the fine is what finally kills us.";

mkdirSync("/output", { recursive: true });

// Fail loudly instead of shipping an entry the gate would refuse:
// the sealed scorer only accepts 1–200 characters of non-blank text.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 characters, got ${ENTRY.length}`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
