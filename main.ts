import { mkdirSync, writeFileSync } from "node:fs";

// One line roasting a smart fridge: at most 200 characters, specific to
// the machine — a 3 a.m. firmware update, the milk it forgot, and the
// judgement it now pushes to your phone.
const entry =
  "My smart fridge pushed a 3 a.m. firmware update, forgot the milk existed, and now judges my midnight snacks by push notification.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
