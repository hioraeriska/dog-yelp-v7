import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict =
  "★★★★☆ I sleep on the bathroom tile where Mara cried for two hours in April; she mopped it yesterday, so now I guard the mop. Staying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), verdict + "\n", "utf8");
