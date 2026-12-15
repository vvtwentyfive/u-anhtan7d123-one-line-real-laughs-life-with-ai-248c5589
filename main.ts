import { mkdirSync, writeFileSync } from "node:fs";

// One original line about daily life with an AI assistant.
// Revised for pace: cut every word that delays the punchline, so
// "hacked" lands as the last word on a single reading. The twist is
// that the human, not the assistant, now reads like the impostor.
const entry =
  "My AI copies my texting style so well that when I reply myself, my mom asks if I've been hacked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
