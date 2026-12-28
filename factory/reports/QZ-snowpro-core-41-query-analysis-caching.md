# QZ-snowpro-core-41-query-analysis-caching: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 6, 8, 9). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives: 4.1.1 (01, 06), 4.1.2 (04, 08), 4.1.3 (03, 07), 4.1.4 (02, 09), 4.1.5 (05, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch. No refusal. No sample question opened. No SQL statement was run: there is no account.

## Close to mock-exam questions (compared by meaning)
- 04 and `4a-same-query-on-two-sizes`: there, read what local and remote spilling mean; here, find the event that explains a slower run. A first version on pruning was replaced: it repeated `1b-filter-that-skips-the-most`.
- 05 and `4a-an-aggregate-without-group-by`: same `UNION` in the profile. There, name the keyword; here, choose the correction when a larger size, batches and clusters are also offered for the spilling.
- 06 and `4a-rows-out-of-each-join`: there, the function for operator figures; here, what the Account Usage view can and can't give (delay, retention, level of detail).
- 07 and `4a-after-ana-at-ten-o-clock`, `4a-what-the-page-can-still-show`: reuse by another user, and results hidden in the history, are in both. Here the decision is how to get the values without a warehouse.
- 08 and `4a-two-answers-to-sixty-gigabytes`, `4a-four-warehouses-at-nine-o-clock`: "larger size" and "more clusters" are answers there too. Here one report has both problems, and three other figures must be ruled out.
- 09 and `4a-each-measure-from-a-cold-start`: there, how to empty the cache; here, which measures are comparable.
- 10 and `1b-shortest-run-same-price`, `4a-loads-between-nine-and-eleven`: a cost calculation and a separate warehouse are combined, and the larger size is the cheaper one.

## Doubts
- 04: that a smaller size makes a query spill is deduced from the advice to use a larger warehouse, which has more memory. The figures are invented.
- 07: `RESULT_SCAN` limited to the user who ran the query is in its documentation page, not in the chapter. It rules out a wrong option only. Reuse is never guaranteed, hence "can give".
- 10: the durations and the spilled volumes are invented. The credits per hour are the Gen1 rates, given in the stem.
- 01, 02: that the other panes and columns don't answer the need follows from their definitions.
- Rule 19: options reread without the stem by the writer only, no independent reader. The most exposed is 05 (`UNION ALL`).

## Documentation that contradicts itself
- Queues: "Using query insights" advises a larger warehouse or fewer concurrent queries for a query that waited too long. "Warehouse considerations" says that resizing can reduce queuing, but isn't intended for concurrency. No question of the quiz makes a larger size wrong because of a queue. The mock question `4a-two-notes-for-a-larger-size` does (one-second queries that wait at 9:00): still defensible with the second page, to be reread.

## Chapter and mock exam
No error found in the parts of the chapter compared with the pages, nor in the stems and options of the mock-exam questions of 4.1.1 to 4.1.5 (explanations not reread). Possible additions to the chapter: `RESULT_SCAN` serves only the user who ran the query, and `GET_QUERY_OPERATOR_STATS` needs `MONITOR` or `OPERATE` on the warehouse.

## Left out
`CURRENT_TIMESTAMP` and reuse, `MIN` and `MAX` from metadata, default generation of warehouses, query acceleration, adaptive warehouses, Optima, the pipe operator, prices.
