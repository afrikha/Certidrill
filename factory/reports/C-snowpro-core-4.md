# C-snowpro-core-4: report

Chapters written, English only: `42-optimization-services` (4.2.1 to 4.2.5), `43-querying-transformation` (4.3.1 to 4.3.7), `51-data-protection` (5.1.1 to 5.1.5), `52-sharing-listings` (5.2.1 to 5.2.6). About 2,000 to 2,200 words each.

Checks: `check-cert.ts` 0 problem, `content:validate --course` 0 problem on these chapters, `dups.py` 0 questions (the question folder did not exist when the chapters were written, so no stem could be read). Comparison with the pages opened: no shared run of 9 words or more left.

Sources: `docs.snowflake.com` only, with the default identity of curl. No refusal. No practice test, sample question or official exam guide opened.

## Doubts for the reviewer

1. **Secure functions in a share.** `grant-privilege-share` says that only secure UDFs can be shared. `data-sharing-intro` and `data-sharing-provider` say that non-secure UDFs are accepted with `SECURE_OBJECTS_ONLY = FALSE`. The chapter states that rule for views only. Avoid a question that rests on non-secure functions.
2. **Query acceleration.** The page says that the service is on by default for Gen2 and multi-cluster warehouses. This is recent, so the chapter does not mention it. The page also gives two versions of the eligible statements (with or without `INSERT` and `COPY`): the chapter keeps only scans.
3. **Optima Clustering** (September 2026) and `CLUSTER BY AUTO` (December 2026) are newer than the exam: left out. Costs of Automatic Clustering are described in terms that hold for both versions. The advice on low cardinality is less strict with Optima Clustering.
4. **`SAMPLE ... SEED`.** The syntax gives `SEED` with `SYSTEM` or `BLOCK` only. The chapter shows only that form.
5. **Internal stages in a clone.** The Time Travel page presents them as not cloned, the cloning page documents `INCLUDE INTERNAL STAGES`. The chapter gives both: no by default, yes with the option.
6. **Refresh of directory tables.** The chapter says "by hand" for internal stages, and cloud notifications for external ones.
7. **Backups** (generally available since December 2025). The exclusion of transient tables comes from a 2026 behavior change.
8. **Clean room editions.** Enterprise for data providers, Standard for owners and analysis runners, from the clean room pages. The edition matrix is harder to read (unresolved variables in the text version). The pages describe the Collaboration architecture. Free-form SQL is possible if the data provider allows it, hence "mainly" for templates.
9. **Resharing.** A consumer can now reshare a direct share inside its own organization, through a secure view. One page still says that resharing is impossible. Left out of the chapter: avoid as a question.
10. **Budgets** are cited once in 42 as a way to follow serverless spending. They were not checked here: chapter `23-cost-monitoring` covers them.
11. **`PERCENTILE_CONT`** and the general facts about `RANK` ties are standard SQL. The `RANK` and `DENSE_RANK` pages were opened, the `PERCENTILE_CONT` page was not.

## Deviations

- No `.fr.md` file (`BRIEF-EN-ONLY.md`).
- Prices, region lists, Gen2 defaults and preview features left out on purpose.
- Restricted caller's rights, higher-order functions, dynamic SQL details, data exchanges, open data sharing: not covered, or only named, for lack of room.

## Pages opened to recommend (rule 15)

42-optimization-services | Clustering Keys & Clustered Tables | https://docs.snowflake.com/en/user-guide/tables-clustering-keys
42-optimization-services | Search optimization service | https://docs.snowflake.com/en/user-guide/search-optimization-service
42-optimization-services | Using the Query Acceleration Service (QAS) | https://docs.snowflake.com/en/user-guide/query-acceleration-service
42-optimization-services | Working with Materialized Views | https://docs.snowflake.com/en/user-guide/views-materialized
43-querying-transformation | Querying Semi-structured Data | https://docs.snowflake.com/en/user-guide/querying-semistructured
43-querying-transformation | Transactions | https://docs.snowflake.com/en/sql-reference/transactions
43-querying-transformation | Choosing whether to write a stored procedure or a user-defined function | https://docs.snowflake.com/en/developer-guide/stored-procedures-vs-udfs
43-querying-transformation | Introduction to unstructured data | https://docs.snowflake.com/en/user-guide/unstructured-intro
51-data-protection | Understanding & using Time Travel | https://docs.snowflake.com/en/user-guide/data-time-travel
51-data-protection | Cloning considerations | https://docs.snowflake.com/en/user-guide/object-clone
51-data-protection | Backups for disaster recovery and immutable storage | https://docs.snowflake.com/en/user-guide/backups
51-data-protection | Introduction to replication and failover across multiple accounts | https://docs.snowflake.com/en/user-guide/account-replication-intro
52-sharing-listings | About Secure Data Sharing | https://docs.snowflake.com/en/user-guide/data-sharing-intro
52-sharing-listings | Create and manage reader accounts | https://docs.snowflake.com/en/user-guide/data-sharing-reader-create
52-sharing-listings | Auto-fulfillment for listings | https://docs.snowflake.com/en/collaboration/provider-listings-auto-fulfillment
52-sharing-listings | Overview of Snowflake Data Clean Rooms | https://docs.snowflake.com/en/user-guide/cleanrooms/overview
