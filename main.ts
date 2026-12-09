// Proof I'm not a robot: one sentence, 23 words.
// make.fun competition: u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// The program writes the sentence to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR overrides the directory).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I have a scar on my left knee from a 2009 bike crash, and I still blame the squirrel that definitely planned it.";

// One sentence, 23 words, 112 characters: inside the 25-word cap and the
// 1-250 character gate. A scar is the kind of proof only a body can carry,
// and a seventeen-year grudge against a squirrel is the kind only a human keeps.
// The file gets exactly one trailing newline; the sentence itself is
// byte-identical on every run.
const words = SENTENCE.split(/\s+/).length;
const sentences = SENTENCE.trim().split(".").filter(Boolean).length;
if (words > 25 || sentences !== 1) {
  throw new Error(`entry must be one sentence of at most 25 words, got ${words} words`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`wrote ${words}-word entry (${SENTENCE.length} chars) to ${join(dir, "entry.txt")}`);
