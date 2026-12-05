# QZ-dop-c02-32-multi-az-multi-region — report

File: `content/dop-c02/quizzes/32-multi-az-multi-region.yaml` (10 questions; multi at positions 6 and 8, both choose two; objectives 3.1.1, 3.1.3, 3.1.7, 3.1.9 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 32-multi-az-multi-region` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

RDS Multi-AZ DB instance deployments; Failing over a Multi-AZ DB instance (DNS change, 60–120 s, JVM TTL ≤ 60 s); High availability for Amazon Aurora (priorities 0–15, size tie-break); S3 "Replicating objects within and across Regions"; "What does Amazon S3 replicate?"; Copy an Amazon EC2 AMI; How AWS Global Accelerator works; CloudFront origin failover; How DynamoDB global tables work (MREC/MRSC); Routing control in ARC.

## Chapter out of date or imprecise (not edited)

- DynamoDB MRSC: the global tables page now says an MRSC table "can include replicas from any combination of three of these Regions, including Regions on different continents". The chapter doesn't claim a Region-set restriction, so it is fine; worth knowing if older material says MRSC Regions must be in one geography.
- The chapter's "MRSC same account only" wasn't confirmed on the page fetched (not used in the quiz).
- S3 "Replicating objects" page calls the replication of existing objects "on-demand replication" (Batch Replication); the chapter's wording "Batch Replication" matches the other S3 page.

## Doubts and unverified facts

- Q10: the routing control page says each ARC cluster is a data plane of endpoints in five Regions and that traffic moves through routing control health checks on DNS failover records. That editing Route 53 records or health checks and changing a Global Accelerator traffic dial are control plane operations (Global Accelerator's API being homed in one Region) is standard AWS guidance but not quoted from a fetched page. The page states no closure of routing control to new customers.
- Q4: the Global Accelerator page says new connections go to another healthy endpoint at once; that this avoids client DNS caching is a consequence of the static anycast IPs, not a quoted sentence. The CloudFront distractor rests only on origin failover applying to GET, HEAD and OPTIONS (CloudFront also offers Anycast static IPs, so the explanation avoids an IP-based argument).
- Q3: the AMI page says AMIs are Region-specific and must be copied; that sharing an AMI doesn't cross Regions is from memory.
- Q6: relies on the pipeline re-uploading the whole site, so live replication covers every page without Batch Replication.

## Mock-exam questions read (3.1.1, 3.1.3, 3.1.7, 3.1.9)

20 questions, plus related ones of other objectives (Aurora switchover drill 3.3.4, CloudFront origin failover test 3.3.4, S3 RTC and Batch Replication 3.3.5, ECR replication 3.2.8, Secrets Manager replica 6.1.7), which the quiz avoids. None found wrong.
