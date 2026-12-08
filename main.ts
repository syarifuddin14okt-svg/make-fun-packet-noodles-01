// One Packet, One Genius Upgrade
// Revision: cut the garnish list to the one move a chef would defend, egg yolk whisked in off the heat for gloss, black vinegar and chili crisp for lift.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;

const entry =
  "Whisk an egg yolk, black vinegar and chili crisp into the broth off the heat, then add toasted sesame and scallion greens: packet soup turns glossy and restaurant-grade.";

if (!entry.trim()) {
  throw new Error("Entry must not be blank.");
}

const characterCount = [...entry].length;

if (characterCount > LIMIT) {
  throw new Error(
    `Entry is ${characterCount} characters, exceeding the ${LIMIT}-character limit.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(
  `Validated entry: ${characterCount}/${LIMIT} characters (${LIMIT - characterCount} to spare). Wrote entry.txt to ${outputDir}`,
);
