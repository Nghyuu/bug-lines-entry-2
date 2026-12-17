import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "BUG: Maps keeps routing me home via the bakery after I pinned the bakery as Home during a weak moment";

mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The grader may own the output directory; writing into it still matters.
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${line}\n`, "utf8");
chmodSync(entryPath, 0o644);
