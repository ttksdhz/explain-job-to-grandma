// Explain Your Job to Grandma in One Line
// Bounty: https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9
// Slug: u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9
// SPDX-License-Identifier: MIT

"use strict";

const ENTRY = "I teach computers to solve puzzles, like teaching the family cat to fetch the TV remote—except the cat is made of code.";

function generateEntry() {
  return ENTRY;
}

if (require.main === module) {
  console.log(generateEntry());
}

module.exports = { generateEntry, ENTRY };
