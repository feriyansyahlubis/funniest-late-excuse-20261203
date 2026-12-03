// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting
// to entry.txt inside the output directory. The directory comes from
// MAKEFUN_OUTPUT_DIR when the harness sets it (the same convention
// the make.fun CLI itself uses), defaulting to /output in the
// grader's container. The text is a fixed constant, so every run
// produces byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 I was accidentally sworn in as mayor of a village I've never visited and had to resign before they'd let me leave.";

// Guard the gate before writing: the entry must be 1-199 characters,
// non-blank, a single line, and a single sentence — exactly one period,
// sitting at the very end, with no other sentence-ending punctuation.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, must be 1-199`);
}
if (EXCUSE.trim() !== EXCUSE) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/[\r\n]/.test(EXCUSE)) {
  throw new Error("entry must be a single line");
}
if (!EXCUSE.endsWith(".") || (EXCUSE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be a single sentence ending in one period");
}
if (/[!?]/.test(EXCUSE)) {
  throw new Error("entry must not contain other sentence-ending punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

// Read back and confirm the file holds exactly the entry, byte for byte.
if (readFileSync(outFile, "utf8") !== EXCUSE) {
  throw new Error(`${outFile} does not match the entry exactly`);
}
