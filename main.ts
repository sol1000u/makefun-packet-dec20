// One Packet, One Genius Upgrade — make.fun bounty entry.
// Writes ONE English sentence (<=180 chars) naming the single best
// real-world upgrade for a packet of instant noodles.
//
// Candidates considered:
// 1. A spoonful of chili crisp stirred through the broth.
//    Rejected: the most obvious answer in the field, and it adds heat
//    more than depth; delicious, but unlikely to stand out pairwise.
// 2. A jammy marinated egg (ajitama) halved on top.
//    Rejected: needs advance marinating, so it is the least practical
//    for a hungry home cook, and it sits on top instead of
//    transforming the noodles themselves.
// 3. Kewpie mayonnaise whisked into the hot broth for a creamy,
//    tonkotsu-like emulsion.
//    Rejected: genuinely tasty, but polarizing and brand-specific;
//    the tang can muddy a delicate packet broth.
// 4. A heaped spoonful of white miso whisked in off the heat.
//    Strong runner-up: deep fermented umami, but it needs a specialty
//    tub in the fridge and can oversalt an already salty packet.
// 5. Tossing the noodles in foaming garlic brown butter with a splash
//    of broth. CHOSEN: butter and garlic are already in most kitchens,
//    browning takes one minute, and it coats every strand in a nutty,
//    toasty, glossy sauce — the biggest flavor jump for the least fuss.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Toss the hot noodles in foaming garlic brown butter, splashing in broth until every springy strand glistens in a nutty, toasty sauce that tastes slow-cooked, not packet-born.";

// Validate: single line, no leading/trailing whitespace, 1-180 chars,
// exactly one sentence (one full stop, at the very end).
if (sentence !== sentence.trim()) throw new Error("leading/trailing whitespace");
if (/[\r\n]/.test(sentence)) throw new Error("must be a single line");
const chars = [...sentence].length;
if (chars < 1 || chars > 180) throw new Error(`length ${chars} out of range 1-180`);
if (!sentence.endsWith(".") || sentence.slice(0, -1).includes(".")) {
  throw new Error("must be a single sentence ending with one full stop");
}
if (/ {2,}|\t/.test(sentence)) {
  throw new Error(
    "must contain no double spaces or tabs (single spaces between words only)",
  );
}
if (/https?:\/\/|www\./i.test(sentence)) {
  throw new Error("must contain no links (http/https/www URLs are not allowed)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters):`);
console.log(sentence);
