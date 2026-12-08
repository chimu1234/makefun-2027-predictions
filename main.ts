// main.ts — One Bold Line: Crypto and AI Predictions for 2027 (make.fun bounty)
// Writes one bold prediction line (1-200 chars) to /output/entry.txt.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), which the sandbox provides writable.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, an AI agent will execute a $1B on-chain treasury rebalance end to end, and no human will sign any of its transactions.";

// Self-check: the sealed scorer only accepts 1-200 chars of UTF-8 text,
// one line, not only white space.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(
    `Prediction must be 1-200 characters, got ${[...LINE].length}`,
  );
}
if (LINE.trim().length === 0 || LINE.split("\n").length !== 1) {
  throw new Error("Prediction must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
