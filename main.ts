// Late-excuse entry: the elevator collected side quests.
// This file writes that excuse into entry.txt when run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ELEVATOR_EXCUSE =
  "I left on time, but my elevator stopped at every floor like it was collecting side quests.";

function verifyExcuse(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`late excuse must be 1-160 chars, got ${text.length}`);
  }
}

verifyExcuse(ELEVATOR_EXCUSE);

const lobbyDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(lobbyDir, { recursive: true });
const targetFile = join(lobbyDir, "entry.txt");
writeFileSync(targetFile, ELEVATOR_EXCUSE + "\n", "utf8");
console.log(`elevator excuse delivered (${ELEVATOR_EXCUSE.length} chars)`);
// Echo the excuse itself, floor by floor, for manual runs.
console.log(ELEVATOR_EXCUSE);
