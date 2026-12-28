Cost questions in this exam rarely ask for a price. They describe a usage pattern and ask for the change that saves the most without breaking a requirement: a deadline, a latency target, a data residency rule. Read the pattern first (steady, spiky, offline, interruptible), then the constraint, then the options.

<!-- section: instance-families | objectives: 4.2.1 -->
## Choose the inference instance family

| Family | Hardware | Good fit |
| --- | --- | --- |
| `ml.m`, `ml.c` | CPU (a `g` after the generation number means AWS Graviton) | Tree models, scikit-learn, small neural networks |
| `ml.r` | CPU, more memory | Large models in memory, large embeddings on CPU |
| `ml.g` | NVIDIA GPU, moderate cost | Computer vision, embeddings, small and medium language models |
| `ml.p` | High-end NVIDIA GPUs, fast interconnect | Very large models, distributed training |
| `ml.inf` | AWS Inferentia | High-volume inference at low cost, after compilation with the Neuron SDK |
| `ml.trn` | AWS Trainium | Training of large models at lower cost |

Order of reasoning:

1. **Does it need an accelerator?** XGBoost on tabular data usually runs well on CPU. A GPU there is a distractor.
2. **Does the model fit in GPU memory?** Weights take about 2 bytes per parameter in 16-bit precision, so 7 billion parameters need about 14 GB, plus the key-value cache. If it doesn't fit, quantize it, choose more memory, or split it across GPUs.
3. **Is it used enough?** A GPU at 10% utilization costs more per prediction than a busy, more expensive one.

Measure instead of guessing. **SageMaker Inference Recommender** runs load tests on candidate instances: a default job for quick recommendations, an advanced job for your own traffic pattern and latency limits. For generative models, SageMaker AI also proposes validated configurations with quantization, speculative decoding or compilation.

> **Exam trap.** Moving to Inferentia or Trainium needs a model compiled for that hardware. If the stem says "no code or model change", stay with a GPU or CPU family.

<!-- section: analysis-tools | objectives: 4.2.2 -->
## Tools to analyze resources

| Question | Tool |
| --- | --- |
| Is the endpoint saturated, slow or failing? | CloudWatch metrics and alarms |
| Which requests failed, with which message? | CloudWatch Logs Insights |
| Which service in the chain adds the latency? | AWS X-Ray trace map, or CloudWatch Application Signals |
| Which step, tool or model call of the agent is slow or expensive? | Amazon Bedrock AgentCore Observability |
| Are EC2 instances and Lambda functions the right size? Is an endpoint idle? | AWS Compute Optimizer |
| Which API call changed the configuration? | AWS CloudTrail |

The X-Ray service remains, but its SDKs and daemon only receive security fixes. New instrumentation uses **OpenTelemetry**, through the AWS Distro for OpenTelemetry.

Read utilization metrics together:

| Observation | Conclusion |
| --- | --- |
| GPU low, CPU high | Preprocessing is the bottleneck: more CPU, or a separate step |
| GPU memory full, GPU compute low | Batch more, or host fewer models |
| Everything low, latency fine | Oversized: smaller instance, fewer instances, share it |
| GPU high, latency rising | Scale out, quantize, or optimize the model |

<!-- section: dashboards | objectives: 4.2.3 -->
## Dashboards for performance

- **CloudWatch dashboards** show metrics, logs and alarms of several Regions, and of several accounts with cross-account observability. Create them as code so that each environment has the same one.
- **Automatic dashboards** already exist for many services, and generative AI observability provides prebuilt views for Bedrock models and AgentCore agents.
- **Amazon Quick Sight** suits business users: it combines cost, quality and business results from Amazon Athena.

A useful dashboard for one AI application puts on one screen: requests, errors, p50 and p99 latency, time to first token, tokens per request, cost per request, throttling, and an evaluation score. Prefer percentiles to averages: an average hides the slow requests that users notice. A dashboard doesn't warn anybody, so every critical metric also needs an alarm.

<!-- section: capacity | objectives: 4.2.4 -->
## Capacity for cost, performance and reliability

| Pattern | Capacity choice |
| --- | --- |
| Steady traffic, strict latency | Real-time endpoint, at least 2 instances in different Availability Zones, auto scaling |
| Many small models, each with little traffic | Multi-model endpoint, or inference components on shared instances |
| Spiky traffic on a small CPU model | Serverless Inference |
| Large payloads, minutes of processing | Asynchronous Inference, scale to 0 |
| Nightly scoring | Batch transform, or Bedrock batch inference |
| Development endpoint, unused at night | Scheduled deletion, or inference components scaled to 0 |

Reliability has a price: a second instance doubles the minimum cost of an endpoint, but a single one is a single point of failure. A multi-model endpoint saves a lot, but a rarely used model must be loaded first, which delays its first request.

For Bedrock, a **cross-Region inference profile** absorbs peaks without a commitment. Choose a geographic profile when data must stay in a geography, and a global one for the widest capacity.

<!-- section: purchasing-options | objectives: 4.2.6 -->
## Purchasing options

| Usage | Option |
| --- | --- |
| SageMaker AI usage that will stay stable for 1 or 3 years | **SageMaker AI Savings Plans**: up to 64% off, whatever the family, size, Region or component (training, inference, notebooks) |
| Models on EC2, Fargate or Lambda, steady | Compute Savings Plans, up to 66% off |
| One EC2 family in one Region, steady | EC2 Instance Savings Plans, up to 72% off |
| SageMaker training that can be interrupted | Managed Spot Training, up to 90% off, with checkpoints |
| Fault-tolerant work on EC2, EKS or AWS Batch | Spot Instances, with a 2-minute notice |
| GPU cluster for fixed dates | EC2 Capacity Blocks, or SageMaker flexible training plans |
| Guaranteed capacity without a commitment | On-Demand Capacity Reservations |
| Short or unpredictable | On-Demand |

Three facts decide many questions:

- A Savings Plan is a **price** commitment, in dollars per hour. It reserves no capacity.
- A capacity reservation **is** capacity. It gives no discount by itself.
- Managed Spot Training never falls back to On-Demand: it waits until `MaxWaitTimeInSeconds`, then stops. If the deadline is strict, Spot is wrong.

> **Exam trap.** Compute Savings Plans don't cover SageMaker AI instances, and SageMaker AI Savings Plans don't cover EC2 instances that you manage yourself. Rightsize first, commit afterwards.

<!-- section: cost-tools | objectives: 4.2.5 -->
## Cost tools and spending limits

| Need | Tool |
| --- | --- |
| Explore past costs and see a forecast | AWS Cost Explorer |
| Alert before the monthly limit is exceeded | AWS Budgets, on **forecasted** spend |
| Restrict accounts when a threshold is reached | Budget **action**: IAM policy, service control policy, or stop EC2 and RDS instances |
| Block Bedrock when its budget is spent | AI cost budget with blocking, created in the management account |
| Unusual spending without a fixed threshold | AWS Cost Anomaly Detection |
| All savings recommendations in one place | Cost Optimization Hub |
| Split cost by team or project | Cost allocation tags, **activated** in the billing console |
| Line-by-line detail in S3 for SQL analysis | Data exports (Cost and Usage Report 2.0) |

Standard budgets are updated up to three times a day, and Cost Anomaly Detection can take up to 24 hours. Neither stops a runaway agent within minutes: alarm on token metrics in CloudWatch, and set limits in the application. AI cost budgets are updated within minutes.

> **Exam trap.** A service quota limits a rate or a number of resources, not dollars. And a tag that isn't activated for cost allocation never appears in Cost Explorer.

<!-- section: fm-cost-implications | objectives: 4.2.7 -->
## Cost of foundation models in production

Cost per request on Bedrock is roughly: input tokens × input price + output tokens × output price. Output tokens usually cost several times more. A RAG request adds retrieved chunks to the input, and an agent multiplies model calls.

| Workload | Option |
| --- | --- |
| Variable, interactive | On-demand, Standard tier |
| Can tolerate slower processing | **Flex** tier, at a discount |
| Critical and latency-sensitive | **Priority** tier, at a premium |
| Large, constant volume | Reserved tier, or Provisioned Throughput for eligible models |
| Offline, large volume | **Batch inference**, 50% below the on-demand price |
| Your own model on SageMaker AI | Instance hours: cheaper only if utilization stays high |

Compare per-token and per-hour prices at the real volume. A self-hosted endpoint costs the same at 3 a.m. without traffic; per-token pricing costs nothing then. Add the hidden parts: vector store, embeddings, logs, evaluations, and people who operate the endpoint.

<!-- section: usage-optimization | objectives: 4.2.9 -->
## Reduce inference cost

Start with the measures that don't harm quality:

1. **Prompt caching** for a long, stable prefix (instructions, tools, document). Put the variable part at the end. Cached reads cost less and don't count toward the tokens-per-minute quota.
2. **Shorter context.** Fewer, better chunks after reranking; summarized conversation history.
3. **Limit the output.** Ask for a short format, and set `max_tokens` near the real need: the value is reserved from the quota when the request starts, though you pay only for generated tokens.
4. **Smaller model** for simple tasks, checked on your evaluation set. Intelligent prompt routing chooses between two models of the same family.
5. **Response cache** for repeated questions, exact or semantic.
6. **Batch or Flex** for everything that isn't interactive.
7. **Distillation or fine-tuning** of a small model for a frequent, narrow task.

> **Exam tip.** "The same 20-page manual is sent with every question" means prompt caching. "The same question is asked by many users" means a response cache.

<!-- section: agent-consumption | objectives: 4.2.8 -->
## Agent resource consumption

An agent spends in three places: model tokens (usually the largest part), runtime CPU and memory, and tools.

- AgentCore Runtime bills the CPU and memory that the session actually consumes. While the agent waits for a model or a tool, CPU use falls to zero, but memory still counts. Watch `CPUUsed-vCPUHours` and `MemoryUsed-GBHours`, by agent and endpoint.
- `USAGE_LOGS` gives the consumption of each session, which finds the few sessions that cost the most.
- An idle session stays open until its timeout and counts toward the session quota: stop finished sessions with `StopRuntimeSession`, or shorten the idle timeout.

| Need | Source |
| --- | --- |
| Billing-grade cost for each agent | One IAM role per agent, with IAM principal attribution in Cost Explorer |
| Tokens per agent, near real time | Model invocation logs with Logs Insights |
| Alarm on tokens per session | Metric filter on OpenTelemetry spans |

A growing number of model calls per task is the main warning sign: it reveals loops, retries or a history that is sent again at each step.

<!-- section: ai-cost-patterns | objectives: 4.2.10 -->
## AI-specific cost patterns

| Pattern | Measure | Lever |
| --- | --- | --- |
| Tokens | Input and output tokens per request, cache read share | Caching, shorter context, smaller model |
| Attribution | Application inference profiles with tags; `requestMetadata` in logs | One profile per application or team |
| Embeddings | Tokens embedded per sync, full re-embeddings | Incremental sync, batch inference, no duplicates, stable chunking |
| Vector storage | Vectors × dimensions, index memory | Fewer dimensions, quantized or binary vectors, disk-based search, delete old versions |
| Idle vector store | Minimum capacity of the collection | OpenSearch Serverless minimum capacity (OCU) of 0 where cold starts are accepted; S3 Vectors |
| Logs | Volume of prompts stored | Retention period, S3 for long texts, sampling |

An application inference profile is a tagged ARN that you pass as `modelId`: its cost appears under the tag in Cost Explorer. `requestMetadata` appears in invocation logs, with tokens but not dollars.

Choose the vector store by query rate: S3 Vectors costs least for large volumes with infrequent queries; OpenSearch gives lower latency at high query rates, with a higher compute cost. In OpenSearch Serverless, **NextGen** collections compress vectors 32 times by default and scale to zero when idle. **Classic** collections support disk-based search (`on_disk` mode), which needs less memory in exchange for some latency.

> **Exam trap.** Changing the embedding model to save on dimensions means embedding the whole corpus again. Include that one-time cost, and evaluate retrieval quality before the switch.

<!-- section: key-points -->
## Key points

- GPU memory first, then utilization; CPU is enough for most tabular models.
- Inference Recommender measures; Compute Optimizer sizes EC2 and Lambda. It reports SageMaker AI endpoints without invocations for 14 days, but doesn't size them.
- Savings Plans lower the price, reservations secure capacity, Spot needs checkpoints and a flexible deadline.
- SageMaker AI has its own Savings Plans.
- Budgets with forecast alerts and actions limit spending; quotas don't.
- Offline work goes to batch, tolerant work to Flex, stable prefixes to prompt caching.
- Attribute cost with application inference profiles and activated tags, or with one IAM role per agent.
- Embedding again and idle vector capacity are the hidden costs of RAG.
