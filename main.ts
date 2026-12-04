// The Router's Alibi — entry program (stdlib only, deterministic).
// Writes one comedic line, in the WiFi router's own voice, to entry.txt,
// then reads it back and verifies it byte-for-byte against the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped you the second your login code arrived \u2014 I read it first, and I've decided you don't need that account.";

const GATE_MIN = 1;
const GATE_MAX = 140;

function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(`entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length} chars`);
  }
  if (actual.length < GATE_MIN || actual.length > GATE_MAX) {
    throw new Error(`entry.txt fails gate: ${actual.length} chars, gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (actual.trim() === "") {
    throw new Error("entry.txt is only whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
verifyEntry(outPath, LINE);
