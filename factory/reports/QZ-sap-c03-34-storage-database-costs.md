# QZ-sap-c03-34-storage-database-costs — quiz report (2026-12-05)

## Output
- `content/sap-c03/quizzes/34-storage-database-costs.yaml`: 10 questions (`sapc03-qz-34-01` to `-10`), English only.
- Objectives: 3.4.1 (q1, q6), 3.4.2 (q2, q7), 3.4.3 (q3, q8), 3.4.4 (q4, q9), 3.4.5 (q5, q10). Positions 6-10: 3 `multi` (q7, q9, q10), 2 `single`.
- `npx tsx factory/check-quiz.ts sap-c03 34-storage-database-costs` → 0 problem(s), 0 warning(s).

## Pages fetched (WebFetch)
How S3 Intelligent-Tiering works; Transitioning objects using Amazon S3 Lifecycle; EBS General Purpose SSD volumes; EBS Provisioned IOPS SSD volumes; Aurora Serverless auto-pause; Backup plan options and configuration (AWS Backup); Reserved DB instances for Amazon RDS (normalized units, Multi-AZ = twice Single-AZ); Contributor Insights; DLM custom snapshot policy (archiving, FSR billing per minute per snapshot per AZ); DLM FastRestoreRule API; CloudWatch cross-account observability.

## Not verified on a fetched page
- q5: custom metrics billed per metric; embedded metric format creates one metric per dimension value.
- q6: relative storage prices (Standard-IA > Glacier Instant Retrieval > Deep Archive) and Intelligent-Tiering monitoring charge per object.
- q9: volumes restored without FSR need block initialization for full performance.
- q10: Essentials log class fixed at creation and without metric filters (from the course report); metric streams billed per metric update.
- q3: Aurora stop/start (only used in a distractor).

## Chapter remarks
- AWS Backup cold storage: the page now lists more resource types (NAS file shares, SQL Server, Oracle, Linux and Windows servers) than the chapter (CloudFormation, DynamoDB, EBS, EFS, SAP HANA, Timestream, VMware): to update.
- S3 Lifecycle: the transition page does not state the minimum age before a transition to Standard-IA, so the chapter's "day 0 since July 2026" could not be confirmed here.
- Contributor Insights: the page says it is charged per matched log event; the chapter quotes "$0.50 per rule per month, first rule free" (pricing page, not re-fetched): check both parts appear.
- Aurora auto-pause: instances do not pause with RDS Proxy, open connections, Global Database primary writer or logical/binlog replication; the chapter could mention RDS Proxy as the classic trap.
