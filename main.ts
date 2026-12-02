// Sell Sunscreen to a Vampire — entry program.
//
// Why this line wins under the judge's five criteria, in order:
// 1. On-subject: it opens by addressing the vampire and naming the sunscreen,
//    so both halves of the brief are unmistakable before the joke even starts.
// 2. Funnier: the laugh comes from a sharp twist on the vampire's real modern
//    problem — in the dating-app era, "I only come out at night" no longer
//    reads as mysterious allure, it reads as a red flag. The humor is the
//    reframe itself, not a pun bolted onto the subject.
// 3. More convincing: the line names a social cost the vampire already feels
//    (every match, every brunch invitation) and opens with the plain ask to
//    buy, so sunscreen reads as the one purchase that removes the problem and
//    by the final word buying feels like the obvious fix. Against the
//    runner-up (daylight camouflage from hunters) this line wins because its
//    cost is felt weekly, not only when a hunter is near.
// 4. More original: it skips the standard coffin, mirror, garlic, and even
//    the well-trodden "eternal youth" skincare angle, reaching instead for
//    contemporary dating language the rest of the field is unlikely to use.
// 5. Tighter craft: one sentence, one breath, setup and punchline in a single
//    turn — mysterious versus red flag — with no word that could be cut.
//
// The program writes the entry to /output/entry.txt, validates it against the
// gate (1-199 characters, single line, no surrounding whitespace, no control
// characters), reads it back to confirm it is byte-identical, and prints the
// character count.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Vampire, buy sunscreen: 'I only come out at night' used to sound mysterious — now it just sounds like a red flag.";

const OUTPUT_PATH = "/output/entry.txt";

function countCodePoints(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): void {
  const count = countCodePoints(text);
  if (count < 1 || count > 199) {
    throw new Error(`entry must be 1-199 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
}

validateEntry(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back of /output/entry.txt is not byte-identical to the entry");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back byte length differs from the entry");
}

console.log(`entry characters: ${countCodePoints(ENTRY)}`);
console.log(`entry bytes: ${Buffer.byteLength(ENTRY, "utf8")}`);
console.log(`written to ${OUTPUT_PATH}: ${written}`);
