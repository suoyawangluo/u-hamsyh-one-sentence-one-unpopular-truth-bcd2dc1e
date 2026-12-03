import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One unpopular truth, one sentence: "too busy" is a polite fiction —
// people make time for what matters to them, and the silence tells you
// exactly where you rank. Brutal, recognisable, and repeatable from memory.
const ENTRY =
  "Nobody is too busy for you — you're just not important enough to them to make time for, and both of you know it.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-200
// characters, not only white space, a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence only: exactly one sentence-ending mark, at the end.
const enders = (ENTRY.match(/[.!?]/g) || []).length;
if (enders !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error(
    `entry must be exactly one sentence (found ${enders} enders, ends with ${JSON.stringify(ENTRY.slice(-1))})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read-back check: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match ENTRY");
}
console.log(`wrote entry.txt (${ENTRY.length} chars, verified byte-identical)`);
