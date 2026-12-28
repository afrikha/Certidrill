A model can return HTTP 200 in 50 milliseconds and still be wrong. Monitoring for ML and AI therefore has two layers: the **operational** one (errors, latency, throttling), which CloudWatch sees at once, and the **quality** one (drift, accuracy, faithfulness, tool use), which needs sampled data and an evaluation. Most exam stems describe a symptom from one layer and offer tools from the other as distractors.

<!-- section: production-performance | objectives: 4.1.1 -->
## Model performance in production

| What you want to know | Tool |
| --- | --- |
| Errors, latency and load of a SageMaker AI endpoint | CloudWatch metrics in `AWS/SageMaker` |
| CPU, GPU and memory of its instances | Namespace `/aws/sagemaker/Endpoints` |
| Usage, tokens and errors of Bedrock models | CloudWatch generative AI observability, **Model Invocations** dashboard |
| Steps, tools and sessions of agents | The same feature, **Bedrock AgentCore** view |
| Quality of generated answers | Amazon Bedrock evaluations on sampled traffic |
| Input or prediction drift | Your drift detection pipeline on captured data |

For an endpoint, read latency in two parts. **`ModelLatency`** is the time spent in your container: fix the model, the instance or the batch size. **`OverheadLatency`** is added by SageMaker AI. Both are in microseconds. On a serverless endpoint, `ModelSetupTime` reveals cold starts. Set `EnableEnhancedMetrics` in the endpoint configuration to get metrics per instance, container and GPU.

The Bedrock dashboard shows prompts and answers only if **model invocation logging** is on. It's off by default and is configured per account and Region, to CloudWatch Logs, Amazon S3 or both. The logs hold the full text, so encrypt them, restrict access and set a retention period.

> **Exam trap.** AWS CloudTrail records who called the Bedrock API; it doesn't hold the prompts and the answers. For content, the answer is model invocation logging.

<!-- section: drift | objectives: 4.1.3, 4.1.1 -->
## Detect changes in data distribution

| Type | What changes | Needs labels? | Typical detection |
| --- | --- | --- | --- |
| Data drift | Distribution of the inputs | No | Population stability index, Kolmogorov-Smirnov test, against a training **baseline** |
| Prediction drift | Distribution of the outputs | No | The same tests on predictions |
| Concept drift | Link between inputs and target | **Yes** | Accuracy, recall or RMSE on labels that arrive later |
| Data quality issue | Missing values, types, ranges | No | Rules, such as AWS Glue Data Quality |

A stable input distribution with falling accuracy points to concept drift: retrain on recent labels. A sudden change in one feature right after a release points to a broken upstream job: repair the pipeline, don't retrain.

**The pipeline.** SageMaker Model Monitor and SageMaker Clarify are closed to new customers. The documented path uses open-source components and your own schedule:

1. Turn on **data capture** on the endpoint, with a sampling percentage: requests and responses go to S3.
2. Compute a baseline from the training data and store it with the model version.
3. An EventBridge schedule starts a SageMaker Processing job, which compares the captured data with the baseline (for example with the Evidently library).
4. Log the report in MLflow and publish the scores as CloudWatch **custom metrics**.
5. An alarm notifies through Amazon SNS or starts the retraining pipeline.

Labels often arrive days later. Store an inference ID with each prediction so that you can join it to its outcome.

> **Exam tip.** "No ground truth is available yet" rules out accuracy, and leaves drift on inputs and predictions as an early warning.

For generative AI, drift appears as new topics, longer prompts, more "I don't know" answers or a falling evaluation score. Track prompt length, topics, refusal rate and retrieval scores.

<!-- section: workflow-monitoring | objectives: 4.1.2 -->
## Anomalies and errors in workflows

| Stage | Signal | Reaction |
| --- | --- | --- |
| Extract, transform and load jobs | AWS Glue job metrics and continuous logs, failed state event | Retry, alert |
| Data content | Glue Data Quality rules, and **anomaly detection** when a fixed threshold would age | Stop before training |
| Training, processing and transform jobs | EventBridge "Job State Change" events, logs in CloudWatch | Notify, retry |
| SageMaker pipeline | Execution status and step status events | Rerun the failed part |
| Step Functions | `ExecutionsFailed`, `ExecutionsTimedOut`, `ExecutionThrottled` | `Retry` for transient errors, `Catch` for a fallback |
| Knowledge base ingestion | Job statistics and per-document logs (`EMBEDDING_FAILED`, `RESOURCE_IGNORED`) | Fix the files, sync again |
| Bedrock batch and customization jobs | EventBridge state change events | Notify |

Prefer **EventBridge events** over code that polls for a status. A successful job can still produce bad data, so check the output (row count, null rate, distribution) as well as the job status.

For metrics with daily or weekly seasonality, create a CloudWatch **anomaly detection** alarm: it compares the value with an expected band learned from up to two weeks of history. A static threshold fits a hard limit, such as a latency objective.

| Endpoint symptom | First place to look |
| --- | --- |
| `Invocation5XXErrors` rises | Container logs in `/aws/sagemaker/Endpoints/` |
| `Invocation4XXErrors` rises | Request format or client permissions |
| `ModelLatency` rises with GPU utilization near its maximum | Scale out, larger instance, batching |
| `ModelLatency` rises with low utilization | Slow dependency or too few workers in the container |
| Bedrock `InvocationThrottles` | Quota, retries with backoff, cross-Region inference |

<!-- section: ab-testing | objectives: 4.1.4 -->
## A/B testing in production

Production variants host two models behind one endpoint. SageMaker AI splits requests by weight, and `TargetVariant` in `InvokeEndpoint` sends a request to a chosen variant whatever the weights.

| Method | Who gets the new model's answer? | Use it for |
| --- | --- | --- |
| A/B test (variant weights) | A share of the users | Compare business results |
| Shadow test | Nobody: responses are only logged | Validate latency and errors without risk |
| Canary deployment | A small share, for a short time | Release safely, with rollback |

Steps for a valid test:

1. Choose **one** main metric (conversion, click-through, resolution rate), a duration and a sample size before the start.
2. Split users randomly, and keep each user on the same variant. Weights apply to each request, so the application must handle user stickiness, for example with `TargetVariant`.
3. Compare metrics by `EndpointName` and `VariantName`, and join the business outcomes.
4. Act only on a statistically significant difference.
5. Move the traffic with `UpdateEndpointWeightsAndCapacities`, without a new deployment.

> **Exam trap.** If the stem says that users must not be affected by the new model, the answer is a **shadow** variant, not an A/B test with a 5% weight.

For prompts and agents, AgentCore Gateway can split sessions between two variants and report whether the difference is significant.

<!-- section: fm-monitoring | objectives: 4.1.6 -->
## Foundation model monitoring

Main CloudWatch metrics in `AWS/Bedrock`:

| Metric | Reading |
| --- | --- |
| `InvocationLatency` | Time until the last token; grows with the length of the answer |
| `TimeToFirstToken` | Wait perceived by the user; **streaming calls only** |
| `InputTokenCount`, `OutputTokenCount` | Cost and quota |
| `CacheReadInputTokenCount` | Benefit of prompt caching |
| `InvocationThrottles` | Requests refused; not counted in `Invocations` |
| `EstimatedTPMQuotaUsage` | Approximate use of the tokens-per-minute quota, not a throttling predictor |

Bedrock throttles on the tokens reserved at the start of each request: input tokens plus `max_tokens`. `EstimatedTPMQuotaUsage` doesn't reflect this reservation, so requests can be throttled while it looks low. Read it with `InvocationThrottles`, and don't set `max_tokens` higher than necessary.

If `InvocationLatency` rises while `TimeToFirstToken` is stable, compute the output tokens per second. A stable rate means that answers got longer; a falling rate means slower generation.

Quality needs evaluation jobs:

| Bedrock evaluation | When |
| --- | --- |
| Programmatic | Reference answers and computed metrics (accuracy, robustness, toxicity) |
| Judge model | Open answers: correctness, completeness, helpfulness, your own criteria |
| Human workers | Expert judgment, calibration of the judge |
| RAG, retrieve-only | Context relevance and coverage |
| RAG, retrieve-and-generate | Faithfulness, correctness, citation precision and coverage |

An evaluation can also score answers produced **outside** Bedrock, if you supply them in the dataset. That gives a simple production pattern: sample invocation logs each day, remove personal data, start an evaluation job, publish the average score to CloudWatch and alarm on it.

For Amazon Bedrock Guardrails, follow `InvocationsIntervened`. A jump can mean an attack, or a filter that has become too strict after a change.

<!-- section: agent-monitoring | objectives: 4.1.5 -->
## Agent performance and coordination

AgentCore sends metrics and OpenTelemetry-compatible traces to CloudWatch. A **session** contains traces, one per request; a **trace** contains spans, one per model call, tool call or memory access. Enable CloudWatch Transaction Search once per account to search spans.

| Problem | Signal | Response |
| --- | --- | --- |
| Tool failure | Gateway `SystemErrors` and `UserErrors` by tool; error spans | Timeout, retry with backoff, circuit breaker, fallback answer |
| Slow tool | Gateway `TargetExecutionTime` against `Duration` | Optimize the tool, cache |
| Agent loop | Too many model or tool calls per session, rising tokens | Iteration limit, session budget, alarm |
| Coordination failure | Handoff without a response, the same task done twice, agents waiting for each other | One session ID across agents, timeout for each handoff, supervisor |
| Wrong tool or wrong parameters | Evaluators on tool selection and parameters | Improve the tool descriptions |
| Session ends too early | Idle timeout, background work not reported as busy | `HealthyBusy` status, lifecycle settings |

**Truncated streaming.** Look at how the stream ends:

- `stopReason` = `max_tokens`: the output limit was reached. Raise the limit or ask for a shorter answer.
- `stopReason` = `guardrail_intervened`: a guardrail stopped the answer.
- No `messageStop` event: the connection broke. Check timeouts in the client, Lambda, the load balancer or API Gateway, then retry.
- On a SageMaker AI endpoint, `MidStreamErrors` counts errors after the start of the response.

**AgentCore Evaluations** scores behavior:

| Mode | Use |
| --- | --- |
| Online | Continuous scoring of a sample of live sessions, results in CloudWatch |
| On-demand | Selected traces, during development or an investigation |
| Batch | Many sessions with expected results, for regression tests |

Evaluators are built in, based on your own judge prompt, or written as a Lambda function for exact rules.

**Automation.** A CloudWatch alarm or an EventBridge rule starts a Lambda function or a Step Functions workflow: move the endpoint back to the previous agent version, disable a failing tool, or send the case to a person. Give this automation limited permissions, and record each action.

> **Exam trap.** An agent can complete every call without error and still fail the task. When the stem says "no errors in the logs, but users complain", choose online evaluation rather than another error alarm.

<!-- section: key-points -->
## Key points

- Operational health comes from CloudWatch metrics; quality comes from evaluations and drift tests.
- `ModelLatency` is your container, `OverheadLatency` is the service.
- Data drift needs a baseline but no labels; concept drift needs labels.
- Prompts and answers require model invocation logging, off by default.
- Drift pipeline: data capture, scheduled processing job, custom metric, alarm.
- A/B test measures results on users; shadow test affects nobody.
- `TimeToFirstToken` exists only for streaming calls.
- Truncated answer: read `stopReason` first.
- Agents: trace sessions, watch tools by name, limit iterations, evaluate a sample online.
