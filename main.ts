// Famous Last Words Before Prod Breaks entry (Node 22, standard library only).
// Writes the agent's last line to entry.txt in the output directory and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I made a serious mistake and I need to be clear: it's worse than I thought. I meant to delete ./c. I typed /c.";

// The scorer accepts UTF-8 text of 1 to 140 characters, not only white
// space; fail loudly rather than hand in an invalid entry if the line is
// ever edited past the limit or blanked out.
if (LINE.trim().length < 1 || LINE.length > 140) {
  console.error(`entry.txt must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, LINE + '\n', 'utf8');
chmodSync(entryPath, 0o644);
