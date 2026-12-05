# QZ-saa-c03-45-cost-database-selection — report

Quiz: `content/saa-c03/quizzes/45-cost-database-selection.yaml` (10 questions, 7 single + 3 multi; positions 6–10: 2 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 4.3.9 (Q1), 4.3.13 (Q2), 4.3.5 (Q3, Q9), 4.3.11 (Q4), 4.3.1 (Q5, Q10), 4.3.2 (Q6), 4.3.7 (Q7), 4.3.12 (Q8). Mock-exam questions of these objectives were read; the quiz avoids their decisions (no cost category, RI size flexibility, RI utilization budget, anomaly detection, 10 KB RCU calculation, Aurora 0 ACU, Oracle/DMS, homogeneous MySQL, Neptune, Babelfish, PostGIS, reserved capacity on a steady table, Parquet, InfluxDB).

## Pages fetched (all facts checked on 2026-12-05)
- DynamoDB read and write operations (Query summed then rounded, BatchGetItem per-item rounding, transactional reads/writes x2).
- Savings Plans types; Savings Plans FAQ (Database Savings Plans: 1 year only, no upfront, up to 35 %, cannot be combined with RIs / DynamoDB reserved capacity on the same workload, covers Aurora Serverless and DynamoDB on-demand).
- Reserved DB instances for Amazon RDS; Amazon Aurora storage (I/O-Optimized 25 % rule); Activating user-defined cost allocation tags; Filtering the data that you want to view (Cost Explorer); DMS Schema Conversion; DMS ongoing replication (full load plus CDC); DynamoDB table classes; DynamoDB reserved capacity; Choosing an AWS database service (decision guide).

## Doubts / unverified
- Q2/Q4/Q1 cite the AWS decision guide; it does not describe Redshift as columnar nor compare MySQL and PostgreSQL (it confirms pgvector on RDS for PostgreSQL). The columnar and JSONB statements come from the chapter, not from a fetched page.
- Q8: the table-classes page confirms "storage is the dominant cost" but gives no price ratio; no figure is used.
- Q10: "a 3-year RI gives a larger discount than a 35 % Database Savings Plan" follows the chapter; the RDS RI page gives no percentage.

## Chapter issues (45-cost-database-selection)
- **Database Savings Plans row is too broad.** The Savings Plans FAQ limits them to generation 7 and newer instances, ElastiCache to Valkey only and Timestream to InfluxDB only; the Savings Plans types page says "latest provisioned instance generations". The chapter says "any engine, family, size" without this limit. The FAQ also says there is a single payment option (no upfront; advance pay exists in the billing console).
- **Aurora storage**: "six copies across three AZs" is not stated on the current Aurora storage page (it says copies across three AZs). Not wrong, unverified. The page also says that switching storage configuration on NVMe-based instances needs an engine restart (brief downtime); the chapter omits it.
- **Time series**: the decision guide now lists "Amazon Timestream for InfluxDB 3"; the chapter only says Timestream for InfluxDB (still right).
- **DMS Schema Conversion table**: the chapter gives SQL Server → Aurora MySQL as a heterogeneous example with DMS Schema Conversion; the conversion page's table marks SQL Server → Aurora MySQL / RDS for MySQL "No" in the generative-AI column. Worth rechecking that the pair itself is still supported.
- Mock questions read for these objectives: nothing found wrong against the fetched pages.
