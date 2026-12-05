# FIX-QZ-saa-c03

Checks: `content:validate --cert saa-c03` → 0 problem(s), 0 warning(s); `check-cert saa-c03` → 0 problems; `check-quiz saa-c03` → 0 problems. No mock-exam question or quiz file needed a change (no item asserts 15 minutes as the Lambda maximum; the 15-minute Lambda options are distractors rejected for other reasons).

## Changed files (EN and FR each)

- `content/saa-c03/course/chapters/22-scalable-architectures.{en,fr}.md`: Lambda maximum timeout = settled fact (Event Functions 30 min since 2026-11-19; Web Functions 15 min; Managed Instances 30 min sync, 90 min async/ESM) instead of "older pages and FAQ say 15 minutes". https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html , https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/
- `content/saa-c03/course/chapters/32-elastic-compute.{en,fr}.md`: same Lambda timeout fix. Same sources.
- `content/saa-c03/course/chapters/37-data-lakes-analytics.{en,fr}.md`: same Lambda timeout fix. Same sources.
- `content/saa-c03/course/chapters/43-cost-compute-purchasing.{en,fr}.md`: same Lambda timeout fix; CloudFront Functions trap reworded (one network call per invocation to an origin of the same distribution; Lambda@Edge for any other destination). https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
- `content/saa-c03/course/chapters/12-secure-workloads.{en,fr}.md`: DX backup row now teaches transit gateway route priority (static > Direct Connect gateway > VPN-propagated), on which quiz 12 q10 relies. https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
- `content/saa-c03/course/chapters/31-storage-performance.{en,fr}.md`: S3 request rate 3,500 writes or 11,000 GET/HEAD per partitioned prefix (was 5,500), "no limit on prefixes" and the 55,000 example removed, `/` not special. https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
- `content/saa-c03/course/chapters/33-database-selection.{en,fr}.md`: MemoryDB row notes ElastiCache for Valkey 9.0+ (cluster mode enabled) durability. https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html
- `content/saa-c03/course/chapters/34-database-scaling.{en,fr}.md`: same Valkey 9.0 note; MRSC = exactly three Regions (3 replicas or 2 + witness), RPO 0, no TTL/transactions/LSI; RDS for Oracle replica can switch mounted ↔ read-only (supports quiz 34 q4, now confirmed). https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/multi-region-strong-consistency-gt.html , https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.changing-replica-mode.html
- `content/saa-c03/course/chapters/35-network-performance.{en,fr}.md`: 5 Gbps Large Bandwidth Tunnel only on transit gateway or Cloud WAN attachments. https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html
- `content/saa-c03/course/chapters/36-data-ingestion.{en,fr}.md`: Firehose record 1,024 KB (Direct PUT / Kinesis Data Streams), 10 MB from MSK (was 1,000 KB). https://aws.amazon.com/firehose/faqs/
- `content/saa-c03/course/chapters/41-cost-storage-services.{en,fr}.md`: EBS billing exception, gp3a and io2a bill for stored data (table, trap, key point). https://aws.amazon.com/ebs/pricing/
- `content/saa-c03/course/chapters/42-storage-tiering-lifecycle.{en,fr}.md`: `ExpiredObjectDeleteMarker` can't be set with `Days` in the same rule; with `Days` S3 cleans expired delete markers automatically (quiz 42 q8 relies on it). https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html
- `content/saa-c03/course/chapters/45-cost-database-selection.{en,fr}.md`: Database Savings Plans limited to generation 7+ instances, ElastiCache Valkey only, Timestream InfluxDB only. https://aws.amazon.com/savingsplans/faq/

## Confirmed, no change needed

- SCP Allow statements accept `Condition` but only `"Resource": "*"`: chapter 11 is correct. https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_syntax.html
- S3 Lifecycle day-0 transition to Standard-IA / One Zone-IA (chapter 42, July 2026): https://aws.amazon.com/about-aws/whats-new/2026/07/s3-removes-30-day-transitions-standard-ia-one-zone-ia/
- Regional NAT gateway launched (Nov 2025): https://aws.amazon.com/about-aws/whats-new/2025/11/aws-nat-gateway-regional-availability
- Quiz 13 q9 (imported key material: on-demand rotation only) is supported by the chapter's rotation table.

## Not confirmed / left as is

- AWS Data Transfer Terminal "Enterprise Support customers only" (chapters 36, 41): the FAQ fetched states no such restriction; the user guide page returned only metadata. Left as is.
- Chapter 47 CloudFront always-free tier (1 TB / 10M requests) and price-class Region lists: pricing page now shows flat-rate plans; not verified, left.
- Chapter 37 / profile "Amazon Quick" vs "AWS Quick" naming (bank uses "AWS Quick Sight"): cross-certification naming decision, left.
- CloudFront VPC origins GA status (chapter 12): not re-checked, left.
- Chapter 36 Volume Gateway "EBS snapshots" vs "snapshots to S3": wording only, left.
- Chapter 46: AWS Backup continuous backups not supported for RDS Multi-AZ DB clusters (omission); DMS Serverless DCU range 1–384; Aurora "six copies"; read replica quota 15: not verified, left.
- Chapter 45 DMS Schema Conversion SQL Server → Aurora MySQL pair; chapter 48 tag activation "management account only" and timing: not verified, left.
- Minor gaps not added (no quiz or mock relies on them): io2a / io2 naming in chapter 31, WAF resource list additions, MACsec partner interconnects and must/should_encrypt, Budgets AI cost budgets, Cost Categories details, target tracking high-resolution metric, ECS Managed Instances for GPUs.
- Chapters 22, 23, 41: more than 10 objectives for 10 quiz questions (coordinator rule), unchanged.
