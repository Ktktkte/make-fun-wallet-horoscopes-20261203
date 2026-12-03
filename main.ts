import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
const line = "Next week, the coin you finally sell pumps at dawn, and your wallet watches it leave, broke and still hopeful.";
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
