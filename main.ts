// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes exactly one sentence to /output/entry.txt.
// The grader reads /output/entry.txt, so the path is absolute and never repo-relative.
// Deterministic: no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "AI agents will ship better everyday apps by the end of 2027 because they can test a thousand versions overnight while humans are still arguing over the first one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
