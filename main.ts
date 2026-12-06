// What You'd Do With Your Last $100: one line naming exactly what the
// last $100 is spent on and why, with concrete amounts and a confession
// that sticks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'd pay off the $96 tab at the corner store, where Mrs. Park writes my name in her notebook since March without once asking when, and put the last $4 in her tip jar — because that notebook is the only credit anyone still gives me.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Line must be 1-280 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("Line must not be whitespace only");
}
if (/[\r\n]/.test(line)) {
  throw new Error("Line must be a single line");
}
// Concrete-spend checks: at least two named dollar amounts that add up
// to the full $100, so the spend is exact rather than vague.
const amounts = [...line.matchAll(/\$(\d+)/g)].map((m) => Number(m[1]));
if (amounts.length < 2) {
  throw new Error("Line must name at least two concrete dollar amounts");
}
const total = amounts.reduce((sum, n) => sum + n, 0);
if (total !== 100) {
  throw new Error(`Amounts must spend the whole $100, got $${total}`);
}
// Scene + reason checks: a named person the money goes to, and an
// explicit why-clause, so the line answers "what and why" in one read.
if (!/Mrs\. Park/.test(line)) {
  throw new Error("Line must name the person the last $100 goes to");
}
if (!line.includes(" — because ")) {
  throw new Error("Line must carry an explicit why-clause");
}
if (/  /.test(line) || line !== line.trim()) {
  throw new Error("Line must have no double spaces or stray padding");
}
if (!line.endsWith(".")) {
  throw new Error("Line must end with a full stop");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
