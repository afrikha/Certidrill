# QZ-clf-c02-22-security-governance-compliance — report

File: `content/clf-c02/quizzes/22-security-governance-compliance.yaml` (10 questions, 7 single, 3 multi at positions 7, 8, 10, q10 is "Choose three"). Check: `npx tsx factory/check-quiz.ts clf-c02 22-security-governance-compliance` → 0 problem(s), 0 warning(s); `content:validate --quizzes` → 0 problem(s).

Objectives: 2.2.1 (q5), 2.2.2 (q9), 2.2.3 (q6), 2.2.4 (q2), 2.2.5 (q3), 2.2.6 (q8), 2.2.7 (q1, q7), 2.2.8 (q4), 2.2.9 (q10).

## Pages fetched (2026-12-05)

Setting default server-side encryption behavior for Amazon S3 buckets; What is Amazon Inspector?; What is Amazon GuardDuty?; Access logs for your Application Load Balancer; Refine permissions in AWS using last accessed information; Logging data events (CloudTrail); Logging AWS KMS API calls with AWS CloudTrail; DynamoDB encryption at rest; Enable Amazon EBS encryption by default; Encrypt log data in CloudWatch Logs using AWS KMS; What is AWS Artifact?; Shared Responsibility Model; Data Privacy FAQ.

## Doubts and unverified facts

- q10: the EBS page describes encryption by default as a per-Region setting that you enable. It does not state in one sentence that the setting is off in a new account. The question relies on this, as the mock question `clfc02-2b-svc-ebs-encryption-default` does. The CloudWatch Logs claim is not among q10's references (limit of two): it comes from "Encrypt log data in CloudWatch Logs using AWS KMS" ("Log group data is always encrypted").
- q7: no AWS Certificate Manager page was fetched (fetch budget). The ACM option uses the chapter's facts (ACM certificates on load balancers, automatic renewal). The references cover S3 encryption and KMS.
- q2: the Artifact page describes agreement management but does not name the BAA, so the stem says "an agreement with AWS".
- The Artifact page now also lists an "Assurance Assistant" (AI answers to compliance questions) and accreditation certifications. The chapter doesn't mention them. They're not needed for the exam guide, but they're worth a line if the chapter is revised.
- q6: the CloudTrail data events page says trails do not log data events by default. It doesn't say whether event history shows data events, so the stem talks about the trail's logs.

## Chapter and mock exam

- I found nothing wrong in the chapter against the pages fetched.
- With more than 60 mock questions, the basic stems (Artifact = reports, Region = residency, Inspector = CVE on EC2/ECR) are all taken. The quiz uses other angles: Artifact agreements for one account, AWS not moving data out of the chosen Region, CloudTrail data events, last accessed information vs credential report, a KMS key-usage audit trail, and encryption defaults across S3, DynamoDB, CloudWatch Logs and EBS.
