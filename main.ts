// The Monday Morning Commit Message — round 2 entry.
//
// The line: the safety net worked perfectly, it just reminded a ghost.
// A service-account password expiring at midnight is a real Monday
// killer, and the reminder landing in the inbox of someone who quit
// in October is the sharp reversal — plausible panic, one glance.
//
// Writes a single fixed commit message to /output/entry.txt.
// Fully deterministic: no randomness, no clock, no network, no input
// files. Two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "fix: prod died at midnight when the service account password expired and the reminder email went to the engineer who quit in October";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE, "utf8");
