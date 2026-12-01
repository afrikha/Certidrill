# QZ-gcp-cdl-22-data-products — report

File: `content/gcp-cdl/quizzes/22-data-products.yaml` (10 questions, en + fr). Check: 0 problem(s), 0 warning(s).

Objectives: 2.2.1 (q4, q5, q8), 2.2.2 (q1, q7), 2.2.3 (q3, q9), 2.2.4 (q2, q6, q10). Types: 8 single, 2 multi (q8, q10).

## Verified (docs fetched 2026-12-01)
- Storage classes: minimum durations 30/90/365 days, no retrieval fee or minimum for Standard, Standard suits data stored briefly.
- Autoclass: default terminal class Nearline; Coldline 90 days / Archive 365 days only with Archive as terminal class; objects under 128 KiB stay in Standard.
- Firestore with MongoDB compatibility: GA on 2025-08-26 (release notes); some related features (conversational analytics) still Preview, not used.
- Bigtable HBase client for Java supports HBase API 1.x and 2.x; DMS homogeneous/heterogeneous definitions; Cloud SQL engines MySQL, PostgreSQL, SQL Server.

## Doubts
- q1 (key-value): the Memorystore pages fetched don't use the term "key-value"; the explanation only says Memorystore (built on engines such as Redis) is typically used this way, as a cache. The chapter's "Memorystore (in-memory key-value)" is not stated on the docs page.
- Spanner's docs overview URL (`docs.cloud.google.com/spanner/docs/overview`) now redirects to the product page `cloud.google.com/spanner`, used as reference for q8.
- Chapter places Bigtable (from HBase) under "Refactor" (highest effort); the Bigtable HBase client allows a migration with few code changes. q6 asks only for the target database, not for the approach name, so it doesn't conflict; the chapter could nuance this.
- Oracle Database@Google Cloud: launch stage not shown on the overview page; not used in the quiz.
