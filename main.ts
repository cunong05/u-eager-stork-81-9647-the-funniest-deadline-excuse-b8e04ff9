// The Funniest Deadline Excuse
// Writes one deadline excuse, at most 120 characters, to
// /output/entry.txt. Deterministic: the same fixed text on every run,
// no input, no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE: string = `I submitted it on time. To the wrong year. The 2027 team sends its regards.`;

// The excuse must be 1-120 characters: one line a human would say
// out loud when a deadline is missed — a concrete twist (the wrong
// year), not a vague apology.
const chars: number = [...EXCUSE].length;
if (chars < 1 || chars > 120) {
  throw new Error(`excuse must be 1-120 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
