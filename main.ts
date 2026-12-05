// Nightshift Tagline Contest — entry program.
//
// Writes the winning tagline to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network,
// no randomness, no environment secrets.
//
// Winning tagline (chosen by blind duels over 44 candidates):
//   "Nightshift audits x402 agent-payments economy on-chain and publishes 2 corrections before breakfast."
//   12 words, 100 characters — inside the gate (1-100 characters, under 15 words).
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift audits x402 agent-payments economy on-chain and publishes 2 corrections before breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
