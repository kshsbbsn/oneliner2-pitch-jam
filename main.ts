// oneliner2-pitch-jam — entry for make.fun "The Hundred-Play Pitch Jam".
// A small program that writes one four-line game pitch: the name, a one-sentence
// hook, the core loop of the first 30 seconds, and why every run is different.
// The gate: /output/entry.txt must be UTF-8 text, 1-800 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch itself, assembled from named parts so each of the four required
// lines is visible: the name, the hook (why it is fun), the core loop
// (the first 30 seconds), and the replay reason (what changes every run).
const NAME = "The Building That Grew";
const HOOK =
  "You run the only lift in a tower that grows a new floor every night, and every tenant is late for something.";
const CORE_LOOP =
  "In the first 30 seconds the bell rings three times, you read who needs a ride and where, then you pick one floor and watch the other two tenants' patience drain as you climb.";
const WHY_REPLAY =
  "Every run re-deals the tower: floor order, tenants, and emergencies are shuffled, so each shift is a fresh puzzle of whose panic you answer first.";

// Build the four-line entry from its parts, one line per beat.
function buildEntry(): string {
  return [NAME, HOOK, CORE_LOOP, WHY_REPLAY].join("\n");
}

const ENTRY = buildEntry();

// Where the entry goes. The grader runs with /output; locally we allow
// an override so the file can be inspected without root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the entry against the gate before writing anything.
function validate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  const lines = entry.split("\n");
  if (lines.length !== 4) {
    throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  for (const line of lines) {
    if (line.trim().length === 0) {
      throw new Error("entry lines must not be blank");
    }
  }
  if (entry.length < 1 || entry.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${entry.length}`);
  }
  const words = entry.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`entry must be at most 120 words, got ${words}`);
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // Control characters other than the newlines separating the four lines.
  if (/[\u0000-\u0009\u000b-\u001f\u007f]/.test(entry)) {
    throw new Error("entry must not contain control characters");
  }
}

validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
console.log(
  `wrote ${outFile} (${ENTRY.length} chars, ${wordCount} words, 4 lines)`,
);
console.log(ENTRY);
