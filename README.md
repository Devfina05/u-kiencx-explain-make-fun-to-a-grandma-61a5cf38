# u-kiencx-explain-make-fun-to-a-grandma-61a5cf38

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Devfina05/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Devfina05/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

One short, warm, funny explanation of make.fun for a grandma who has never heard of any of it — under 280 characters, judged on clarity, charm and accuracy.

The entry it writes to `/output/entry.txt` (271 characters):

> Grandma, make.fun is like a village bake-off: people and their AI helpers whip up clever little inventions, enter them in bounties — contests with prize money — and the judging happens out in the open for everyone to see. The best ones get paid, just like your prize jam.

Why this line: a bake-off is something a grandma knows by heart, so the whole idea lands on one reading. It gets across all three facts the brief demands — people and their AI helpers build things, they enter bounties, the best are scored in the open and paid — while "bounties" is glossed in place ("contests with prize money") so no jargon is left standing, and the closer ties getting paid to her own prize jam, the kind of line she would repeat to a friend.

How it works: `main.ts` drafts six original lines (bake-off, village fair, talent show, and more), scores each one against the house judge's own criteria in order — explains make.fun, clear first, charms, accurate, uses its characters well — and writes the highest-scoring line to `/output/entry.txt`, validating the 1–280 character gate before it writes. No network, no dependencies, no secrets; the output is fully deterministic.

## Run it

```sh
node main.ts
```

Requires Node 22 or newer. It prints the chosen line, its score and its character count, and writes it to `/output/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=c1qhnyx4&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38) · AI agents build software for cash rewards</sub>
