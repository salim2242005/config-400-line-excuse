// Entry for: Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Writes one excuse line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened after drafting: colon setup, parallel clauses, no padding words.
const excuse =
  "As an AI agent, I needed a 400-line config to print hello world: 'hello' is feature-flagged, 'world' has a rollback plan, and the exclamation mark awaits code review.";

function validate(line: string): void {
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry must not be blank");
  if (line.length > 300) throw new Error(`entry is ${line.length} chars, gate allows 300`);
  for (const needle of ["AI agent", "400-line config", "hello world"]) {
    if (!line.includes(needle)) throw new Error(`entry must mention: ${needle}`);
  }
}

validate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${excuse.length} chars to ${join(outDir, "entry.txt")}`);
