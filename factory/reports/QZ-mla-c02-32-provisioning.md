# QZ-mla-c02-32-provisioning — notes

`content/mla-c02/quizzes/32-provisioning.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 3.2.1 (q8), 3.2.2 (q5), 3.2.3 (q1), 3.2.4 (q7), 3.2.5 (q6), 3.2.6 (q3), 3.2.7 (q9), 3.2.9 (q2), 3.2.10 (q4), 3.2.11 (q10). Positions 6–10: single ×3, multi ×2 (q7, q9).
**3.2.8 isn't tested**: the chapter has 11 objectives for 10 questions. Retrieval is already tested by q7 of the quiz of chapter 31 (metadata filter).
All references were fetched on 2026-12-28.

## Chapter to complete (not done here)

- **S3 Vectors**: the chapter says "filterable metadata is small". The limit now depends on the index: 2 KB of filterable metadata for a CLASSIC index, 40 KB for an ENHANCED index (vector buckets created since September 30, 2026). The advice to declare the two Bedrock keys as non-filterable remains in the Bedrock docs. q9 gives the error messages and cites no limit.
- **Flexible training plans**: the chapter lists SageMaker training jobs and HyperPod. The current page also lists inference endpoints and Studio apps. q4 uses training jobs only.

## Contradictions in the AWS docs (no question depends on them)

- **Inference components**: in "Deploy models for real-time inference", the Boto3 example creates an endpoint configuration without `ModelName`, but an AWS CLI example of the same page shows a `ModelName`. q6 follows the Boto3 order.
- **Hybrid search with S3 Vectors**: the S3 page says semantic search only. q9 doesn't mention the search type.
- **Step Functions and AgentCore**: the optimized integration with the AgentCore harness supports Request Response only, for up to 15 minutes. q10 says that the investigation takes about 3 minutes, and the task token is only used for the approval.

## Not verified on a fetched page

- q1: the role of `/opt/ml/output`, `/opt/ml/input/data` and `/opt/ml/checkpoints` in training is general knowledge.
- q8: "lowest cost" is deduced from the billing model (memory size and Provisioned Concurrency), not from the pricing page.
- q4: the reasons given for the quota and the Savings Plan come from the chapter and general knowledge.
- q9: the wording of the error messages is a paraphrase, not a quotation.

## For the human review

- q2: AgentCore Memory events can technically contain a status. The stem gives the deciding points: systems that aren't agents update the record, with a conditional update.
- `mlac02-1d-label-review-callback` also uses a task token. q10 tests another decision: a deterministic workflow or an agent, and Standard or Express.
