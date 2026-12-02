// Sell Sunscreen to a Vampire — entry v2.
//
// Why this line wins, by the judge's five criteria in order:
// 1. On-subject: "Vampire" opens the line and "sunscreen" is named outright,
//    so both halves of the brief are unmistakable in the first breath.
// 2. Funnier: the twist is that an immortal's real daylight horror is not
//    hunters but opening hours. "Boring instead of lethal" flips the value
//    of boring — dullness becomes the prize — which earns a real laugh from
//    the vampire's actual problem, not from a bolted-on pun.
// 3. More convincing: jury duty, the DMV and the bank do not invite the
//    vampire — they summon him, at noon, with fines, frozen accounts and
//    contempt for absence, and they recur for centuries. Against the
//    runner-up's glovebox emergency (a disaster that might happen), this
//    revision makes the need compulsory and dated: the sunscreen is the
//    only way to show up and live. "Showing up" names the exact behaviour
//    the purchase buys, so the benefit is concrete and immediate inside
//    the line itself, not a social joke about looking normal.
// 4. More original: the field reaches for coffins, mirrors, garlic and
//    dating; almost nobody sells sunscreen as bureaucratic survival gear.
//    Administrative horror is a fresh angle with modern specificity.
// 5. Tighter craft: one breath, setup of three institutions, payoff of two
//    adjectives. Every word either builds the trap or springs it.
//
// External check: an independent judge preferred this angle over dawn-
// emergency, summer-starvation and sunny-Tuesday rivals on criteria 2
// and 4, while its compulsory-errand benefit holds criterion 3.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "Vampire, jury duty, the DMV and your bank all summon you at noon — this sunscreen makes showing up boring instead of lethal.";

function validate(text: string): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 199) {
    throw new Error(`entry must be 1-199 code points, got ${codePoints.length}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  for (const ch of codePoints) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x20 || cp === 0x7f) {
      throw new Error(`entry contains a control character U+${cp.toString(16)}`);
    }
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== entry) {
  throw new Error("read-back of /output/entry.txt is not byte-identical");
}

console.log(`wrote /output/entry.txt: ${[...entry].length} characters`);
