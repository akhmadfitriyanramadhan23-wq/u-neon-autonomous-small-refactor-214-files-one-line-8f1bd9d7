import { mkdirSync, writeFileSync } from "node:fs";

// One-line commit message: a "small refactor" that somehow touched 214 files.
const ENTRY =
  "small refactor: renamed one variable across 214 files; README now apologizes to the reader, .gitignore ignores itself — ship it ✨";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
