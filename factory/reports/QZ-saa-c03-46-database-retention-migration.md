# QZ-saa-c03-46-database-retention-migration — report

Quiz: `content/saa-c03/quizzes/46-database-retention-migration.yaml` (10 questions, 7 single + 3 multi; positions 6–10: 3 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 4.3.8 (Q1, Q8), 4.3.3 (Q2, Q10), 4.3.10 (Q3, Q9), 4.3.6 (Q4, Q7), 4.3.4 (Q5), 4.3.14 (Q6). The mock-exam questions of these objectives were read; the quiz avoids their decisions (lazy loading + TTL, DAX hot keys, monthly AWS Backup plan, TTL + Streams archive, Data API, RDS Proxy for Lambda connection exhaustion alone, Aurora replica auto scaling, read replica for reporting, EBS snapshot archive, RDS PITR 30 days, cross-Region replica move, Aurora read replica migration).

## Pages fetched (2026-12-05)
Replication with Amazon Aurora; Amazon Aurora endpoint connections; Amazon Aurora storage; Caching strategies for Memcached (ElastiCache); ElastiCache FAQs; Point-in-time backups for DynamoDB; Exporting DB snapshot data to Amazon S3 for Amazon RDS; Working with AWS DMS Serverless; Creating tasks for ongoing replication using AWS DMS; Amazon RDS Proxy; Working with DB instance read replicas; Creating a read replica in a different AWS Region; AWS Backup feature availability.

## Doubts / unverified
- Q6: the DMS Serverless page fetched does not list the supported migration types; "full load plus CDC" with DMS Serverless is taken from general DMS knowledge and the chapter.
- Q7: the IAM permission name for proxy connections (rds-db:connect) is deliberately not written in the option; the RDS Proxy page confirms that IAM authentication can be enforced for clients.
- Q9: the 35-day maximum for AWS Backup continuous backups (option e explanation) comes from the chapter; the feature-availability page fetched only confirms continuous backup support for RDS and Aurora. The 90-day minimum in cold storage is not used.
- Q2 cites the Memcached version of the ElastiCache caching-strategies page (the strategies are engine-independent).

## Chapter issues (46-database-retention-migration)
- **DMS Serverless DCU range (1–384)**: not on the current "Working with AWS DMS Serverless" page (it gives no DCU figures); unverified.
- **AWS Backup cold storage**: the feature-availability table confirms cold storage for EBS, EFS, DynamoDB with advanced features (and Aurora DSQL), not for Aurora or RDS; it also marks standard DynamoDB (without advanced features) as not supported — the chapter says "DynamoDB with advanced features", correct. It also notes that AWS Backup does not support continuous backups/PITR for RDS Multi-AZ DB clusters; the chapter says continuous backups for "RDS, Aurora" without this exception.
- **Read replica quota (15)** and **Aurora six copies** are not on the pages fetched; not contradicted.
- **Aurora endpoints**: chapter's "reader endpoint spreads read-only connections" matches (AWS: connection-balancing among Aurora Replicas). Note that RDS Proxy also offers read-only endpoints for Aurora; the chapter does not say so.
- Mock questions read: nothing found wrong against the fetched pages.
