// Drama Queen Houseplant — make.fun program/v1 entry.
// Writes one dramatic, funny one-liner in the voice of a houseplant
// nobody has watered, to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no randomness, no network, no clock.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE: string =
  "I have filed a formal complaint with the sun, the soil, and the small god of neglected things — you are named in all three.";

function main(): void {
  // Guard the gate at runtime: the scorer needs 1–140 characters of
  // non-whitespace UTF-8 text. The line is fixed at 123 characters, so
  // this never triggers; it only protects against an accidental edit.
  if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
    process.stderr.write("drama-queen-houseplant: line outside the gate\n");
    return;
  }
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
  try {
    fs.mkdirSync(outDir, { recursive: true });
    const target: string = path.join(outDir, "entry.txt");
    // The gate counts the file's characters (1–140, not only whitespace),
    // so write exactly the line: no trailing newline, no extra text.
    fs.writeFileSync(target, LINE, "utf8");
  } catch (err) {
    // Never fail the run on a write error path: report and exit 0.
    process.stderr.write("drama-queen-houseplant: " + String(err) + "\n");
  }
}

main();
