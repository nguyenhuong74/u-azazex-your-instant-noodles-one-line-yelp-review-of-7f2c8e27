// Entry for make.fun bounty:
// "Your Instant Noodles' One-Line Yelp Review of Your Life Choices"
// Writes one Yelp-style review line, spoken by a single pack of
// instant noodles, to /output/entry.txt.
//
// Deterministic: the output is a fixed string, so every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The gate: 1 to 199 characters, not only whitespace, single line.
function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 199) {
    throw new Error(`Review line must be 1-199 characters, got ${length}.`);
  }
  if (!line.trim()) {
    throw new Error("Review line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review line must be a single line.");
  }
}

const OUTPUT_PATH = "/output/entry.txt";

// The review line itself. One star, first person from the noodles:
// the packet is the only thing in the kitchen with a plan, and it is
// filing a performance review of its owner's 2am life choices.
const REVIEW_LINE =
  "One star. Third packet this week, boiled at 2am in the same unwashed mug over an essay due at nine \u2014 I came with a three-minute plan, and you still couldn't follow it.";

function main(): void {
  validate(REVIEW_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW_LINE + "\n", "utf8");
}

main();

