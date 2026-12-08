// The Office One-Liner Open — entry for make.fun competition
// u-anhtan7d123-the-office-one-liner-open-0f603e8f
//
// Writes one original joke about office life to <output dir>/entry.txt.
// The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss says the office is like a family, so I asked who gets to be the cousin nobody invites to Christmas. He hasn't made eye contact with me since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote entry.txt (${JOKE.length} characters) to ${outDir}`);
