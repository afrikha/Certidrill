# QZ-dop-c02-34-containers-serverless — report

File: `content/dop-c02/quizzes/34-containers-serverless.yaml` (10 questions; multi at positions 8 and 10 (choose two); objectives 3.2.3 (Q3, Q9), 3.2.4 (Q1, Q7), 3.2.7 (Q4, Q6, Q10), 3.2.9 (Q2, Q5, Q8)). Check: `npx tsx factory/check-quiz.ts dop-c02 34-containers-serverless` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

EKS Fargate profiles, EKS Pod Identity, EKS access entries and access policies; Lambda quotas, memory configuration, VPC internet access, SQS scaling; ECS rolling deployments (replacing tasks) and canary deployments; API Gateway REST API quotas; HTTP API AWS service integrations.

## Doubts and unverified facts

- Q3: that an EventBridge rule can run an ECS task on Fargate and that S3 can send events to EventBridge is standard and in the chapter, but no EventBridge or S3 page was fetched; the reference is the Lambda quotas page (1,800-second timeout; 5,400 seconds only for Lambda Managed Instances with async/ESM invocations, still below 2 hours).
- Q6: the canary page describes canary percentage, canary bake time and alarm-triggered rollback but gives no API field names; options use plain words, not field names. It doesn't say whether the circuit breaker works with CANARY; the chapter says it works with ROLLING only (not re-verified).
- Q7: Pod Identity "not supported on Fargate" is quoted from the fetched page. IRSA steps (OIDC provider, trust policy on the service account, annotation) were not fetched on a dedicated IRSA page.
- Q8: gateway endpoint for DynamoDB and interface endpoints limited to AWS/PrivateLink services were not fetched; well-established VPC facts.
- Q10: the behaviour of the API authentication mode (aws-auth ConfigMap ignored) was not on the fetched pages (they link to "Change authentication mode"); the policy names, scopes and the escalate/bind note are from the access policies page. AmazonEKSClusterPolicy as the cluster IAM role policy is from memory.
- Q4: the ECS page has no defaults or "deploy without extra capacity" example; the answer follows the documented definitions (rounding, stuck deployment when the scheduler can neither stop nor start a task).

## Chapter remarks (not edited)

- Section "Configuring API Gateway, Lambda and Fargate", Lambda table: the timeout of 1,800 seconds is confirmed by the current quotas page; the page adds 5,400 seconds for Lambda Managed Instances (async and most event source mapping invocations), not mentioned in the chapter. The chapter's API Gateway integration timeout row matches the quotas page (raisable for Regional and private, not for edge-optimized).
- Section "Container platforms": the Fargate row could add that EKS Pod Identity isn't supported for Fargate pods (IRSA is needed), a classic trap; the chapter's EKS table names "EKS Pod Identity or IRSA" without that restriction.
- Section "Deploying container-based applications": access entries are mentioned only in passing ("an access entry for its role"); access policies and namespace scope (AmazonEKSEditPolicy etc.) would be useful.
- Lambda memory: the chapter says CPU is proportional to memory; the 1,769 MB = one vCPU figure could be added.
- Mock-exam questions of 3.2.3/3.2.4/3.2.7/3.2.9 read: none found wrong or out of date.
