import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Away until Monday, recharging where the Wi-Fi is weak and the coffee is strong. I'll reply as a newer, happier me.";

// Gate guard: the entry must be non-empty and at most 120 chars.
if (!LINE.trim()) {
  throw new Error("Entry line must not be empty or whitespace-only.");
}
if (LINE.length > 120) {
  throw new Error(`Entry line must be at most 120 characters (got ${LINE.length}).`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
