// Toddler's One-Line Negotiation — writes the entry line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Negotiation by toddler law: turn-taking. One slip ("sleeped"), no baby talk.
const line =
  "No bed, Mama, I sleeped yesterday — tonight it's your turn to sleep and my turn to stay up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
