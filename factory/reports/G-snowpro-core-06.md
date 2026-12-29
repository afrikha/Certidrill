# G-snowpro-core-06: report (2026-12-29)

44 questions, English only, draft, in `content/snowpro-core/questions/performance/` (prefix `snowprocore-x06-`): 5 for each of 4.1.1 to 4.1.5, 4.2.1, 4.2.3 and 4.2.4, 4 for 4.2.2. None missing. Difficulty: 12 easy, 23 medium, 9 hard. Types: 35 single and 9 multi (the task asked for about 34 and 10).

Checks: `factory/validate.ts` 0 problem. Right answers of the single questions: a 8, b 10, c 7, d 10. The right option is the longest in 7 of 35. The calculations were redone with a script.

`dups.py`: one pair of this batch above 0.6 (0.67), `what-the-first-query-left` and `4a-four-ways-to-write-one-total`. They share the same SQL text, but the older question is about the text needed for result reuse, and the new one about the data left on the warehouse.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; three guessed addresses gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options were reread without the stems by the writer only. An independent reader still has to test them (`factory/nostem.py`).

## Deduced results
- `fewer-partitions-than-announced`: that the figure of `EXPLAIN` is an upper limit is documented; the figures are invented.
- `eight-percent-too-much`: duplicate keys as the cause are deduced from how a join works.
- `two-savings-on-the-invoices`: the effect of a leading wildcard is documented; that `CONTAINS` skips no partition here is deduced.
- `two-events-before-noon`: the rules are documented; that a resize and a load into an unrelated table leave the result valid is deduced.
- `what-the-first-query-left`: deduced from the storage by column and the cache of the warehouse.
- `ninety-queries-and-three-clusters`: calculation, for an even spread and without the start-up time.
- `four-changes-in-one-week`: the page says that changing the default value of a column invalidates the search access path. That replacing a default sequence counts as such a change is deduced; it's the change of default that `ALTER TABLE` allows.
- `more-partitions-than-before`: the higher sum and its cause are documented; the figures are invented.
- `three-queries-and-one-cache`, `first-thirty-days-of-another-key`: calculations from documented definitions.

## Answers that rest on judgement
- `two-out-of-five-together`: Snowflake only advises grouping similar queries; the sorting of the five activities is ours.
- `size-that-nobody-puts-back`: limiting `MODIFY` is documented; the separate X-Large warehouse is one solution among others.
- `four-percent-from-the-cache`: "about the same figure" assumes that the queries keep reading other tables.
- `time-between-a-start-and-an-end`, `reports-that-were-not-accelerated`: the most likely cause, not the only possible one.
- `fifteen-minutes-without-a-large-scan`: reading the profile is the sensible next step, not a documented instruction for this status.

## Close to existing questions, to look at in review
- `after-the-half-past-nine-load`: basic case (the data changed), close to `4a-computed-again-after-two-hours` (nothing changed in the rows) and to one wrong option of `two-events-before-noon`.
- `warehouse-dropped-at-noon`: close to `4a-table-data-close-to-the-processors` (cache lost when suspended).
- `average-depth-of-one`: close to `4b-four-depths-for-one-table`.
- `test-that-shows-no-difference`: close to `4a-nine-tenths-of-a-second`.

## To check again before publication
- `codes-that-all-begin-alike`: holds for classic clustering, which reads only the first bytes of a text; the page now describes other modes too.
- `estimate-for-an-old-query`: the limit of 14 days.

## Left out
Default of query acceleration on Gen2 warehouses, acceleration of `INSERT` and `COPY`, Optima Clustering and its billing: the pages contradict each other or are too recent.

## Errors found elsewhere
None in the content. `CLAUDE.md` refers to `AGENTS.md`, which doesn't exist at the root of the repository.
