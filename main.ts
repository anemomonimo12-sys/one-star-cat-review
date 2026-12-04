import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat, of its owner's work-from-home setup.
// Grievance: the human bought himself a $400 ergonomic chair and gave the
// cat the cardboard box it came in. Payback: the keyboard, on purpose.
const ENTRY =
  "One star. He bought a $400 chair for Zoom calls and gave me the box. I now sit on his keyboard, on purpose.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is whitespace-only");
  if (text.length < 1 || text.length > 130) {
    throw new Error(`entry must be 1-130 characters, got ${text.length}`);
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must end with sentence punctuation");
  }
}

validateEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
