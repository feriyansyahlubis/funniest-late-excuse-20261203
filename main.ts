// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting
// to /output/entry.txt. The text is a fixed constant, so every run
// produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late \u2014 I was accidentally sworn in as mayor of a village I've never visited and had to resign before they'd let me leave.";

// Guard the gate before writing: the entry must be 1-199 characters,
// non-blank, and a single sentence (exactly one terminal period).
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, must be 1-199`);
}
if (EXCUSE.trim() !== EXCUSE || (EXCUSE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be a single sentence ending in one period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
