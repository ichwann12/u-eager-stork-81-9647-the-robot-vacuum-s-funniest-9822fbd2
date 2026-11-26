// The Robot Vacuum's Funniest Excuse
// Reads the single-line excuse from line.txt, validates it against the
// competition gate (1-120 characters, not only whitespace), and writes it
// to entry.txt in the output directory.
//
// Output directory resolution (in order):
//   1. MAKEFUN_OUTPUT_DIR (the grader's writable output directory)
//   2. MAKEFUN_BOT_DIR    (fallback used by older harnesses)
//   3. ./output           (local fallback so the program still runs standalone)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  const fromBot = process.env.MAKEFUN_BOT_DIR;
  if (fromBot && fromBot.trim().length > 0) {
    return fromBot;
  }
  return join(process.cwd(), "output");
}

function main(): void {
  const line = readFileSync(join(process.cwd(), "line.txt"), "utf8");

  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line.txt must contain exactly one line (no newline characters)");
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `line.txt must hold a single line of 1-${MAX_CHARS} characters; ` +
        `the line found is ${line.length} characters long`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("line.txt must not contain only whitespace");
  }
  // Control characters (other than the newline check above) would corrupt
  // the judge's reading of the line, so reject them explicitly.
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("line.txt must not contain control characters");
  }

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
