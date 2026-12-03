import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const outputDirectory = "/output";
const outputPath = outputDirectory + "/entry.txt";
const entryParts = [
  "The world ends on 29 February 2028:",
  "the extra day was a loan, and this time the universe collects the whole calendar as interest.",
];
const entryText = entryParts.join(" ");

mkdirSync(outputDirectory, { recursive: true, mode: 0o755 });
writeFileSync(outputPath, entryText + "\n", { mode: 0o644 });
chmodSync(outputPath, 0o644);
