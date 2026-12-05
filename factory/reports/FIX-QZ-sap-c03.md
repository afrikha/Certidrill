# FIX-QZ-sap-c03 — report

Checks: `content:validate --cert sap-c03` → 0 problem(s), 0 warning(s); `check-cert.ts sap-c03` → 0 problems; `check-quiz.ts sap-c03` → 0 problems.

## Changed files

- `content/sap-c03/course/chapters/00-getting-started.{en,fr}.md` — Lambda timeout: on-demand Event Functions 30 min (sync, async, ESM) since 2026-11-19, Web Functions 15 min, Managed Instances async/ESM 90 min — https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
- `content/sap-c03/quizzes/11-event-driven-serverless.yaml` (Q9 option d), `quizzes/14-hybrid-integration.yaml` (Q5 option c), `quizzes/31-pricing-models.yaml` (Q6 explanation d) — 15 → 30 minutes — https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
- `course/chapters/12-containers-edge-tenancy.{en,fr}.md` — tenant isolation mode also unsupported with Lambda Managed Instances — https://docs.aws.amazon.com/lambda/latest/dg/tenant-isolation.html
- `course/chapters/13-ai-ml-integration.{en,fr}.md` — global CRIS: `bedrock:InferenceProfileArn` exception in Region-deny SCP — https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html
- `course/chapters/14-hybrid-integration.{en,fr}.md` — opt-in public DNS fallback (ADVANCED tier, NXDOMAIN only, not apex/wildcard/NODATA, forwarding rules win) — https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html
- `questions/architecture/sapc03-1c-dns-split-view-nxdomain.yaml` — explanations mention public DNS fallback; reference added (answer c unchanged) — same URL
- `course/chapters/15-network-architectures.{en,fr}.md` — HOME_NET default (firewall VPC CIDR) in central inspection VPC — https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html
- `course/chapters/16-data-storage-databases.{en,fr}.md` — Timestream for LiveAnalytics closed to new customers 2025-06-20 → Timestream for InfluxDB — https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html
- `course/chapters/21-identity-security.{en,fr}.md` — external access analyzers are Regional; DynamoDB streams, S3 directory buckets added — https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html
- `course/chapters/23-multi-account-governance.{en,fr}.md` — RAM invitation expiry (12 h most types, 7 days e.g. Aurora clusters, Capacity Reservations; subnets org-only); removed unconfirmed "AWS recommends CloudWatch" for CloudTrail Lake — https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html
- `course/chapters/24-compliance-architectures.{en,fr}.md` — residency row: replicas are not only "requested in the source Region"; KMS replica needs `kms:CreateKey` in the replica Region; block with ReplicateKey/MultiRegion denies — https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-auth.html
- `questions/security/sapc03-2c-kms-single-region-keys.yaml` — stem rewritten so the answer no longer depends on whether a Region-deny SCP blocks ReplicateKey (requirement: no multi-Region keys at all); explanations c and correct rewritten; reference added — same URL
- `course/chapters/31-pricing-models.{en,fr}.md` — Savings Plans open/group/level sharing, prioritized/restricted; Reserved tier counts `CacheWriteInputTokens`; Flex/Priority percentages removed (not on AWS page) — https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html, https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
- `course/chapters/32-data-transfer-costs.{en,fr}.md` — DynamoDB reserved capacity: reads, not replicated writes; origin failover OPTIONS only if cached — https://aws.amazon.com/dynamodb/pricing/on-demand/, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html
- `course/chapters/33-cost-allocation.{en,fr}.md` — customer managed monitor: one value for cost categories; budget action cross-account limits — https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html, https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html
- `course/chapters/34-storage-database-costs.{en,fr}.md` — Aurora auto-pause blockers (RDS Proxy, open connections, global primary, replication); AWS Backup cold storage newer types; Contributor Insights pricing wording without figures — https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html, https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
- `course/chapters/41-migration-strategies.{en,fr}.md` — DMS CDC start-point limits by source; bidirectional rules — https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
- `course/chapters/42-disaster-recovery.{en,fr}.md` — EKS one minor version at a time, rollback to previous minor within 7 days — https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
- `course/chapters/43-business-continuity.{en,fr}.md` — AZ Power Interruption: single-account, empty stop-condition placeholder; removed "autoshift five minutes in" (page text/JSON mismatch) — https://docs.aws.amazon.com/fis/latest/userguide/az-availability-scenario.html
- `course/chapters/51-infrastructure-as-code.{en,fr}.md` — UNION not supported for CreateStackInstances; StackSets global resource name collisions; L2 maps to one resource — https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html, https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-bestpractices.html
- `questions/operations/sapc03-5a-stackset-per-ou-defaults.yaml` — option d explanation: UNION not supported on create — same API URL
- `course/chapters/52-cicd-devsecops.{en,fr}.md` — ECR replication backfill; Lambda code signing applies to .zip Event Functions, not Web Functions — https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html, https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html (per QZ-52 report, not re-fetched)
- `course/chapters/53-observability.{en,fr}.md` — EstimatedTPMQuotaUsage is an approximation; max_tokens reservation first in the exam tip (quiz 53 Q6 now taught) — https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
- `course/chapters/54-operational-automation.{en,fr}.md` — org-wide patch policies only from the management account; stream on-failure destinations (metadata vs full record); simplified recovery excludes metal/instance store → CloudWatch recover action — https://docs.aws.amazon.com/systems-manager/latest/userguide/quick-setup-patch-manager.html, https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html

Several chapter facts come from pages the QZ quiz writers fetched on 2026-12-05 (as recorded in their reports); I did not fetch them again, to save the fetch budget. I fetched these again myself: Route 53 public DNS fallback, EBS Multi-Attach, the Timestream availability change, KMS multi-Region key permissions, the Audit Manager availability change, the EKS cluster update page, plus searches for post-quantum TLS and S3 day-0 transitions.

## Not confirmed / left as is

- io2 Multi-Attach: confirmed. The page lists io1, io2 and io2a; the chapter and the mock questions are correct.
- Audit Manager: confirmed. It is in maintenance mode and can't be set up in new accounts since April 30, 2026; the chapter is correct.
- Hybrid post-quantum TLS on ACM and Secrets Manager: confirmed by a Secrets Manager doc page and an AWS Security Blog post; the chapter is correct.
- S3 day-0 transitions to Standard-IA: confirmed (What's New, July 2026); the chapter is correct.
- EventBridge direct cross-account targets limited to the same Region (ch11, mock `sapc03-1a-direct-cross-account-sqs`): not re-checked. The mock's stem already says same Region, so its answer does not depend on it.
- DynamoDB global tables and Aurora global databases: it was not confirmed in which Region the replica-creation request is evaluated by an SCP. The chapter row no longer claims it.
- SDK retries (`AWS_NEW_RETRIES_2026` opt-in, DynamoDB 4 attempts): the docs are ambiguous; ch54 "default 3 attempts" was left as is.
- CloudFront certificate in us-east-1 vs ELB origin certificate in any Region (ch22): this gap is not tested, so nothing was added.
- RAM security groups shareable within the organization, Access Analyzer RDS snapshot types, Vault Lock nuances, IPv6 default rules: these are minor gaps that are not tested, so nothing was added.
- Bedrock AI budgets (ch33): GA status not verified, not added.
- RUM Core Web Vitals / Cognito claims (ch53), Contributor Insights exact prices, Incident Manager closure: not verified, left as is.
