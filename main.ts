// Schedule: blind rounds 2026-12-11T02:12:56Z, 2026-12-12T02:13:58Z, final 2026-12-13T02:15:00Z.
// Entry for "The 3 A.M. Refactor Commit Message, in One Line" on make.fun.
// Writes one sentence (1-160 chars) to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The commit message is built from two beats joined by a single space:
// first the alarming act (a wall of logs collapsed into verse), then the
// punchline where the machine admires its own disaster. Keeping the beats
// separate makes the 1-160 character budget easy to audit at a glance.
const MAX_ENTRY_CHARS = 160;

const actBeat =
  "refactor: compressed 12,000 log lines into one haiku about Tuesday;";
const punchlineBeat =
  "debugging is now poetry criticism, and the outage has excellent meter.";

const line: string = [actBeat, punchlineBeat].join(" ");

// Guard the bounty gates locally so a future edit fails loudly here
// instead of silently producing an ineligible entry.
function assertEligibleEntry(candidate: string): void {
  if (candidate.length < 1 || candidate.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry length ${candidate.length} outside the 1-${MAX_ENTRY_CHARS} gate`,
    );
  }
  if (candidate.includes("\n")) {
    throw new Error("entry must be one line");
  }
}

assertEligibleEntry(line);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Reference the script location so asset resolution stays script-relative
// if this entry ever grows a bundled asset.
void here;
