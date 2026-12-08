// The Office One-Liner Open — entry for make.fun competition
// u-anhtan7d123-the-office-one-liner-open-0f603e8f
//
// Writes one original joke about office life to <output dir>/entry.txt.
// The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss called a meeting to discuss why we have too many meetings, then rescheduled it twice because it clashed with other meetings.";

// The gate only accepts UTF-8 text of 1-280 characters, a single line,
// with no URLs — fail loudly instead of writing an invalid entry.
function validateJoke(joke: string): void {
  if (joke.length < 1 || joke.length > 280) {
    throw new Error(`Joke must be 1-280 characters, got ${joke.length}`);
  }
  if (/[\r\n]/.test(joke)) {
    throw new Error("Joke must be a single line");
  }
  if (/https?:\/\/|www\./i.test(joke)) {
    throw new Error("Joke must not contain a URL");
  }
}

try {
  validateJoke(JOKE);
} catch (err) {
  console.error(`Invalid joke: ${(err as Error).message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote entry.txt (${JOKE.length} characters) to ${outDir}`);
