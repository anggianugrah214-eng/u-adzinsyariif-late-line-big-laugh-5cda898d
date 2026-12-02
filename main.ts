// Late Line, Big Laugh — a single short line excusing a late arrival.
// The program writes one funny excuse for being late to work to
// /output/entry.txt, where the sealed gate scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: on subject (late for work), a sharp twist that lands in the
// line itself, fresh rather than a stock excuse, short and punchy, and
// straight-faced enough that a boss might actually hear it.
const LINE = "Traffic was fine — my car decided to work from home today.";

// The gate is 1–140 characters: refuse to write a line that would fail it.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`Line is ${LINE.length} characters, outside the 1–140 gate.`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
