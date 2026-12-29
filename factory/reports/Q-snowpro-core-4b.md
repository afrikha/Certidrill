# Q-snowpro-core-4b: report (2026-12-28)

43 questions, English only, draft, in `content/snowpro-core/questions/performance/` (prefix `snowprocore-4b-`): 8 for 4.2.2, 7 for each of 4.2.3, 4.2.4, 4.2.5, 4.3.1 and 4.3.2; 33 single, 10 multi; difficulty 12 easy, 21 medium, 10 hard.

Checks: `factory/validate.ts` 0 problem, `content:validate` 0 problem and 0 warning. `dups.py` at 0.6: no pair with a question of this batch. At 0.25, the list of the pairs from 0.28 up was read, and the stems of 4a on 4.1.1, 4.1.2, 4.1.5 and 4.2.1 were compared by meaning. One question was replaced: it had the same decision as `4a-two-answers-to-sixty-gigabytes` (spilling, larger warehouse). The stems of 3b were not compared one by one.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl. No refusal; one guessed address gave 404. No sample question or practice test opened. No SQL was run: there is no account.

## Rule 19
The options of the 33 single questions were exported without their stems and reread by the writer only, who knows the answers. This is not a measurement: an independent reader still has to test the batch (`factory/nostem.py`). Six questions were changed after this reading. Three questions share the same four options with three answers (`one-parcel-among-six-billion`, `new-questions-every-day`, `totals-over-files-in-a-bucket`). The most exposed ones: `filter-with-a-conversion`, `filter-that-uses-the-access-path`, `analyst-who-searches-the-logs`, `depth-from-four-to-twelve`.

## To correct in the course (not touched)
- Chapter 42, materialized views: "dropping or altering a column it uses suspends the view". The page says that it also happens when the column isn't used by the view. `view-that-stopped-answering` rests on this.
- Chapter 42, search optimization: worth adding the minimum of five characters for a substring, and the difference between the property with and without `ON` for columns added later.

## Doubts
- `documents-without-a-phone`: that `IS NULL` is false for a JSON null follows from the pages that separate the two values; no page read shows this exact filter.
- `replaced-by-the-service`: the page gives at least 8 days, for a permanent table. 1 day for a transient table is deduced from the absence of Fail-safe. The page on costs describes this storage under Clustering Classic only.
- `two-changes-that-cost-more`: written to hold for both versions of Automatic Clustering. No question names Optima Clustering or `CLUSTER BY AUTO`.
- `before-a-first-key`: for Optima Clustering, the function gives the one-time cost only. The question asks for this cost.
- `no-clustering-from-now-on`: a new key defined later would start the service again. The stem only excludes `RESUME RECLUSTER`.
- `three-clusters-and-a-factor`: 12 credits is our arithmetic from the documented rule (limit for the whole warehouse).
- `two-queries-it-cannot-help`: the pages give no threshold. 12 micro-partitions is far below the other options, and the stem says "least likely".
- `many-lookups-and-no-extra-cost`: Snowflake Optima is recent, but named by objective 4.2.5. The stem says Gen2 and accepts a variable speed.
- `most-expensive-of-each-category`: that `WHERE` refuses a window function is deduced from the documented order of evaluation.
- `product-of-the-second-line`, `items-inside-the-lots`, `three-lists-in-one-query`, `total-on-the-filtered-row`: results worked out by hand from the documented rules, not executed.
- `five-kinds-of-tables-to-search`: the list of supported tables can change. To check again before publication.

## Left out
Optima Clustering, `CLUSTER BY AUTO`, secondary indexes of search optimization, the default state of query acceleration, acceleration of `INSERT` and `COPY` (the page gives two versions), `UNION ALL BY NAME`, the histogram of `SYSTEM$CLUSTERING_INFORMATION` (absent for Optima Clustering), prices.

## Deviations
None on the counts and types. Difficulty: 28 / 49 / 23 %. `AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
