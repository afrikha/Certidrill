# QZ-clf-c02-34-database-services

File: `content/clf-c02/quizzes/34-database-services.yaml` (10 questions; check-quiz: 0 problem(s), 0 warning(s)).

Pages fetched (2026-12-05): "What is Amazon Relational Database Service (Amazon RDS)?"; "What is Amazon Aurora?"; "Converting database schemas using DMS Schema Conversion"; "Choosing an AWS database service" (decision guide).

## Unverified facts
- q5: that AWS DMS handles homogeneous migrations (MySQL to Aurora MySQL) is from the chapter; the DMS pages fetched cover schema conversion only. Aurora page confirms MySQL code and tools work with Aurora.
- q8: AWS SCT being a locally installed application is not stated on a fetched page (the DMS Schema Conversion page only says it is the managed, web-based feature built on the SCT engine). DMS Serverless (distractor) from the existing mock-exam question, not refetched.
- q3: DAX described as an in-memory cache (chapter, not fetched).

## Chapter remarks (to review)
- ElastiCache: the decision guide now says ElastiCache can be "a durable in-memory primary store with durability enabled" (node-based cluster on Valkey 9.0 or later). The chapter's `Exam trap.` "A cache speeds up repeated reads; it is not the system of record" is now too absolute; suggest "a cache is not the system of record unless durability is enabled on a node-based Valkey cluster". The quiz avoids this point (q10 rejects ElastiCache for the catalog only because it is not MongoDB-compatible).
- Aurora: the overview no longer mentions the replication across three AZs (it points to the HA page). The chapter does not claim it, but mock question on Aurora three-AZ storage relies on a page not refetched here.
- Decision guide: Aurora Serverless v1 reached end of life on 31 March 2025; Aurora Serverless v2 is current. Mock question "Aurora PostgreSQL with Aurora serverless" should make sure it means v2 (the referenced page title is "Using Aurora serverless").
- DMS Schema Conversion supports Oracle, SQL Server, PostgreSQL, MySQL, Db2 (LUW and z/OS) and SAP ASE sources; Db2 for z/OS paths are API/CLI only. Chapter is consistent.
- No mock-exam question found wrong.
