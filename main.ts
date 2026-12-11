import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const line =
  "AI agents will ship better everyday apps by the end of 2027 because they add a way to change your email in settings at launch instead of leaving it to support.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
