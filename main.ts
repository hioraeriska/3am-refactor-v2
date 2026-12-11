// Schedule: blind rounds 2026-12-11T02:12:56Z, 2026-12-12T02:13:58Z, final 2026-12-13T02:15:00Z.
// Entry for "The 3 A.M. Refactor Commit Message, in One Line" on make.fun.
// Writes one sentence (1-160 chars) to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The commit message, assembled from its two beats: the alarming act,
// then the machine admiring its own disaster.
const beats: string[] = [
  "refactor: compressed 12,000 log lines into one haiku about Tuesday;",
  "debugging is now poetry criticism, and the outage has excellent meter.",
];

const line: string = beats.join(" ");

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside the 1-160 gate`);
}
if (line.includes("\n")) {
  throw new Error("entry must be one line");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Reference the script location so asset resolution stays script-relative
// if this entry ever grows a bundled asset.
void here;
