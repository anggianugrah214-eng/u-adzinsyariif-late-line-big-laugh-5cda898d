// Late Line, Big Laugh — a single short line excusing a late arrival.
// The program writes one funny excuse for being late to work to
// /output/entry.txt, where the sealed gate scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: on subject (late for work), a sharp twist that lands in the
// line itself, fresh rather than a stock excuse, short and punchy, and
// straight-faced enough that a boss might actually hear it.
const LINE = "Traffic was fine — my car decided to work from home today.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
