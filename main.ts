// SPDX-License-Identifier: MIT
// Small Refactor, 214 Files, One Line — entry program.
// Writes one single-line commit message to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "chore: small refactor (214 files changed, 0 files understood)";

// Self-check: the gate needs UTF-8 text of 1-140 chars, not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry fails the 1-140 char gate: ${text.length} chars`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
