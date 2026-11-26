// One Line to Your Younger Self (Node 22, standard library only): writes a
// single line — the one line its writer would send back to their younger
// self — to /output/entry.txt.
//
// Design: the line is addressed directly to the younger self, in second
// person, and turns on a specific lived image — years spent learning to
// sound like everyone else, then one night of singing like yourself. It
// lands in a single breath with a small surprise at the end: the room going
// quiet is the reward, not the applause. Warm and hard-won, not a slogan.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment input.
// Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Stop learning to sound like everyone else — the night you finally sing like yourself is the night the room goes quiet and leans in to listen.';

// The sealed scorer only accepts MIN_ENTRY_CHARS–MAX_ENTRY_CHARS UTF-8
// characters, not only whitespace: fail loudly here instead of writing an
// entry the judge would never see.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 200;

function validateLine(line: string): void {
  if (
    line.length < MIN_ENTRY_CHARS ||
    line.length > MAX_ENTRY_CHARS ||
    line.trim().length === 0 ||
    line.includes('\n')
  ) {
    throw new Error(
      `entry line must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
