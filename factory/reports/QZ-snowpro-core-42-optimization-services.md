# QZ-snowpro-core-42-optimization-services: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 5, 6, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives: 4.2.1 (04, 09), 4.2.2 (05), 4.2.3 (03, 08), 4.2.4 (01, 07), 4.2.5 (02, 06, 10). `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, read as Markdown with the default identity of curl, not with WebFetch. No refusal. No sample question opened. No SQL statement was run: there is no account.

## Close to other questions (compared by meaning)
- 02 and `3b-totals-with-the-latest-row`: a materialized view is current in both. There, choose the object; here, predict the result while the maintenance is late.
- 06 and `3b-fifteen-minutes-behind-the-sales`: a dynamic table for a join is one of the answers in both. Here Standard edition and a clustering key are added.
- 07 and `4b-three-clusters-and-a-factor`: same rule (limit for the whole warehouse). There, compute the credits; here, choose the factor for a total that includes the clusters.
- 10 and `4b-two-ways-to-pay-less-for-searches`, `1c-one-report-on-monday`: two of the three savings are tested there one by one. Here they are weighed against a bill.

## Doubts
- 05: that filters still skip some micro-partitions, and that the depth rises, is deduced from the pages on micro-partitions and reclustering. The stem says that each load covers all the values of the key.
- 07: the answer, 2, is our arithmetic from the documented rule and the Gen1 rates.
- 08: the page says to "consider" removing search optimization before a full reclustering. The comparison with the other plans is our reasoning.
- 09: the page says that the optimizer can use the view, not that it always does. The search optimization option names `EQUALITY`, because the recent secondary indexes also cover ranges.
- 10: the credits are invented. The stem gives no figure for the savings, only their order.
- Rule 19: options reread without the stem by the writer only, no independent reader. Weakest points: 08 (two plans are close to each other) and 10 (`f` is a known trap).

## Chapter and mock exam
- The chapter doesn't say that a change of key resumes a suspended Automatic Clustering (page "Automatic Clustering"). Worth adding. The explanation of 08 mentions it, but the answer doesn't depend on it.
- The chapter presents search optimization as useless for ranges over a large share of the table. This holds, but the search optimization pages now describe secondary indexes that help selective range queries. To check at the next revision.
- No error found in the mock-exam questions of 4.2.1 to 4.2.5 (stems, options and explanations read).

## Left out
Optima Clustering and its billing, `CLUSTER BY AUTO`, secondary indexes, query acceleration by default on Gen2 and multi-cluster warehouses, acceleration of `INSERT` and `COPY` (the page gives two versions), prices.

## Deviations
Pages read with curl instead of WebFetch. `AGENTS.md`, named by `CLAUDE.md`, doesn't exist at the root of the repository.
