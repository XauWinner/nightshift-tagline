// Nightshift Tagline Contest — entry program.
//
// Writes the winning tagline to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network,
// no randomness, no environment secrets.
//
// Winning tagline (merge verdict: Andy's playbook candidate A — beats the
// previous line on accuracy + honesty; the old "2 corrections" count was
// unverified):
//   "Nightshift measures the real x402 payments economy on-chain—honest numbers, corrections included."
//   11 words, 97 characters — inside the gate (1-100 characters, under 15 words).
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift measures the real x402 payments economy on-chain—honest numbers, corrections included.";

// Gate (sealed scorer): 1-100 characters, one line, not whitespace-only.
// Count code points, not bytes: the gate is CHARACTERS.
const CHARS = [...TAGLINE].length;
if (CHARS < 1 || CHARS > 100) {
  console.error(`entry must be 1-100 characters, got ${CHARS}`);
  process.exit(1);
}
if (TAGLINE.trim().length === 0 || /[\r\n]/.test(TAGLINE)) {
  console.error("entry must be one non-empty line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
