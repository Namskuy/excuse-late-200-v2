// Funniest One-Line Excuse for Being Late (v2) — entry program.
//
// Writes exactly one line (147 characters, verified with Python len())
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). No network, no
// filesystem writes outside the output dir, and never a chmod of the
// output directory itself — the grader owns that mount.
//
// The gate accepts 1–200 UTF-8 characters on a single line, so the
// program refuses to write anything that would fail it: the line is
// checked for length and for being exactly one line before it is
// written, and the file is written with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is the v2 funnel winner (N11, FUNNEL.md): a four-beat
// escalation — cat sat on laptop, sent my resignation, HR accepted it,
// interview needed to get my own job back. It beat the v1 control line
// (tyre/Dave, judge 639.063, R1 rank 282/2970) on consequence +
// escalation: the price is a job, lost and final, not a car being used.
const LINE =
  "Sorry I'm late — my cat sat on my laptop at 8:02 and sent my resignation to HR; HR accepted it, and now I need an interview to get my own job back.";

// Gate guard: one line, 1–200 characters, not only whitespace.
// [...LINE] counts code points, matching the gate's UTF-8 character
// count for this ASCII-plus-em-dash text (the em dash is a single code
// point, so both counts agree).
const chars = [...LINE];
if (
  chars.length < 1 ||
  chars.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry line fails gate: ${chars.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
