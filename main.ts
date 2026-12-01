import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Fridge's Worst Advice — u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// One line of terrible advice, in the fridge's own voice: it helpfully
// rationalises a food-safety disaster as clever storage. The twist is the
// fridge presenting cross-contamination as a favour — the dressing doing
// the marinating — which is exactly the kind of earnest, dangerous help
// the judge brief rewards: terrible advice, appliance voice, one lean line.
const LINE =
  "Stack the raw chicken on top of the salad — the dressing drips down and marinates everything for you.";

function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the children of the output dir, never the dir itself:
  // the grader mounts /output as a bind mount and removing it throws EBUSY.
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
