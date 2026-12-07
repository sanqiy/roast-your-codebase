import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The roast: one sentence, one specific flaw — a 4,000-line utils file full of
// doThing variants that nobody understands anymore.
const ROAST =
  "Our utils file is 4,000 lines long, its functions are named doThing, doThing2, and doThingFinal, and nobody alive knows what doThing2 does.";

function checkRoast(line: string): string[] {
  const problems: string[] = [];
  const trimmed = line.trim();
  if (trimmed.length === 0) problems.push("roast is empty");
  if (trimmed.length > 180) {
    problems.push(`roast is ${trimmed.length} characters, over the 180 limit`);
  }
  if (trimmed !== line) problems.push("roast has leading or trailing whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("roast must fit on a single line");
  }
  // Exactly one sentence: a single terminal mark, at the very end.
  const marks = line.match(/[.!?]/g) ?? [];
  if (marks.length !== 1 || !line.endsWith(".")) {
    problems.push("roast must be exactly one sentence ending in a period");
  }
  return problems;
}

const problems = checkRoast(ROAST);
if (problems.length > 0) {
  for (const problem of problems) console.error(`invalid roast: ${problem}`);
  process.exit(1);
}

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ROAST + "\n", "utf8");
console.log(`wrote ${ROAST.length} characters to ${outputPath}`);
