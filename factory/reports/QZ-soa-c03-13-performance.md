# QZ-soa-c03-13-performance — report

Quiz: `content/soa-c03/quizzes/13-performance.yaml` (10 questions; objectives 1.3.1 ×1, 1.3.2 ×2, 1.3.3 ×2, 1.3.4 ×1, 1.3.5 ×2, 1.3.6 ×2; multi at positions 8, 9, 10). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-05: Compute Optimizer metrics and EC2 instance metrics, EBS Elastic Volumes (modify page and requirements), EBS General Purpose SSD, EBS requesting modifications, placement strategies, S3 multipart upload overview, S3 abort-incomplete-MPU lifecycle, S3 Transfer Acceleration, RDS Proxy, FSx for NetApp ONTAP FAQs, EC2 security group connection tracking.

## Chapter issues (chapter not edited)

1. **Compute Optimizer memory.** The chapter says memory "is analyzed only on instances that run the CloudWatch agent". The EC2 instance metrics page also accepts memory from external observability products (Datadog, Dynatrace, Instana, New Relic) through external metrics ingestion. On Windows, the main metric is `Available MBytes`, ahead of `Memory % Committed Bytes In Use`. The agent metric must keep the `InstanceId` dimension.
2. **Partition placement groups.** The AWS page names HDFS, HBase and Cassandra; the chapter adds Kafka, which the page doesn't mention (harmless but unsourced).
3. **Transfer Acceleration Regions.** The page says it is supported only for buckets in 15 listed Regions (eu-west-1 is one). The chapter doesn't mention this restriction.
4. **RDS Proxy.** The page now mentions end-to-end IAM authentication. It also says enabling IAM authentication on the DB instance doesn't make proxy clients use IAM (quiz Q9). The chapter's RDS Proxy bullets could add both.
5. **Connection tracking.** The fetched page lists the automatically tracked connections: NLB, NAT gateway, egress-only internet gateway, Global Accelerator, Network Firewall, PrivateLink, Lambda, DynamoDB gateway endpoints. It also documents untracked flows and configurable idle timeouts (60-second UDP stream timeout for high-UDP workloads). The chapter mentions only the `conntrack_allowance_exceeded` counter; quiz Q10 relies on the page.

## Facts not verified on a fetched page

- Q7: "gp3 at 8,000 IOPS costs less than io1 at 20,000 IOPS" (pricing). This is general knowledge and the chapter's "usually cheaper"; I didn't fetch a pricing page. The st1 description in the distractor explanation is general knowledge.
- Q6: EFS being NFS-only and FSx for Lustre being Linux/HPC-oriented (distractor explanations) come from the chapter's table, not from a page fetched for this quiz.
- Q2: sc1 being a cold HDD type is general knowledge.

## Doubts

- Q10 assumes the default UDP stream timeout is above 60 seconds, so lowering it to 60 shortens tracking. The page recommends 60 seconds for high-UDP workloads but doesn't give the default.
