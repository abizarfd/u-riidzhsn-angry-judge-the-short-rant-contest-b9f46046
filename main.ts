// Angry Judge: The Short Rant Contest
// Entry: a short, funny rant about a small everyday annoyance.
// The program writes the rant to /output/entry.txt (1-400 chars)
// and prints it to stdout exactly as submitted.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The office air con has two settings: arctic and off. I sit here in July wearing a coat indoors, typing with numb fingers, while Mara from accounts strolls past in a sundress and turns it down another degree. I own six jumpers now. Six. All because of one small grey box on the wall: the thermostat.";

// Gate: the sealed scorer only accepts UTF-8 text of 1-400 characters,
// not only white space. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 400 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars; must be 1-400, non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
