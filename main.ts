import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Single committed call on where Bitcoin goes next, after the drop below $46,000.
const call =
  "BTC bottoms near $42,000 this weekend, then bounces to $48,000: forced sellers are exhausted, but the quantum fear needs a weekend to fade.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, call, "utf8");

// Read back and confirm the file holds exactly the intended line.
const stored = readFileSync(targetFile, "utf8");
if (stored !== call) {
  console.error("entry.txt does not match the intended call");
  process.exit(1);
}
console.log(`wrote entry.txt (${call.length} chars)`);
