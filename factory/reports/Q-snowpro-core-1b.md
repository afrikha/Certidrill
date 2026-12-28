# Q-snowpro-core-1b: report (2026-12-28)

47 questions, English only, draft, in `content/snowpro-core/questions/architecture/` (prefix `snowprocore-1b-`): 8 for each objective 1.2.1 to 1.2.5, 7 for 1.3.1; 36 single, 11 multi; difficulty 14 easy, 24 medium, 9 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with a question of this batch. At 0.25, the remaining pairs share their vocabulary, not their decision. Compared by meaning with batch 1a.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; four guessed addresses gave 404. No sample question or practice test opened. No SQL statement was run: there is no account.

## Rule 19
The options were reread without the stem by the writer only. No independent reader tested the batch, so there is no measured rate. Several questions share the same four options with a different answer (warehouse types, timeouts), or cross two choices in a 2 × 2 table. Weakest points: `sixty-queries-by-mistake` and `clusters-for-brief-peaks`, whose right option has another form than the others, and `one-warehouse-for-each-team`. Direct knowledge questions (size of a micro-partition, metadata, suspension) can be answered by someone who knows the subject.

## Doubts
- Report C-1 lists the immutability of micro-partitions as inferred. No question uses the word. `one-row-in-each-partition` rests on "Data storage considerations", which says that the micro-partitions touched by an update are created again and that the old ones go through Time Travel and Fail-safe. The 400 GB is our arithmetic.
- `large-for-thirty-seconds`: the page gives the one-minute minimum on the added resources. That it still applies when the size goes back after 30 seconds is deduced from this.
- `limit-after-four-minutes-of-queue`: 6 minutes of execution is deduced from the rule that the queue counts. Compilation time is ignored.
- `fewer-queries-for-each-cluster`: the page says "potentially" more clusters, hence "most likely" in the stem.
- `more-than-the-list-offers`: the limit of 10 in Snowsight, and 300 for a Medium in SQL, are figures that can change. To check again before publication.
- `dashboard-twenty-minutes-a-day`, `report-longer-than-the-limit`, `rules-of-interactive-warehouses`, `shop-with-constant-visitors`: the rules of interactive warehouses (one hour, 5 seconds, fallback) are recent and may be newer than the exam.
- `change-to-gen2-refused`: the page says that Gen2 doesn't exist in 5X-Large and 6X-Large. It doesn't show the error, so the stem doesn't quote one.
- Credits per hour are those of Gen1. The stems say "Gen1" or give the rate.
- Statement timeouts are also in 1a (`four-statement-timeouts`: which level wins). Here the questions are which limit to choose and what it counts. Spilling and queues are also close to 4.1.2 and 4.1.5, and resource monitors to 2.4.2: compare with those batches.

## Left out
Gen2 default (the pages still disagree), adaptive warehouses, prices, the 1 TB memory option (preview), the default state of query acceleration, "one query runs on one cluster" (not stated by the pages), clustering depth (objective 4.2.2).

## Deviations
`AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
