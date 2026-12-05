# QZ-sap-c03-33-cost-allocation — quiz report (2026-12-05)

## Output
- `content/sap-c03/quizzes/33-cost-allocation.yaml`: 10 questions (`sapc03-qz-33-01` to `-10`), English only.
- Objectives: 3.3.1 (q1, q4), 3.3.2 (q2, q6), 3.3.3 (q3, q7), 3.3.4 (q8, q10), 3.3.5 (q5, q9). Positions 6-10: 4 `multi` (q6, q7, q9, q10), 1 `single`.
- `npx tsx factory/check-quiz.ts sap-c03 33-cost-allocation` → 0 problem(s), 0 warning(s).
- q10 combines EKS split data, S3 prefix split and IAM principal allocation; two of these decisions appear alone in mock questions (`sapc03-3b-eks-split-labels`, `sapc03-3b-bedrock-iam-principal`): the quiz tests the combination, reviewers may want to check the overlap.

## Pages fetched (WebFetch)
Activating user-defined cost allocation tags; Tag policies (Organizations); What is AWS Data Exports?; Understanding split cost allocation data; Getting started with AWS Cost Anomaly Detection; Configuring budget actions. The split charges and cost categories pages returned no body (two attempts), so no question relies on split charge details beyond the chapter.

## Not verified on a fetched page
- q3: member accounts must approve the move to all features.
- q7: SCP condition on `aws:TagKeys` to block unknown keys (IAM condition key, standard behaviour).
- q10: IAM principal cost allocation in CUR 2.0 (verified by the course author, not re-fetched); S3 object tags are not used for cost allocation.
- q1: an inherited value rule needs a tag key that billing already knows.
- q8/q10: proportional and even split charge methods (from the chapter).

## Chapter remarks
- Cost Anomaly Detection: the getting-started page says a customer managed monitor on cost categories tracks **one** selected value (10 for linked accounts and tags). The chapter table says "Up to 10 selected accounts or values" for all customer managed monitors: to correct.
- Budget actions: the page says the management account can apply an SCP to another account but cannot target EC2 or RDS instances in another account. The chapter does not state this limit; worth adding.
- Budgets page mentions **AI budgets** that can block new Amazon Bedrock requests when spend reaches the limit (not for AI cost budgets for users or groups). The chapter does not cover it; check whether it is GA and add it to 3.3.5 if so.
- Activation page does not say who activates (management account) or the re-activation after an account changes organization; these chapter facts were not re-verified.
