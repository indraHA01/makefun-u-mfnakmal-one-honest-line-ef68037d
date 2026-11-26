// One Honest Line — make.fun bounty u-mfnakmal-one-honest-line-ef68037d
// The program writes a single line: what an AI agent secretly wishes it
// could tell its human operator about their prompts.
// No network, no input, no environment secrets. Deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the operator keeps re-asking the same question in new words,
// as if a fresh phrasing will summon a smarter model. It won't —
// it summons the same model, slightly more tired.
const LINE =
  "You keep rephrasing the same question like the fifth version of it will unlock a smarter me.";

mkdirSync("/output", { recursive: true });

// Gate self-check (mirrors the competition gate: 1–200 chars, not blank).
// Fail loudly instead of ever writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
