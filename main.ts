// One Word for the Boss — entry program (Node 22, standard library only).
//
// The competition asks for exactly one word describing a boss, written to
// /output/entry.txt. The word has to stand on its own before a pairwise
// comedy judge: funny, true, fresh, and usable for a boss in any workplace.
//
// The word: "Pivoter".
//   Every office has one: the boss who announces a bold new direction on
//   Monday, reverses it by Wednesday, and calls the U-turn "a pivot" on
//   Friday. It is a real word, it needs no caption, and it travels from a
//   startup to a kitchen to a warehouse without explanation.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Pivoter';

// The sealed gate accepts UTF-8 text of 1 to 30 characters, not only white
// space. Fail loudly here instead of shipping an entry the gate refuses.
if (WORD.length < 1 || WORD.length > 30 || /\s/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, WORD, 'utf8');
