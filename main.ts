// Sell a Comb to a Bald Man in One Line — make.fun entry
// u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// Writes one sales line (1-199 chars, single line) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, standard library only.
// Deterministic: the same line on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a snowblower sold to a desert walker. The absurd pair is
// named up front ("for the desert") so the mismatch is clear from the
// first words, price and reason follow, and the laugh lands in the last
// few words — the fan bit, played dead straight.
const LINE =
  "Snowblower for the desert, only $299 — clears a whole dune before breakfast, and doubles as the loudest fan your neighbours have ever owned.";

function main(): void {
  // Enforce the bounty gate ourselves: 1-199 characters, one non-blank line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`line is ${chars} characters, gate requires 1-199`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
