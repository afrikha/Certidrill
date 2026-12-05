# QZ-dea-c01-24-data-modeling — report

File: `content/dea-c01/quizzes/24-data-modeling.yaml` (10 questions, 8 single + 2 multi at positions 7 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
Distribution styles (Redshift); Local secondary indexes; Using Global Secondary Indexes in DynamoDB; Best practices design patterns: optimizing Amazon S3 performance; Data lineage in Amazon SageMaker Unified Studio; AWS Glue Schema registry; Converting database schemas using DMS Schema Conversion; Working with Amazon S3 Tables and table buckets; Optimize data (Athena); How Amazon Bedrock knowledge bases work; Prerequisites for using a vector store you created for a knowledge base; Using Aurora PostgreSQL as a Knowledge Base for Amazon Bedrock.

## Chapter out of date / to correct (not edited)
- **S3 request rates** (section "Indexing, partitioning and compression"): the chapter says "at least 3,500 write and 5,500 read requests per second per prefix". The current S3 page says "at least 3,500 PUT/COPY/POST/DELETE or **11,000** GET/HEAD requests per second per partitioned prefix" (quoted verbatim on 2026-12-05). No mock-exam question uses the 5,500 figure (grep).
- **DISTSTYLE ALL** (section "Designing Amazon Redshift schemas"): the chapter recommends ALL for "small, slowly changing dimensions". The Redshift page adds that there is no significant benefit in defining *small* dimension tables as ALL (redistribution is cheap) and that AUTO already assigns ALL to small tables at first. Suggest rewording to "slow-moving dimensions joined to large tables; AUTO already uses ALL for small tables". Q1 tests only the documented definition (full copy, slow-moving tables).
- **DMS Schema Conversion paths**: the chapter's list matches the current table (Oracle to Redshift supported, without generative AI). The current table also lists PostgreSQL to MySQL, MySQL to PostgreSQL and Db2 for z/OS to RDS for Db2, which the chapter omits.

## Doubts / unverified
- Q3: the GSI page says GSIs support eventually consistent reads; it does not literally say "strongly consistent reads are not supported" (the chapter does). The LSI page states that LSIs are created with the table.
- Q5 option b relies on the profile's note that CloudTrail Lake closed to new customers on May 31, 2026 (not refetched).
- Q10: the HNSW-versus-IVF trade-off (training step, recall) comes from the chapter; the fetched Bedrock and Aurora pages only state that the HNSW index with `vector_cosine_ops` is required and that Titan V2 uses 1,024, 512 or 256 dimensions.
- No mock-exam question found wrong or out of date for 2.4.x.
