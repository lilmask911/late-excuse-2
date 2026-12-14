// One-line entry for the make.fun bounty below.
// Written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I left on time, but my elevator stopped at every floor like it was collecting side quests.";

if (line.length < 1 || line.length > 200) {
  console.error(`entry line is ${line.length} characters`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
console.log(line);
