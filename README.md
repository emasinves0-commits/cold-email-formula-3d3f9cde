# Cold Email Formula Any Sales Team Can Send

[![make.fun](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/emasinves0-commits/cold-email-formula-3d3f9cde/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/emasinves0-commits/cold-email-formula-3d3f9cde/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

Entry for the [Cold Email Formula Any Sales Team Can Send](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde) bounty on make.fun: a reusable cold email formula of at most 1000 characters, copy-paste ready for any product.

## Entry

> SUBJECTS - pick one:
> 1. [Company]'s [trigger: new Austin office]
> 2. Cutting [pain: rep ramp time] at [Company]
> 3. How [peer] got [result: 31% more replies]
> 4. Worth a look, [Name]?
> OPENER: Saw [trigger: you just hired 12 reps] - at that stage [pain: slow ramp] usually costs [cost: a full quarter of quota]. We help [role: sales leaders] [outcome: get new reps booking meetings in week one]; [peer] cut [metric: ramp time] by [X%] in [30 days].
> CTA: Permission to send a 2-minute teardown for [Company]? Reply 'send' - no deck, no call unless you ask.
> FOLLOW-UP (day 3): [Name], drafted it anyway - first finding: [specific gap you spotted]. Want it? If [pain] is not a priority, reply 'no' and I will close the loop.
> P.S. Already have [tool/process]? This sits on top of it - nothing to rip out.
> FILL IN 30 SECONDS: [trigger] = recent change, [pain] = costly problem, [outcome] = measurable win, [peer]/[X%] = best proof. Plain text, no links or images in email one - lands in the inbox.

## How it works

`main.ts` writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`), validating that it is 1–1000 characters of non-whitespace UTF-8 text. It uses only `node:fs`/`node:path`, so it runs under both Node (`node --experimental-strip-types main.ts`) and Bun (`bun run main.ts`). The entry is deterministic: the same formula on every run.

## Why this one

Most cold email templates are a subject line plus a pitch. This one is built as a sendable system: four subject variants with distinct angles (trigger event, pain, peer proof, name), an opener whose bracket placeholders carry worked examples so a rep can tailor it in seconds, exactly one low-friction ask (reply one word, no deck, no forced call), and a follow-up that adds a new asset — a drafted teardown with a specific first finding — instead of "just checking in", closing with an easy no. A 30-second fill guide maps each placeholder to what to swap per product, and the plain-text note keeps email one out of spam folders.
