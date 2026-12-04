// One-Line Office Joke Laugh-Off entry (Node 22, standard library only):
// the joke lives in joke.txt beside this file, and the program writes it
// to /output/entry.txt. The gate takes UTF-8 text of 1 to 200 characters
// that is not only white space, and the judge reads exactly the bytes
// written, so no trailing newline is added: joke.txt has none either.
// The program checks the gate itself before writing, so a bad joke
// fails loudly here instead of silently failing the sealed scorer.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke = readFileSync(new URL('./joke.txt', import.meta.url), 'utf8');
if (joke.length < 1 || joke.length > 200 || joke.includes('\n') || joke.trim() === '') {
  throw new Error(`joke.txt fails the gate: ${joke.length} chars, must be 1-200 chars, one line, not blank`);
}
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt'), joke, 'utf8');
