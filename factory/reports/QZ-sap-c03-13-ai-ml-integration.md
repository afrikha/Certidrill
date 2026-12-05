# QZ-sap-c03-13-ai-ml-integration — report

File: `content/sap-c03/quizzes/13-ai-ml-integration.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts sap-c03 13-ai-ml-integration` → 0 problem(s), 0 warning(s).

Coverage: 1.2.1 (Q1, Q5), 1.2.3 (Q2, Q6, Q9), 1.2.2 (Q3, Q8), 1.2.4 (Q4, Q7, Q10). Multi: Q7, Q9. Decisions differ from the 26 mock-exam questions of these objectives (Priority tier, real-time vs serverless for GPU, AgentCore Observability, query decomposition, global CRIS SCP, rolling deployment for scarce GPUs, silo + application-set filters for RAG tenancy, AgentCore Runtime JWT inbound auth on a separate version, scale-out from zero with NoCapacityInvocationFailures, Aurora same-account vector store).

## Verified (pages fetched 2026-12-05)
- Bedrock service tiers: Reserved (1 or 3 months, account team, overflow to Standard), Priority (premium, no reservation), Standard (default), Flex (discount); on-demand quota shared by priority/default/flex.
- Global CRIS: ~10 % savings, SCP must allow aws:RequestedRegion `unspecified` or use a bedrock:InferenceProfileArn exception; three-part IAM policy.
- AgentCore Observability (OTEL-compatible, CloudWatch, step visualizations); AgentCore Runtime inbound auth: SigV4 or JWT, not both on one runtime, separate versions allowed.
- Knowledge Bases: query decomposition, implicit metadata filtering, equals/in filters, hybrid search only for RDS, OpenSearch Serverless and MongoDB; Aurora must be in the knowledge base's account; OpenSearch managed domains behind a VPC not supported; S3 Vectors float only.
- SageMaker AI: real-time/serverless/async descriptions; Serverless Inference unsupported features incl. GPUs and VPC; rolling deployments (5–50 % batches, alarms, baking period, fewer extra instances); scale to zero with inference components, step scaling on NoCapacityInvocationFailures.

## Not verified / doubts
- Q5 distractor c: "inference profiles do not support Provisioned Throughput" comes from the chapter; not on the fetched page.
- Q10 reference title: the fetch tool returned the page H1 only ("Prerequisites for using a vector store you created for a knowledge base"); the real `<title>` may end with " - Amazon Bedrock".
- Q6: that blue/green deployments provision the full new fleet is inferred from the rolling deployment page; the blue/green page was not fetched.

## Chapter / mock-exam remarks
- Chapter genai-integration: the global CRIS page also allows a bedrock:InferenceProfileArn exception in a Region-deny SCP instead of allowing `unspecified`; the chapter mentions only `unspecified`.
- Chapter agents-tools: the closure of Bedrock Agents Classic to new customers (July 30, 2026) was not re-verified here and was not used in any question.
- No error found in the mock-exam questions read.
