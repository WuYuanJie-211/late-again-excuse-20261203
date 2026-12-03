import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My bus clipped a food truck on 5th Avenue, and Mr. Chen the driver kept all 12 of us hostage for insurance photos until 9:40.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt".replace(/\/entry\.txt$/, "");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");

// Self-check: re-read what was written and assert the bounty shape.
const written = readFileSync(outFile, "utf8").replace(/\n$/, "");
if (written !== line) throw new Error("entry.txt does not match the entry line");
if (written.length >= 160) throw new Error(`entry too long: ${written.length} chars`);
if (written.includes("\n")) throw new Error("entry must be a single line");
console.log(`OK: ${written.length} chars, single line`);
