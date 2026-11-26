import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "NOTICE: If the rack beeps twice, it is the ghost. Three beeps means it wants coffee. Do not ask how it drinks it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
// Two beeps: the ghost. Three beeps: it wants coffee.
