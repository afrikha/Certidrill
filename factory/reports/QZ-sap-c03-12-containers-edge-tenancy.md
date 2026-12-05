# QZ-sap-c03-12-containers-edge-tenancy — report

File: `content/sap-c03/quizzes/12-containers-edge-tenancy.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts sap-c03 12-containers-edge-tenancy` → 0 problem(s), 0 warning(s).

Coverage: 1.1.6 (Q1), 1.1.11 (Q2, Q10), 1.1.9 (Q3, Q8), 1.1.10 (Q4), 1.1.13 (Q5, Q9), 1.1.7 (Q6), 1.1.8 (Q7). Multi: Q7, Q8, Q9. Decisions differ from the 43 mock-exam questions of these objectives (task role vs execution role, Lambda@Edge Region/version, reserved concurrency as a guarantee, NLB static IPs for TCP, Cognito pool per tenant, Lattice service network VPC endpoint for on-premises, cross-account ECR pulls with aws:PrincipalOrgID, SQS backlog per task + capacity provider managed scaling, Lambda tenant isolation mode constraints, CloudFront Functions/Lambda@Edge combination rule).

## Verified (pages fetched 2026-12-05)
- ECS task IAM role vs task execution role.
- Lambda@Edge: us-east-1, numbered version only; no VPC, provisioned concurrency, layers, container images, arm64, env variables (also no DLQ, X-Ray).
- Edge functions: one association per event type; CloudFront Functions and Lambda@Edge cannot be combined on viewer events; other combinations allowed.
- Reserved concurrency: free, min and max, 100 units kept unreserved.
- NLB: TCP/UDP/TLS/QUIC, static IP per AZ, one Elastic IP per subnet when internet-facing.
- Cognito: user pool per tenant = maximum isolation, different MFA and password policy per tenant, higher effort.
- VPC Lattice: traffic from outside the VPC (peering, Transit Gateway, Direct Connect, VPN) must use a VPC endpoint of type service network.
- ECR: pull actions ecr:BatchGetImage and ecr:GetDownloadUrlForLayer; ecr:GetAuthorizationToken only through IAM policy.
- ECS cluster auto scaling (CapacityProviderReservation, don't add other scaling policies to the ASG); SQS backlog-per-instance method.
- Lambda tenant isolation: immutable, set at creation, `tenant-id` required on invoke; not supported with function URLs, provisioned concurrency, SnapStart, Lambda Managed Instances; API Gateway is a supported trigger.

## Not verified / doubts
- Q7: the ECR repository policy examples page has no aws:PrincipalOrgID example; the condition is a global key usable in resource policies (not fetched for ECR specifically).
- Q8 distractor e: Fargate offers no GPU (not fetched; the stem also requires a specific GPU instance type).
- Q9: how API Gateway passes the `tenant-id` to the function was not read (page "Invoking Lambda Event Functions with tenant isolation" not fetched).

## Chapter / mock-exam remarks
- Chapter multi-tenancy section: tenant isolation mode is also unsupported with Lambda Managed Instances (missing from the chapter's list).
- Chapter does not use the new Lambda term "Event Function" that current Lambda page titles use.
- No error found in the mock-exam questions read.
