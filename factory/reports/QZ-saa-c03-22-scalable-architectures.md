# QZ-saa-c03-22-scalable-architectures

File: `content/saa-c03/quizzes/22-scalable-architectures.yaml` (10 questions; 8 single, 2 multi at positions 7 and 10). Check: `npx tsx factory/check-quiz.ts saa-c03 22-scalable-architectures` → **3 problem(s)**, 0 warning(s): objectives 2.1.12, 2.1.20, 2.1.22 not tested.

## Blocker: 13 objectives for 10 questions
The chapter's section markers list 13 objectives (2.1.3, 2.1.6, 2.1.7, 2.1.8, 2.1.12, 2.1.13, 2.1.14, 2.1.15, 2.1.18, 2.1.20, 2.1.21, 2.1.22, 2.1.23), and each quiz question carries one objective, so "every objective tested" can't be met with 10 questions. Left out the objectives most overlapped by others: 2.1.12 (serverless technologies; covered in substance by q9 on 2.1.21 and q10's Lambda distractor), 2.1.20 (when to use containers; covered by q7/q8 on 2.1.14/2.1.8), 2.1.22 (recommend compute/storage/network/database; covered by q1 on 2.1.13 and q10 on 2.1.23). Fix options: allow more than 10 questions, a secondary objective field, or fewer objectives in the chapter markers (needs a decision; chapters not edited).

## Verified (pages fetched 2026-12-05)
- Lambda quotas page: maximum timeout 1,800 seconds (30 minutes), 90 minutes for some Lambda Managed Instances invocations; 6 MB sync / 1 MB async payload. The chapter's 30-minute figure is correct on the current quotas page.
- DAX passes strongly consistent reads to DynamoDB and doesn't cache them.
- Kinesis on-demand mode (no capacity planning, up to 2x previous 30-day peak, switch twice per 24 hours).
- ECS cluster auto scaling (managed scaling, CapacityProviderReservation, PENDING tasks; don't add other policies on the ASG desired capacity).
- ECS `secrets` / `valueFrom` from Parameter Store, injected at container start; new deployment needed for changes.
- S3 presigned URL uploads; RDS read replicas (asynchronous, applications connect like to any DB instance); CloudFront edge caching; EBS; AWS Batch (EC2 Spot, Fargate, ECS Managed Instances).

## Not verified on a fetched page
- API Gateway 10 MB payload (q9, from the chapter); Global Accelerator never caches (q3); SQS standard queues don't keep order / no replay (q10).

## Notes
- The chapter says older pages and the FAQ still give 15 minutes for the Lambda timeout; not checked.
