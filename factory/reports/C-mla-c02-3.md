# C-mla-c02-3 — COURSE MLA-C02, chapters 32, 33, 41, 42 (English only, 2026-12-28)

## Result
- 4 files: `32-provisioning.en.md`, `33-mlops-cicd.en.md`, `41-monitoring.en.md`, `42-cost-performance.en.md`. The 38 objectives (3.2.1–3.2.11, 3.3.1–3.3.11, 4.1.1–4.1.6, 4.2.1–4.2.10) are in section markers.
- `check-cert.ts` and `content:validate --course --chapters`: 0 problems on the four chapters.
- Words (tables and code included): 32: about 2,040; 33: 1,830; 41: 1,640; 42: 1,870.

## Read on AWS documentation (Markdown copies, 2026-12-28; no site refused access)
- SageMaker AI: auto scaling, scale to zero, async, serverless, VPC, network isolation, container contracts, inference components, guardrails, Pipelines, Model Registry, MLflow, production and shadow variants, endpoint metrics, Clarify / Model Monitor / Debugger availability notices, Spot, warm pools, Inference Recommender, inference optimization.
- Bedrock: knowledge bases, evaluations, Prompt Management, Flows, customization, service tiers, quotas, metrics, cost attribution. AgentCore: Runtime, Memory, Gateway, Evaluations, A/B tests, configuration bundles, harness, observability, pricing.
- CloudFormation, CDK, Step Functions, CodePipeline, CodeBuild, CodeDeploy, CodeConnections, CloudWatch, X-Ray, Savings Plans, Budgets, Cost Anomaly Detection, Cost Optimization Hub, Compute Optimizer, EC2 Capacity Blocks, ECS / EKS GPU pages, S3 Vectors, OpenSearch Serverless.

## AWS pages that disagree (no question should depend on these)
- Real-time endpoint payload: 25 MB in `deploy-model-options`, 6 MB in older AWS pages and in `content/aip-c01`. The course gives no number.
- Serving a customized Bedrock model: one page requires Provisioned Throughput, others document on-demand deployment for some base models and Regions. The course mentions both.
- Chunking and connectors by knowledge base type: `kb-build-managed` and `kb-chunking` differ. The course describes chunking options without tying them to a type.
- AgentCore maximum session length: 8 hours on microVMs, 14 days on Instances. The course gives only the 15-minute idle default.
- Savings Plans: one page counts four types, another three.

## Never a right answer
- Preview: AgentCore managed session storage, Bedrock latency-optimized inference, AI cost budgets for users and groups (account-level AI cost budgets are not marked preview). The first and the last are not in the course, nor is latency-optimized inference.
- Closed: Model Monitor, Clarify, Bedrock Agents Classic (named as closed); Debugger, A2I, DevOps Guru, CodeGuru Reviewer, CloudWatch Evidently, CloudTrail Lake (not named).
- The old AgentCore Insights preview (report jobs) stopped in October 2026: not named.

## Not fetched (stable knowledge)
- Roles of instance families (m, c, r, g, p, inf, trn); 2 bytes per parameter in 16-bit precision; "output tokens cost several times more"; reading of combined CPU / GPU metrics and `ModelLatency` causes; idempotent queueing of S3 events; semantic response cache; Amazon MWAA as the Airflow choice; AppConfig and Parameter Store for prompt versions; CloudTrail not holding prompts; A/B test statistics; agent coordination responses (circuit breaker, handoff timeout).
- "S3 Vectors costs least for infrequent queries, OpenSearch faster at high query rates" follows the S3 Vectors overview; prices were not compared.
- The test table (33) and the dashboard content (42) are Certidrill guidance.
- Code samples were not executed. The Python one follows the SDK v3 example of the deployment page.

## Deviations
- "Reserved tier", "Flex" and "Priority" are described without prices, apart from the 50% batch discount.
- Objectives 4.1.1 and 4.1.3 are taught with the open-source drift path that AWS documents, since Model Monitor is closed.
- SageMaker Neo is not taught (removed from the C02 scope); compilation appears only for Inferentia and Trainium.
- `course.yaml` references are still empty (not in this task's files).
