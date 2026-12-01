# QZ-gcp-pdbe-24-cost-performance — report

File: `content/gcp-pdbe/quizzes/24-cost-performance.yaml` (10 questions, 8 single + 2 multi; objectives 2.4.1–2.4.5 each tested twice). `npx tsx factory/check-quiz.ts gcp-pdbe 24-cost-performance`: 0 problem(s), 0 warning(s).

## Chapter out of date or inconsistent (not edited)

- **Cloud SQL storage can be shrunk.** Chapter 24 says "storage can never be decreased" (automatic scaling table) and "Cloud SQL storage auto-increase can't shrink" (key points). "About storage shrink" (docs.cloud.google.com/sql/docs/mysql/about-storage-shrink) describes a manual storage shrink operation in every edition, with downtime and a restart. The same page says shrinking isn't supported on shared-core instances, read pools or cascading replicas. Chapter 11 and the mock question `gcppdbe-2c-sql-storage-shrink` already use storage shrink, so chapter 24 contradicts them. Suggested wording: "automatic increases are permanent; reducing capacity needs a manual storage shrink (downtime)". The quiz does not test this point.
- **Enterprise Plus resizing.** The chapter says a machine type change is "sub-second on Enterprise Plus". "About instance settings" only says that Enterprise Plus can "scale up vCPUs" with near-zero downtime. On that page, the sub-second figure applies to maintenance. For MySQL, it says a machine type change takes the instance offline for several minutes. Q3 uses only the Enterprise figure.
- **Spanner managed autoscaler.** The page also states that the minimum can't be lower than 10 % of the maximum (the same rule as 10×) and gives a smallest minimum of 1 node / 1,000 PU. The chapter doesn't mention the smallest minimum. Check it before you add it.

## Doubts and points not verified on a fetched page

- Q9 (Valkey): the replica facts were verified: 0–5 replicas per shard, read throughput at the cost of staleness, and `READONLY` in Cluster Mode Enabled. Two points weren't verified on a fetched page: that a key always lives in one hash slot, so on one shard, which is standard Valkey cluster behaviour, and whether adding replicas is online.
- Q8 (Data Boost): the overview page doesn't state the launch stage. Data Boost has been GA since 2023, according to public announcements. The release notes weren't fetched.
- Q6 assumes that raising the minimum to 30 nodes a few hours ahead is enough time. The chapter says Spanner capacity changes can take up to an hour.
