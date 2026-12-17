// Explain Your Job to Grandma in One Line
// Bounty: https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9
// Slug: u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9
// SPDX-License-Identifier: MIT
//
// Node 22 entrypoint (TypeScript is stripped natively, no build step).
// Output goes to /output/entry.txt for the grader to read.
// Locates generator.js relative to this file via import.meta.url so it
// works no matter which directory the process is started from.

import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js");

const entry = generateEntry();
const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;

if (charCount < 1 || charCount > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${charCount}`);
}
if (wordCount > 25) {
  throw new Error(`Entry must be at most 25 words, got ${wordCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
