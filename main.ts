// Turn $25 into more in 7 days: one-line plan.
// Writes the single entry line to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, single line. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Today: $16 soap/bucket/towels + $9 flyers, offer $15 driveway wash to 20 homes; 4 jobs=$60 cash by day 7, if <2 booked day 2 cut to $10 + free windows.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
