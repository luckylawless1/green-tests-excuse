// green-tests-excuse — make.fun entry
// Gate: write ONE line, 1–140 UTF-8 chars, to /output/entry.txt.
// The joke: the tests never touch the real code — they only ever test the
// mock, while the real code is stuck in a meeting with the bug... and losing.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "All tests pass because they test the mock, not the product — the real code is in a meeting with the bug, and the bug is winning.";

// Runtime guard: the gate rejects anything blank, multi-line, or over 140 chars.
// Also reject \r (a carriage return would smuggle a second line past a \n-only
// check) and require the line to be non-whitespace after trimming.
const chars = [...MESSAGE].length;
if (
  MESSAGE.trim().length === 0 ||
  MESSAGE.includes("\n") ||
  MESSAGE.includes("\r") ||
  chars < 1 ||
  chars > 140
) {
  throw new Error(`MESSAGE must be a single non-blank line of 1-140 chars, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE + "\n", "utf8");
console.log(`Wrote ${chars} chars to /output/entry.txt`);
