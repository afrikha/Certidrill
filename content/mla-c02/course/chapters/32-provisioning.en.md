Once the hosting option is chosen, the exam asks how to configure it: which scaling metric, which subnets, which container contract, which vector store setting. Stems describe a symptom or a constraint ("the endpoint can't read the model from Amazon S3", "traffic is zero at night") and expect one precise parameter. This chapter covers capacity, infrastructure as code, containers, networking, retrieval and agent infrastructure.

<!-- section: on-demand-provisioned | objectives: 3.2.1 -->
## On-demand or provisioned capacity

| Requirement | Answer |
| --- | --- |
| Foundation model, variable traffic, pay per token | Amazon Bedrock on-demand inference |
| Custom model at steady, guaranteed throughput | Bedrock Provisioned Throughput, billed hourly until you delete it |
| Own model, sustained traffic, low latency | SageMaker AI real-time endpoint with auto scaling |
| Own model, intermittent traffic, cold starts accepted | Serverless Inference |
| Intermittent traffic with predictable bursts, no cold start | Serverless Inference with Provisioned Concurrency |
| Large payloads, queued work, zero cost when idle | Asynchronous Inference scaled to 0 |
| Whole dataset available, no endpoint needed | Batch transform |

Serverless Inference takes a memory size (1 to 6 GB, in 1-GB steps) and a maximum concurrency (up to 200 per endpoint). It supports no GPU, no multi-model endpoint, no `VpcConfig`, no network isolation and no data capture. If a stem combines "intermittent" with "GPU" or "must run in our VPC", serverless is wrong. Provisioned Concurrency can't exceed the endpoint's maximum concurrency, and Application Auto Scaling can adjust it by target or by schedule.

<!-- section: scaling-metrics | objectives: 3.2.6, 3.2.1 -->
## Auto scaling metrics for endpoints

Application Auto Scaling needs two calls, in this order: **register a scalable target** (minimum and maximum), then **attach a policy**. The dimension is `sagemaker:variant:DesiredInstanceCount` for a variant, or `sagemaker:inference-component:DesiredCopyCount` for an inference component.

| Situation | Metric or policy |
| --- | --- |
| Short, uniform requests | `SageMakerVariantInvocationsPerInstance` (average per minute, 1-minute metric) |
| Generative AI: long requests, spikes, slow scale-out | `SageMakerVariantConcurrentRequestsPerModelHighResolution` (published every 10 seconds) |
| Same, with inference components | `SageMakerInferenceComponentConcurrentRequestsPerCopyHighResolution` |
| The bottleneck is a resource, not the request count | Custom metric such as `GPUUtilization` or `CPUUtilization` |
| Asynchronous endpoint | Custom metric `ApproximateBacklogSizePerInstance` |
| Asynchronous endpoint at 0 that must wake at the first request | Step scaling on an alarm for `HasBacklogWithoutCapacity` |
| Known daily peak | Scheduled action |

Target tracking is the recommended default; step scaling suits custom steps and scaling out from zero. Find the target value with a load test, not by guessing. The cooldown is 300 seconds by default in both directions: raise it when capacity flaps, lower the scale-out cooldown when capacity arrives too late.

**Scaling to zero.** An ordinary variant has a minimum of 1 instance. A real-time endpoint reaches 0 only if it hosts **inference components**, with `MinInstanceCount` 0 in managed instance scaling and 0 minimum copies. A step policy, triggered by an alarm on `NoCapacityInvocationFailures`, brings it back. Until capacity is ready, which takes minutes, requests fail. On an asynchronous endpoint they wait in the queue.

> **Exam trap.** `CPUUtilization` and `GPUUtilization` add up all processors: on a 4-GPU instance the maximum is 400%, so a target of 70 triggers far too early.

<!-- section: vpc-endpoints | objectives: 3.2.4 -->
## SageMaker AI endpoints in a VPC

Two network paths are independent, and the exam mixes them:

- **Container to your resources (outbound).** `VpcConfig` (subnets and security groups) in `CreateModel` creates network interfaces in your VPC, so that the container reaches a private database, for example.
- **Client to endpoint (inbound).** An **interface VPC endpoint** (AWS PrivateLink) for SageMaker Runtime lets an application in the VPC call `InvokeEndpoint` without crossing the internet. With private DNS, the code doesn't change.

| Symptom or need | Fix |
| --- | --- |
| Private subnets, the model can't be loaded from S3 | S3 **gateway** endpoint, associated with the subnets' route tables, with a policy that allows the bucket |
| The container calls another AWS service privately | Interface endpoint for that service |
| The container must reach a public API | NAT gateway |
| High availability | At least two subnets in different Availability Zones |
| Network interface creation is denied | `ec2:CreateNetworkInterface` and the related describe and delete permissions on the execution role |
| The container must make **no** network call | `EnableNetworkIsolation` set to `True` |

With network isolation, the container can't call even S3 and receives no AWS credentials. SageMaker AI still downloads the model artifacts itself, with the execution role. Without a VPC and without isolation, containers have internet access by default.

<!-- section: containers | objectives: 3.2.3 -->
## Build and maintain containers

Take the first option that works: AWS prebuilt image, then a `requirements.txt` where the framework container supports it, then an extended prebuilt image, then your own image adapted with a SageMaker toolkit, and last a fully custom container.

| Contract of an inference container | Value |
| --- | --- |
| Web server port | 8080 |
| Prediction | `POST /invocations`, answer within 60 seconds |
| Health check | `GET /ping`, HTTP 200 within 2 seconds |
| Model files | Under `/opt/ml/model`, read-only |
| Start-up | Healthy within 8 minutes, or endpoint creation fails |

For a large model, raise `ContainerStartupHealthCheckTimeoutInSeconds` instead of answering 200 before the model is loaded: a dishonest health check sends traffic to a container that can't serve. Use the exec form of `ENTRYPOINT` so that the process receives `SIGTERM`. In a GPU image, include the CUDA toolkit but **not** the NVIDIA drivers, which come from the host.

In Amazon ECR, use immutable tags or deploy by digest for repeatability, scan images, and expire old ones with a lifecycle policy.

> **Exam trap.** "The endpoint fails with a health check error" is rarely an IAM problem. Check the port, the `/ping` route, the load time and the logs in `/aws/sagemaker/Endpoints/` first.

<!-- section: programmatic-deployment | objectives: 3.2.5 -->
## Deploy programmatically

With Boto3 or the AWS CLI, the order is fixed:

1. `create_model`: image, model data in S3, execution role, optional `VpcConfig`.
2. `create_endpoint_config`: production variants, with instance type, count and weight.
3. `create_endpoint`, then wait for `InService`.
4. `invoke_endpoint`, on the separate `sagemaker-runtime` client.

With inference components the order changes: endpoint configuration without a model, then endpoint, then `create_inference_component`, which states the accelerators, CPU cores, memory and copy count for each model. The S3 bucket must be in the same Region as the model.

In version 3 of the SageMaker Python SDK, `ModelBuilder` builds and deploys:

```python
from sagemaker.serve import ModelBuilder

builder = ModelBuilder(
    image_uri=image_uri,
    s3_model_data_url="s3://amzn-s3-demo-bucket/model.tar.gz",
    role_arn=role_arn,
    instance_type="ml.g5.xlarge",
)
builder.build()
endpoint = builder.deploy(endpoint_name="churn", initial_instance_count=1)
```

An endpoint configuration can't be edited: to change anything, create a new one and call `update_endpoint`.

<!-- section: infrastructure-as-code | objectives: 3.2.2 -->
## Stacks and orchestration that share values

| Need | Mechanism |
| --- | --- |
| A stack uses the subnet IDs of the network stack, same account and Region | `Export` in `Outputs`, then `Fn::ImportValue` |
| The same across accounts or Regions | `Fn::GetStackOutput` |
| Several templates managed as one unit | Nested stacks (`AWS::CloudFormation::Stack`) |
| Infrastructure in Python or TypeScript | AWS CDK: pass one stack's object to another |
| Wait for a training job inside a state machine | Step Functions integration with `.sync` |
| Wait for a person or an external system | `.waitForTaskToken` |

An export name is unique per account and Region, and an exporting stack can't be deleted while another stack imports its value. In Step Functions, `.sync` works for SageMaker training, processing, tuning and transform jobs, but **not** for `CreateEndpoint`: poll `DescribeEndpoint` in a loop with a `Wait` state.

<!-- section: knowledge-bases | objectives: 3.2.7 -->
## Create and tune Bedrock knowledge bases

A **managed** knowledge base handles ingestion, storage, embedding and reranking. AWS recommends it unless you need control over the vector store. A **customer-managed** one uses your own store:

| Constraint | Vector store |
| --- | --- |
| Low latency, hybrid search, no cluster to run | OpenSearch Serverless |
| Existing PostgreSQL skills, SQL joins | Aurora PostgreSQL with pgvector |
| Very large, infrequently queried, lowest storage cost | Amazon S3 Vectors |
| Relationships between entities | Neptune Analytics (GraphRAG) |

Settings that decide questions:

- **Dimensions.** The index must have exactly the dimensions of the embedding model. Changing the embedding model means a new index and full re-embedding.
- **OpenSearch engine.** Use `faiss`; `nmslib` doesn't support metadata filtering here.
- **S3 Vectors.** Declare `AMAZON_BEDROCK_TEXT` and `AMAZON_BEDROCK_METADATA` as non-filterable when you create the index. Filterable metadata is limited to 2 KB per vector on a `CLASSIC` index and 40 KB on an `ENHANCED` one, the only mode in vector buckets created since September 30, 2026. Hierarchical chunking isn't recommended with this store.
- **Chunking** is fixed when the data source is created: default (about 300 tokens), fixed-size, hierarchical (small child retrieved, larger parent returned), semantic (extra model cost), none, or your own Lambda function.
- **Parsing.** The default parser reads text only. For tables, figures or scans, choose Bedrock Data Automation or a foundation model parser.

`StartIngestionJob` is incremental: only new, changed and deleted files are processed. For near-real-time updates of a few documents, use `IngestKnowledgeBaseDocuments`, and make the same change in the S3 source, or the next sync overwrites it.

<!-- section: retrieval-pipelines | objectives: 3.2.8 -->
## Retrieval pipelines that fit the need

| Business need | Setting |
| --- | --- |
| Finished answer with citations | `RetrieveAndGenerate` |
| Only the passages; your code builds the prompt | `Retrieve` |
| Questions on tables in a data warehouse | Structured data store with `GenerateQuery` (natural language to SQL) |
| Product codes and exact terms are missed | Hybrid search (keyword and vector) |
| Users see only their department's documents | Metadata filter in the query, from `.metadata.json` files |
| The right chunk is retrieved but ranked low | More results, then a **reranker** that keeps the best few |
| Several questions in one | Query decomposition |

By default, `Retrieve` returns up to 5 results. More results improve recall but add tokens, cost and noise: the usual pattern retrieves many, reranks, and sends few.

> **Exam tip.** The filter value must come from the authenticated session, never from the user's prompt. Asking the model to "ignore documents of other departments" isn't access control.

<!-- section: agent-state | objectives: 3.2.9 -->
## Agent state

| State | Where |
| --- | --- |
| Working context of a running session | AgentCore Runtime session, identified by `runtimeSessionId` |
| Conversation turns, across restarts | AgentCore Memory, short-term events |
| Preferences and facts across sessions | AgentCore Memory, long-term records produced by a **strategy** |
| Orders, approvals, other business state | Amazon DynamoDB or the system of record |
| Position in a deterministic workflow | Step Functions execution |

Each Runtime session has its own microVM. It stops after 15 minutes of inactivity by default, and its memory and local disk are then lost by default: write what must survive to AgentCore Memory, a database or a mounted Amazon EFS file system. Background work must report `HealthyBusy` on `/ping`, or the session looks idle.

Long-term memory is asynchronous: records appear some time after `CreateEvent`. A memory resource without a strategy stores events but never extracts long-term records.

> **Exam trap.** "The agent forgets the user's preferences the next day" calls for a long-term memory strategy, not a longer session timeout or a larger context window.

<!-- section: agent-infrastructure | objectives: 3.2.11 -->
## Deploy agentic workflow infrastructure

| Component | Role |
| --- | --- |
| AgentCore Runtime | Serverless hosting for agents and MCP servers, with session isolation |
| AgentCore Gateway | Turns APIs and Lambda functions into MCP tools, with inbound and outbound authorization |
| AgentCore Memory | Short-term and long-term state |
| AgentCore harness | Managed agent declared by configuration (model, tools, instructions), without orchestration code |
| Step Functions | Fixed order of steps, retries, human approval |

The Runtime container listens on 8080 at `/invocations` for HTTP agents, 8000 at `/mcp` for MCP servers, and 9000 for agent-to-agent (A2A) servers. The image must match the CPU architecture of the runtime, ARM64 by default: an "exec format error" means a build for the wrong one. Callers authenticate with SigV4 or an OAuth 2.0 token. Bedrock Agents Classic is closed to new customers: new designs use AgentCore.

<!-- section: gpu-scaling | objectives: 3.2.10 -->
## Scale GPU workloads

| Need | Answer |
| --- | --- |
| Large cluster for a training run with a fixed window | EC2 Capacity Blocks for ML |
| The same for SageMaker training jobs, HyperPod, inference endpoints or Studio apps | Flexible training plans (GPU and Trainium instances, up to 182 days, paid upfront) |
| Guaranteed GPUs in one zone, no end date | On-Demand Capacity Reservation, billed even when unused |
| Interruptible training with checkpoints | Spot |
| Several small models on one GPU instance | Inference components, each with its own share |
| Isolated GPU slices on Amazon EKS | MIG; time-slicing shares the GPU without memory isolation |
| Nodes that follow pending pods on EKS | Karpenter or EKS Auto Mode with several instance types |

Scale GPU inference on concurrency, queue depth or GPU utilization, never on CPU alone: a saturated GPU often sits beside an idle CPU. New GPU capacity is slow to arrive because of large images and model loading, so scale early and keep a minimum for latency-sensitive traffic. A quota increase gives permission to launch, not capacity: only a reservation secures GPUs.

<!-- section: key-points -->
## Key points

- Generative endpoints scale on high-resolution concurrency metrics; asynchronous ones on backlog per instance.
- Only endpoints with inference components (real-time) and asynchronous endpoints scale to 0.
- `VpcConfig` is outbound; PrivateLink to SageMaker Runtime is inbound; S3 needs a gateway endpoint; network isolation blocks everything.
- An inference container serves `/invocations` and `/ping` on port 8080.
- Boto3 order: model, endpoint configuration, endpoint; never edit a configuration, replace it.
- `Fn::ImportValue` stays in one account and Region; `CreateEndpoint` has no `.sync`.
- Index dimensions equal embedding dimensions; hybrid search for exact terms, reranking for order, metadata filters for access.
- Sessions are ephemeral; long-term memory needs a strategy.
- Reserve GPUs with Capacity Blocks, training plans or On-Demand Capacity Reservations.
