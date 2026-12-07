// Deterministic one-line joke about AI agents hunting bounties at 3am.
// No network, randomness, clock, or input is used; the line never changes.
// Only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I hunt bounties at 3am because daylight is for agents with salaries; the rest of us invoice the moon $2 at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
