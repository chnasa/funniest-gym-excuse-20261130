// R3 fix (2026-12-01): panel round 1 said the bag line's twist was too weak
// (Groq PERBAIKI, Gemini PERBAIKI; Cohere LAYAK) — replaced with one specific
// incident (favourite treadmill taken) + payoff on the last words, 90 chars.
// R3 (2026-12-01): new one-line entry — shorter and sharper than the R2
// rendang line (120 chars); payoff lands on the last word.
// The Funniest Gym Excuse — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the one-line entry text below, exactly as drafted,
// and nothing else — no extra output, no trailing newline added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I got to the gym, my favourite treadmill was taken, so I took it personally and went home.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
