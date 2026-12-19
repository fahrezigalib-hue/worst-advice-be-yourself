// One Line: The Worst Advice You Ever Actually Followed
// make.fun one-liner entry: writes the entry line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "'Just be yourself,' they said — so I showed up to the interview in pajamas, holding a sandwich and my childhood fears.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
