// The Printer's Defence — writes one first-person excuse to
// /output/entry.txt.
//
// Angle: most printer excuses blame paper, toner, or a mysterious jam.
// This printer is fine with urgency itself; it folded under the
// punctuation. The specific count makes the panic feel personal, and
// "folded" quietly doubles as what the page did.

import { mkdirSync, writeFileSync } from "node:fs";

const apology = "Sorry I folded —";
const tolerance = "I can print 'urgent' all day,";
const breakingPoint = "but fourteen exclamation marks felt personal.";

const excuse = `${apology} ${tolerance} ${breakingPoint}`;

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`${excuse.length} chars\n${excuse}`);
