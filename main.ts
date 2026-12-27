// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const bytes = readFileSync(join(INPUT, name));
  for (let i = 0; i < bytes.length; i += 1) {
    if ((bytes[i] & 223) >= 65 && (bytes[i] & 223) <= 90) bytes[i] ^= 32;
  }
  writeFileSync(join(OUTPUT, name.slice(0, -2) + 'out'), bytes);
}
