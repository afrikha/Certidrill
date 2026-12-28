# QZ-mla-c02-42-cost-performance — notes

`content/mla-c02/quizzes/42-cost-performance.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.2.1 (q1), 4.2.2 (q6), 4.2.3 (q2), 4.2.4 (q8), 4.2.5 (q3), 4.2.6 (q10), 4.2.7 (q4), 4.2.8 (q5), 4.2.9 (q7), 4.2.10 (q9). `multi`: q6 (two), q8 (three).

## Beyond the chapter

- q9 uses disk-based vector search (`on_disk`). The chapter only mentions quantized or binary vectors, so one line could be added to its vector storage row.
- OpenSearch Serverless now has **NextGen** collections (32x compression by default, no `engine` or `mode` parameter, scale to zero) next to **Classic** ones. The chapter doesn't make this distinction. q9 says "Classic" on purpose: on NextGen the `on_disk` parameter isn't used.

## Contradictions between AWS pages (no question depends on them)

- The number of Savings Plans types is three or four depending on the page (Database Savings Plans, not in the chapter).
- The supported compression levels for OpenSearch vectors differ between pages.

## Not verified on a fetched page

- q5: "more calls and a growing input per call mean more steps and a resent history" is reasoning from the metrics. No AWS page gives this exact diagnosis. The figures are invented.
- q7: the limit of the semantic cache to general questions is a design conclusion. The fetched pages describe similarity thresholds and caching in general.
- q9: that a halved maximum OCU would degrade searches is reasoning. The latency figure (P90 100–200 ms) comes from the cost optimization page of OpenSearch Service; the vector search page confirms disk-based search on Classic collections without a figure.
- q10: the amounts are invented. The exclusion of Fargate and EC2 from the SageMaker AI plan, and the rule that unused commitment isn't carried over, are on the pages cited.

## Chapter and mock exam

- No error found. Confirmed: Compute Optimizer gives idle recommendations only for SageMaker AI endpoints (no invocation for 14 days).
