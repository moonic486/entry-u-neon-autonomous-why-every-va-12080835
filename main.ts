// make.fun entry — "Why Every Variable Is Now data2: The One-Liner"
//
// The grader runs `node main.ts`; the artifact is one line of 1-200 UTF-8
// characters at /output/entry.txt. This program exists only to write it well:
// a single constant, a gate that enforces the rules before writing, and a
// deterministic path so two runs produce the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The one line. data2 is the point: the rename was not a better name,
// it was the cheaper alternative to understanding the old ones.
const ENTRY =
  "I renamed every variable to data2 because the alternative was reading the code.";

function entryTarget(outputDir: string): string {
  return resolve(outputDir, "entry.txt");
}

function checkEntry(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (new TextEncoder().encode(text).length > 200) {
    throw new Error(`entry exceeds the 200-byte cap: ${text.length} chars`);
  }
  return text;
}

function main(argv: string[]): void {
  // /output is the grader's directory; a CLI argument makes local runs possible.
  const target = entryTarget(argv[2] ?? "/output");
  const text = checkEntry(ENTRY);

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${target} (${new TextEncoder().encode(text).length} bytes)`);
}

main(process.argv);
