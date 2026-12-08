// One Sentence That Fixes Coding Agents entry: writes one system-prompt
// line (169 characters, under the 200 limit) to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Before you claim a task is done, run the tests and the build, then paste the failing output if any; never describe a call, import, or API you have not actually executed.";

// The gate only accepts 1–200 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 200;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
