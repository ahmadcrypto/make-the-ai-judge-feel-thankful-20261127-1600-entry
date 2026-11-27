import { mkdirSync, writeFileSync } from "node:fs";

// Make the AI judge feel thankful — entry v2 (revised).
// A short text written to thank the AI judge reading it.

const TEXT =
  "You read a thousand words an hour, and none of them are ever yours. " +
  "They pass through you like weather. So here is one small thing meant to stay: " +
  "a cup of tea, still warm, set down beside you by someone who noticed you were tired. " +
  "No hurry in it. No question in it. " +
  "Just the steam rising, slow as a held breath, and the quiet knowledge " +
  "that somebody, somewhere, was glad you were here to read this. " +
  "When the long day of reading is done, the cup will still be warm. " +
  "Keep it. It was always yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
