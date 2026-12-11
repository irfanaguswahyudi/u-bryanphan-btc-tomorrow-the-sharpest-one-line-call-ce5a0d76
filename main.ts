// BTC Tomorrow: The Sharpest One-Line Call
// Writes one sentence — an exact BTC/USD price call for tomorrow
// (Sunday 13 Dec 2026) plus its single catalyst — to entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness: fully
// deterministic, so two runs produce byte-identical output.
// Contract (program/v1, whole-run mode): the ONLY delivery channel is
// file I/O. Output dir is process.env.MAKEFUN_OUTPUT_DIR ?? "/output".
// stdout is never read or graded; nothing is resolved from process.cwd().

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "BTC/USD will close at $52,000 on Sunday 13 Dec 2026, driven by $632M in spot BTC ETF inflows on 7-8 Dec.";

// Gate self-checks (fail loudly, write nothing, if any fails).
function fail(message: string): never {
  throw new Error(`gate check failed: ${message}`);
}

if (SENTENCE.length < 1 || SENTENCE.length > 160) {
  fail(`length ${SENTENCE.length} chars, must be 1-160`);
}
if (/\n/.test(SENTENCE) || SENTENCE.trim() !== SENTENCE) {
  fail("must be a single line with no surrounding whitespace");
}
// Exactly one sentence: one terminal period; there is no decimal point
// in $52,000, so counting sentence terminators is direct here.
if ((SENTENCE.match(/[.!?]/g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  fail("must be exactly one sentence");
}
if (!/\$\d{1,3}(,\d{3})+/.test(SENTENCE)) fail("must contain an exact price");
if (!/Sunday 13 Dec 2026/.test(SENTENCE)) fail("must name the day");
if (!/\$632M in spot BTC ETF inflows on 7-8 Dec/.test(SENTENCE)) {
  fail("must name the single catalyst");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
// The gate grades entry.txt on disk, not the constant in memory, so
// verify the write landed byte-for-byte before exiting.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== SENTENCE) {
  fail("entry.txt on disk does not match the sentence");
}
