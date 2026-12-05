# QZ-dop-c02-35-automated-recovery — report

File: `content/dop-c02/quizzes/35-automated-recovery.yaml` (10 questions; multi at positions 6, 8, 9 and 10 (choose two); objectives 3.3.1 (Q1, Q7), 3.3.2 (Q3), 3.3.3 (Q9), 3.3.4 (Q5, Q10), 3.3.5 (Q4, Q6), 3.3.6 (Q2, Q8)). Check: `npx tsx factory/check-quiz.ts dop-c02 35-automated-recovery` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

DR whitepaper "Disaster recovery options in the cloud"; AWS Elastic Disaster Recovery overview; AWS Backup "Backup and tag copy"; RDS cross-Region automated backup replication; Aurora high availability (promotion tiers); Aurora Global Database switchover/failover; S3 replication of encrypted objects; ARC routing control and zonal autoshift; EC2 Auto Scaling health check grace period; ALB target group health checks and target group attributes.

## Doubts and unverified facts

- Q3: neither fetched DRS page gives numeric RPO/RTO (the chapter's "RPO of seconds, RTO of minutes" is not confirmed today); the stem uses qualitative wording ("very little data loss", "within minutes"). The DRS page doesn't state whether the service is open to new customers; no closure is listed in the profile.
- Q4: the RDS page says replication copies "all snapshots and transaction logs" and links "Restoring to a specified time from a replicated backup", but doesn't spell out that the restore happens in the destination Region (standard behaviour). Engines listed for "Multi-AZ DB instance deployments", hence the Multi-AZ DB instance in the stem.
- Q7: the routing control page confirms on-off switches, routing control health checks on Route 53 failover records, and clusters as "a data plane of endpoints in five AWS Regions"; "use during control plane impairment" is from the DR whitepaper's data plane guidance, not from the ARC page.
- Q10: the zonal autoshift page confirms weekly required practice runs (about 30 minutes) and the pre-scaling recommendation; it doesn't list supported resources (it refers to Elastic Load Balancing zonal shift), so the stem names only the load balancer. Outcome and blocking alarms were not mentioned on the fetched page and are not used.
- Q8: the deregistration delay valid range was not on the fetched page; 90 seconds is well inside the usual range.

## Chapter remarks (not edited)

- Section "AWS Backup and the four recovery strategies": "AWS describes RPOs of seconds and RTOs of minutes" for DRS could not be confirmed on the two pages fetched (DRS overview, DR whitepaper); the whitepaper classifies DRS as a pilot light implementation, worth stating.
- Section "Cross-Region backup and recovery": correct that continuous backups become snapshots when copied (confirmed). Worth adding the RDS alternative: cross-Region automated backup replication keeps point-in-time restore in the destination Region.
- Section "Cross-Region backup and recovery", S3 replication: the replica KMS key must be in the destination bucket's Region and the role needs kms:Decrypt (source) and kms:Encrypt (destination); PutBucketReplication doesn't validate the key (invalid key = silent failure). Useful precision.
- Section "Testing failover": promotion tiers are named; the rule "tier 0 is the highest priority, largest instance wins within a tier" could be stated.
- Section "Recovery procedures": the switchover requirement that a headless secondary needs a DB instance added first is not in the chapter.
- Section "Configuring a load balancer to recover from backend failure": grace period defaults (300 console / 0 CLI) and fail open confirmed on the fetched pages.
- Mock-exam questions of 3.3.1–3.3.6 read: none found wrong or out of date.
