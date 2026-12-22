// "Browned Butter, Toasted Packet" — one upgrade for a packet of instant
// noodles (Node 22, standard library only). The program writes the single
// sentence to entry.txt in the output directory, after checking it
// against the gate: 1 to 180 characters, one line, UTF-8.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The genius move is not adding more things; it is cooking the one thing
// already in the packet. Toasting the seasoning in browned butter blooms
// its spices, adds nutty caramel depth, and turns a thin salty broth
// into a glossy sauce that clings to every strand. One pan, one knob of
// butter, thirty seconds — that is the whole restaurant trick.
const LINE =
  'Toast the seasoning packet in browned butter until it smells nutty and caramelized, then toss the noodles through it for a glossy, deeply savory bowl that tastes slow-cooked.';

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..180 gate`);
}
if (LINE.includes('\n') || LINE.trim() !== LINE) {
  throw new Error('line must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters) — browned butter, toasted packet`,
);
