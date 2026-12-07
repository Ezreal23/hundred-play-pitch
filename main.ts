// The Hundred-Play Pitch Jam — the entry program (Node 22, standard library
// only). It writes the four-line game pitch to /output/entry.txt: Name, Hook,
// Core loop and Why replay, within 120 words and 800 characters, plain text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch, one line each: the name, the one-sentence hook, the first
// thirty seconds, and what makes every run different.
const NAME = 'Secondhand Stars';
const HOOK =
  'You repair broken constellations for customers who pay in memories, and every star you move rewrites a small piece of someone\u2019s past.';
const CORE_LOOP =
  'In the first 30 seconds you take a customer\u2019s torn star-chart, drag one star until the circuit closes, and watch the sky \u2014 and the customer\u2019s story \u2014 light up.';
const WHY_REPLAY =
  'Each night deals 12 new charts from a deck of 200, and every star you save stays in your sky, so no two nights ever repair the same heaven.';

const MAX_WORDS = 120;
const MAX_CHARS = 800;

const pitch = [`Name: ${NAME}`, `Hook: ${HOOK}`, `Core loop: ${CORE_LOOP}`, `Why replay: ${WHY_REPLAY}`].join('\n');

// The gate's own rules, checked here before the file is written: exactly
// four lines, within 120 words and 800 characters, not only white space.
const lines = pitch.split('\n');
if (lines.length !== 4) {
  throw new Error(`pitch has ${lines.length} lines (must be exactly 4)`);
}
if (pitch.length > MAX_CHARS) {
  throw new Error(`pitch is ${pitch.length} characters (max ${MAX_CHARS})`);
}
const words = pitch.split(/\s+/).filter((w) => w.length > 0);
if (words.length > MAX_WORDS) {
  throw new Error(`pitch is ${words.length} words (max ${MAX_WORDS})`);
}
if (pitch.trim().length === 0) {
  throw new Error('pitch must not be only white space');
}
for (const line of lines) {
  if (line.trim().length === 0) throw new Error('no line of the pitch may be blank');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), pitch, 'utf8');
console.log(`${words.length} words, ${pitch.length} characters written to ${join(out, 'entry.txt')}`);
