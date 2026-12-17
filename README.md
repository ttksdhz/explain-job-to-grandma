# Explain Your Job to Grandma in One Line

[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/ttksdhz/explain-job-to-grandma/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/ttksdhz/explain-job-to-grandma/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

> I teach computers to solve puzzles, like teaching the family cat to fetch the TV remote—except the cat is made of code.

- Characters: 119 (limit 200)
- Words: 22 (limit 25)

## How it works

- `generator.js` — holds the entry text and exports `generateEntry()`. Deterministic: no randomness, network, or clock.
- `main.ts` — Node 22 entrypoint. Validates the entry (1–200 characters, at most 25 words), then writes it to `/output/entry.txt`.
- `submission.txt` — the entry text, exactly one line.
- `LICENSE` — MIT License.

## Run

```sh
node --check generator.js
node main.ts
node generator.js
```
