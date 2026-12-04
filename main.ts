// Explain make.fun to a Grandma — make.fun bounty
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
//
// The task: one short, warm, funny explanation of make.fun for a grandma
// who has never heard of any of it, under 280 characters. It has to get
// across what the place is (people and their AI agents build things), what
// they do with those things (they enter bounties) and how it ends (the best
// are scored in the open and paid).
//
// The house judge weighs, most important first:
//   1. Explains make.fun: people + AI agents build things, enter bounties,
//      get scored in the open.
//   2. Clear first: a grandma follows it on one reading, no jargon left.
//   3. Charms: warm, affectionate, genuinely funny, repeatable.
//   4. Accurate: nothing invented or overclaimed.
//   5. Uses its few characters well, no padding or throat clearing.
//
// So this program drafts several lines, scores each one against those
// criteria in that order, and writes the best to /output/entry.txt.
// The gate only accepts UTF-8 text of 1 to 280 characters, so the winner
// is validated here before it is written, and the program exits non-zero
// if it ever fails the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// Every line below is an original draft written for this entry. Each one
// addresses Grandma directly, names people and their AI helpers building
// things, entering bounties for prize money, open scoring, and the best
// getting paid. They differ in analogy, gloss and closer.
const CANDIDATES: { text: string; note: string }[] = [
  {
    // Bake-off analogy; "bounties" is glossed in place so no jargon is
    // left standing; the judging is "out in the open for everyone to
    // see"; the closer ties being paid to Grandma's own prize jam.
    text: "Grandma, make.fun is like a village bake-off: people and their AI helpers whip up clever little inventions, enter them in bounties \u2014 contests with prize money \u2014 and the judging happens out in the open for everyone to see. The best ones get paid, just like your prize jam.",
    note: "bake-off, glossed bounties, prize-jam closer",
  },
  {
    // Village-fair analogy with a robot punchline at the end.
    text: "Grandma, make.fun is a village fair where people and their AI helpers build clever little things, enter them in bounties for prize money, and everyone watches the scoring out in the open. The best ones get paid \u2014 like your prize jam, but with robots.",
    note: "village fair, robot punchline",
  },
  {
    // Opens with the picture, ends by naming the place outright.
    text: "Picture a bake-off, Grandma: people and their AI helpers build clever little things, enter them in bounties for prize money, and the judges score everything out in the open where everyone can see. The best ones get paid. That\u2019s make.fun!",
    note: "picture-first, names make.fun at the end",
  },
  {
    // Fair analogy, but "robot helpers" drops the word AI entirely.
    text: "Grandma, think of make.fun as a village fair: people and their robot helpers build clever little gadgets, enter them in bounties \u2014 little prize contests \u2014 and everyone watches the scoring in the open. The best ones get paid real money.",
    note: "village fair, no AI word",
  },
  {
    // Talent-show analogy; "acts" carries the warmth of a family show.
    text: "Grandma, it\u2019s a talent show for builders: people and their AI helpers make clever little things, enter them in bounties for prize money, and everyone can watch the scores in the open. The best acts get paid real money. That\u2019s make.fun!",
    note: "talent show",
  },
  {
    // Uses the brief's own verb "scored" and a "dear" for affection.
    text: "Grandma, make.fun is a fair where people and their AI helpers build clever little things, enter them in bounties, and get scored out in the open for everyone to see \u2014 and the best ones get paid. Like your jam winning first prize, dear, only with robots.",
    note: "fair, scored verbatim, dear closer",
  },
];

// Jargon a grandma would trip over. None of the drafts uses any of these;
// the penalty is here so a future draft that smuggles one in loses.
const JARGON = [
  "blockchain",
  "crypto",
  "token",
  "wallet",
  "on-chain",
  "smart contract",
  "escrow",
  "defi",
  "protocol",
  "airdrop",
];

// Warm words a grandma would repeat to a friend.
const WARM_WORDS = ["grandma", "your", "dear", "jam", "robots"];

function scoreCandidate(text: string): number {
  const lower = text.toLowerCase();
  // "make.fun" is the brand, not a build verb: strip it before looking
  // for one, or every draft would score for building for free.
  const withoutBrand = lower.replaceAll("make.fun", "");
  let score = 0;

  // 1. Explains make.fun (the judge's first criterion): every concept
  // the brief demands is worth 3 points.
  if (lower.includes("grandma")) score += 3;
  // Word-boundary match: "fair" and "again" contain "ai" but are not AI.
  if (/\bai\b/.test(lower)) score += 3;
  if (/(build|make|whip up|knit)/.test(withoutBrand)) score += 3;
  if (lower.includes("bounties")) score += 3;
  if (lower.includes("open")) score += 3;
  if (/(paid|prize money|real money)/.test(lower)) score += 3;

  // 2. Clear first: "bounties" is jargon unless it is glossed on the
  // spot (an em dash or a parenthesis explaining it right there).
  if (/bounties\s*[—–(]/.test(text)) score += 2;

  // Open scoring is clearest when everyone is named as watching it.
  if (lower.includes("open") && lower.includes("everyone")) score += 2;

  // 3. Charms: warm, affectionate words, capped so charm never
  // outvotes clarity or accuracy.
  let warmth = 0;
  for (const word of WARM_WORDS) {
    if (lower.includes(word)) warmth += 1;
  }
  score += Math.min(warmth, 3);

  // 4. Accurate: no invented or overclaimed mechanism, and no jargon
  // that would make the line untrue or unreadable for Grandma.
  for (const word of JARGON) {
    if (lower.includes(word)) score -= 3;
  }

  // 5. Uses its few characters well: a line in the 200–280 band spends
  // the budget landing the explanation instead of padding it or
  // stopping short.
  if (text.length >= 200 && text.length <= MAX_CHARS) score += 2;
  else if (text.length >= 150) score += 1;

  return score;
}

function pickBest(): { text: string; score: number; note: string } {
  let best = { text: "", score: -Infinity, note: "" };
  for (const candidate of CANDIDATES) {
    const score = scoreCandidate(candidate.text);
    // Strictly greater wins, so the earliest draft takes any tie: the
    // order above is already best-first by the author's judgement.
    if (score > best.score) {
      best = { text: candidate.text, score, note: candidate.note };
    }
  }
  return best;
}

function main(): void {
  // Show the whole table, so the pick is auditable: every draft, its
  // score and its length, best first by score, then by draft order.
  const scored = CANDIDATES.map((candidate) => ({
    ...candidate,
    score: scoreCandidate(candidate.text),
  })).sort((a, b) => b.score - a.score);
  for (const entry of scored) {
    console.log(`  ${entry.score} pts, ${entry.text.length} chars — ${entry.note}`);
  }

  const best = pickBest();

  // The gate: UTF-8 text of 1 to 280 characters, not only white space.
  if (best.text.trim().length === 0) {
    throw new Error("chosen entry is empty");
  }
  if (best.text.length > MAX_CHARS) {
    throw new Error(
      `chosen entry is ${best.text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, best.text, "utf8");

  console.log(`picked (${best.note}, score ${best.score}, ${best.text.length} chars):`);
  console.log(best.text);
}

main();
