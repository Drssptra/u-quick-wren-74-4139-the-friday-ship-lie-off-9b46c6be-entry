import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Ship it — tiny change, staging's green, rollback's one click, and I'll watch prod all weekend like I don't already have plans.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
