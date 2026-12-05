# QZ-saa-c03-41-cost-storage-services — report

Quiz: `content/saa-c03/quizzes/41-cost-storage-services.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

The chapter has 12 objectives. Under the coordinator's updated rule, the 10 questions test 10 different ones: 4.1.11, 4.1.2, 4.1.6, 4.1.13, 4.1.12, 4.1.21, 4.1.3, 4.1.14, 4.1.8, 4.1.15. Not tested: 4.1.4 and 4.1.18, which the mock bank already covers well (3 and 2 questions). Multi at positions 7 and 9.

## Pages fetched (2026-12-05)
EBS pricing; Aurora storage; Cost Categories (awsaccountbilling); EBS volume types; extending the file system after a resize; Firehose FAQ; DataSync S3 location; FSx for Windows storage management and FAQ; Cost Anomaly Detection; Budgets overview; Direct Connect what-is; DataSync what-is; S3 File Gateway what-is; RDS storage autoscaling; Data Transfer Terminal what-is.

## Chapter issues
- **EBS billing**: the EBS pricing page names new volume types **gp3a and io2a, which bill for stored data** rather than provisioned capacity. The chapter's "EBS bills per GB-month provisioned" and its exam trap need an exception note. q1 names gp3 explicitly.
- **AWS Data Transfer Terminal** is "currently available only to AWS Enterprise Support customers" (others must contact AWS Support), and facility locations are given only after a reservation. The chapter (sections hybrid-transfer and key points) and chapter 36 present it as the general physical-transfer answer without this condition. No quiz question makes it the correct answer.
- Cost Categories: the rules apply from the start of the current month (not retroactively over 12 months), and changes take up to 24 hours to process. The supported dimensions also include Region, Usage Type, Charge type and Billing Entity. The chapter is not wrong, only brief.
- AWS Budgets now also offers **AI cost budgets** (Amazon Bedrock, Kiro, AWS Quick); per-user AI budgets are in preview. The chapter does not mention them.
- Cost Anomaly Detection: new service subscriptions need 10 days of history, detection can lag up to 24 hours, and it is not available for bill source accounts with billing transfer. The chapter's "daily and weekly email summaries" was not confirmed on the fetched page (it says "aggregated reports").
- RDS storage autoscaling: the fetched page matches the chapter. It also warns that autoscaling cannot fully prevent storage-full states during large loads, which q10 uses. Also from the page: the threshold must be ≥ 10 % above allocated storage (26 % recommended), and shrinking requires blue/green or a new instance.

## Doubts
- q6: HDD support per FSx for Windows deployment type (Single-AZ 1/2, Multi-AZ) could not be verified, so the question avoids the deployment type and tests only HDD vs SSD.
- q8: Direct Connect "consistent performance" is not stated on the fetched page (it says the connection bypasses internet service providers). The rationale rests on the dedicated path and the port-hour billing (inbound transfer is not charged).
- q5: S3 request pricing was not fetched. The 128 KB minimum billable size of Standard-IA comes from the DataSync S3 page.
