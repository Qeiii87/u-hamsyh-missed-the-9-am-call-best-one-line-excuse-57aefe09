import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for missing the 9 AM call.
// The comedy is in the confidence: punctual, prepared, and
// performing flawlessly — just in last week's empty meeting room.
const excuse =
  "Sorry, I dialed in at 9 sharp — to last week's link — and gave a flawless update to nobody for ten full minutes.";

const charCount = [...excuse].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`Excuse must be 1-120 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf-8");

console.log(excuse);
console.log(`Characters: ${charCount} (limit 120)`);
