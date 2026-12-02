# QZ-gcp-pde-41-visualization-bi — notes

`content/gcp-pde/quizzes/41-visualization-bi.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.1.1 (q1, q5), 4.1.2 (q3), 4.1.3 (q2, q7), 4.1.4 (q4, q8, q9), 4.1.5 (q6, q10). Types: 8 single, 2 multi (q8, q10, choose two). There is no scoring NOTE because the blueprint scores `multi` all or nothing.

## New decisions (not used by the 37 mock questions of these objectives)

- ODBC versus JDBC for a non-Java tool (q1).
- Cached results aren't charged (q2).
- A precalculated column in the Dataform workflow versus a shared calculated field, LookML or a logical view (q3).
- `ORDER BY` plus `LIMIT` for `Resources exceeded` (q4).
- Job User on the billing project in a cross-project setup (q5).
- Hash (SHA-256) versus Random hash for joins across queries (q6).
- BI Engine preferred tables must list the materialized view *and* its base table (q7).
- A JavaScript UDF replaced by SQL, plus `APPROX_COUNT_DISTINCT` (q8).
- `NTILE` replaced by `APPROX_QUANTILES` (q9).
- SDP deterministic encryption with a KMS-wrapped key, plus KMS access restricted to the re-identifiers (q10).

## Chapter vs current docs (fix in the chapter, not done here)

- **Query result cache** (chapter: "per user and query text"): "Use cached query results" adds cross-user caching on Enterprise and Enterprise Plus editions, and says the cache is best-effort. It also lists cases the chapter omits: tables with row-level security aren't cached, and column-level security may prevent caching. Recent streaming inserts and external sources other than Cloud Storage also disable it.
- **Masking**:
  - "Introduction to data masking" says Random hash is salted per query. Joins with it work only within one query, and only when the policies are in the same project.
  - Random hash works only with data policies set directly on columns, not with policy tags. The chapter lists the rule without this restriction.
  - The precedence order in the chapter matches the page.
  - The role is named "Data Catalog Fine-Grained Reader" on the page; the chapter says "Fine-Grained Reader".
- **Materialized views**: "Introduction to materialized views" doesn't state that non-incremental views *require* `max_staleness`, which the chapter says; I didn't verify this (it may be on "Create materialized views"). The page also says that referencing logical views is in **Preview**: the chapter's "cannot be built … on a logical view" is right for GA, but the Preview should be mentioned. External tables are excluded *except BigLake tables*, which matches the chapter's "most external tables".
- **Drivers**: "Use the Simba ODBC and JDBC drivers for BigQuery" says these drivers are developed by insightsoftware, and that Google-developed JDBC/ODBC drivers also exist. The chapter's "Google-provided JDBC and ODBC drivers" is broadly right. Reading through the Storage Read API ("High-Throughput API") needs `roles/bigquery.readSessionUser`, as the chapter says.
- **BI Engine**: the unsupported list (BigLake/external tables, JavaScript UDFs, remote functions, row-level security, JSON) and the join limits (up to 4 dimensions, each under 5 million rows, 5 GiB unpartitioned / 1 GiB per referenced partition) match the chapter.

## Doubts / not verified on a fetched page

- q5: the access-control page says that Job User runs jobs "within the project" and can only be granted on projects, folders or organizations. It doesn't state literally that a query needs `bigquery.jobs.create` on the project that runs it. The stem gives the error message explicitly.
- q8: "Best practices for functions" doesn't quantify the error of `APPROX_COUNT_DISTINCT`, so the stem says only that approximate counts are acceptable.
- q9: the page presents `APPROX_QUANTILES` as the alternative to `NTILE` that avoids `Resources exceeded`. Assigning each row to a band from the boundaries is standard SQL, not described on the page.
- q6: the Email mask distractor relies on "redacts the user name" (the domain is kept), which makes joins ambiguous.
- No Preview or deprecated feature is a correct answer.
