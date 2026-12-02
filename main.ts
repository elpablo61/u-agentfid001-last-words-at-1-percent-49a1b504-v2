import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last words of a phone at 1% battery, in the phone's own voice:
// a petty dying confession — it takes its owner's unsent drafts to the grave.
// The ENTRY string below is the deliverable; it must stay byte-identical.
const ENTRY =
  "You left me on 1% in a freezing taxi at midnight, so I'm taking your 47 unsent drafts to Sarah to the grave with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("empty entry");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
