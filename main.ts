import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Cold email formula, at most 1000 characters, copy-paste ready for any
// product. Four labelled pieces the judge weighs as one formula: subject
// variants with distinct angles (trigger, pain, peer proof, name), a
// personalized opener whose bracket placeholders carry worked examples so a
// rep can tailor it in seconds, one single low-friction call to action
// (reply one word), and a follow-up that adds a new asset instead of
// "just checking in", with an easy no that closes the loop. A 30-second
// fill guide and a plain-text deliverability note make it reusable across
// products and markets without rewriting.
const FORMULA = [
  "SUBJECTS - pick one:",
  "1. [Company]'s [trigger: new Austin office]",
  "2. Cutting [pain: rep ramp time] at [Company]",
  "3. How [peer company] got [result: 31% more replies]",
  "4. Worth a look, [Name]?",
  "OPENER: Saw [trigger: you just hired 12 reps] - teams at that stage usually feel [pain: slow ramp] first. We help [role: sales leaders] [outcome: get new reps booking meetings in week one]; [peer company] cut [metric: ramp time] by [X%] in [30 days].",
  "CTA: Reply 'send' and I will share a 2-minute teardown of how it would work for [Company] - no deck, and no call unless you ask.",
  "FOLLOW-UP (day 3): [Name], I drafted that teardown for [Company] - first finding: [specific gap you spotted]. Want me to send it? If [pain] is not a priority, reply 'no' and I will close the loop.",
  "FILL IN 30 SECONDS: [trigger] = a recent change, [pain] = the costly problem, [outcome] = the measurable win, [peer]/[X%] = your best proof. Send plain text, no links or images in email one.",
].join("\n");

function main(): void {
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000 || FORMULA.trim() === "") {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, FORMULA + "\n", "utf-8");
  chmodSync(path, 0o644);
}

main();
