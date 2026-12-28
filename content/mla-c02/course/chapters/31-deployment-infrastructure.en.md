Deployment questions describe a traffic pattern, a payload, a latency target and a budget, then ask for the hosting option. The limits decide: 4 MB or 25 MB, 60 seconds or one hour, GPU or not, scale to zero or not. This chapter covers SageMaker AI inference options, several models behind one endpoint, foundation model hosting, models trained elsewhere, agents and RAG configuration. Scaling metrics and infrastructure as code come in the next chapter.

<!-- section: inference-options | objectives: 3.1.3 -->
## The four SageMaker AI inference options

| Option | Payload and time limits | Traffic | Notes |
| --- | --- | --- | --- |
| **Real-time** | 25 MB; 60 s, 8 min with streaming | Steady, interactive, low latency | Persistent instances, CPU or GPU, automatic scaling |
| **Serverless** | 4 MB; 60 s | Intermittent, tolerates cold starts | 1 to 6 GB of memory, **no GPU**; no charge while idle |
| **Asynchronous** | 1 GB; up to 1 hour | Large inputs, long processing, queue | Input usually in S3, SNS notification, scales to zero instances |
| **Batch transform** | Whole datasets | Offline, scheduled | No endpoint; results in S3; instances stop at the end |

How to decide:

1. No need for an answer per request, full dataset available: **batch transform**.
2. Payload above 25 MB or processing longer than 60 seconds: **asynchronous**.
3. Idle periods, small payload, no GPU: **serverless**.
4. Otherwise: **real-time**.

Serverless restrictions appear often in distractors: no GPU, no VPC configuration, no multi-model endpoint, no data capture, no multiple variants, no inference pipeline. The concurrency limit is 200 per endpoint. **Provisioned Concurrency** keeps environments warm for predictable peaks. A real-time endpoint can't be converted to serverless.

With asynchronous inference, the client calls `InvokeEndpointAsync` with the S3 location of the input, or with an inline body of up to 128,000 bytes. Requests are queued, so a scale-up from zero delays them but doesn't lose them.

> **Exam trap.** A GPU model with sporadic traffic isn't a serverless case. If a delay is acceptable, choose asynchronous inference with scaling to zero. For nightly scores on a million rows, an endpoint is waste: use batch transform.

<!-- section: compute-targets | objectives: 3.1.1 -->
## Choosing the compute and the target

| Target | Choose it when |
| --- | --- |
| SageMaker AI endpoint | Managed ML hosting: variants, scaling, guardrails, shadow tests |
| Amazon Bedrock | Foundation model through an API, no instances |
| AWS Lambda | Small CPU model, short event-driven calls; standard functions have no GPU, up to 10,240 MB of memory and a 10 GB image |
| Amazon ECS (with Fargate) | Existing container platform, simple operation, CPU inference |
| Amazon EKS | Kubernetes standard already in the company, portable tools |
| SageMaker HyperPod | Very large models trained and served on a persistent cluster |
| AWS Batch | Containerized offline jobs |

| Hardware | Workload |
| --- | --- |
| CPU instances | Trees, linear models, small networks, preprocessing |
| GPU instances | Deep learning, LLMs, images |
| AWS Inferentia | Deep learning inference at a lower cost, model compiled with Neuron |
| AWS Trainium | Training and inference of large models, also with Neuron |

To choose an instance with facts, **SageMaker Inference Recommender** load-tests a predictive model on several instance types. For generative models, SageMaker AI **inference recommendations** benchmark configurations and report time to first token, inter-token latency, throughput and cost, for one goal: cost, latency or throughput.

> **Exam trap.** Fargate tasks have no GPU. A GPU container on ECS needs EC2-based capacity. For the same model with the least operations, a SageMaker AI endpoint is the usual answer.

<!-- section: endpoint-patterns | objectives: 3.1.2 -->
## Several models behind one endpoint

| Pattern | Models | Call | Use it when |
| --- | --- | --- | --- |
| **Multi-model endpoint** | Many models, **same framework**, one shared container, loaded from S3 on demand | `TargetModel` | Hundreds of similar models, many rarely used |
| **Multi-container, direct** | Up to 15 **different** containers | `TargetContainerHostname` | A few models with different frameworks |
| **Multi-container, serial** (inference pipeline) | 2 to 15 containers in sequence | One call | Preprocessing, prediction, postprocessing |
| **Inference components** | Each model has its own CPU, GPU, memory and copies | Component name | Several FMs share GPUs, each scaled separately |
| **Production variants** | Versions of one model, each on its instances | Weights or `TargetVariant` | A/B test |

- In a multi-model endpoint, the first call to a model that isn't in memory suffers a **cold start**. A model with constant heavy traffic or strict latency deserves its own endpoint. Adding a model only requires a new artifact in the S3 prefix.
- An inference pipeline applies the same preprocessing in training and inference, which removes training-serving skew. Its containers run on the same instances.
- With inference components, an endpoint can **scale to zero** instances. Requests then fail while capacity comes back, which takes minutes; asynchronous inference queues them instead.
- **Adapter inference components** serve several LoRA adapters over one base model: one fine-tuned behavior per customer without one endpoint each.

Creation order: `CreateModel` (image, artifact, role), `CreateEndpointConfig` (variants, instances), `CreateEndpoint`. An update with a new configuration keeps the endpoint name.

**Orchestrators** run the steps around the endpoint: SageMaker Pipelines for ML workflows with lineage and Model Registry, AWS Step Functions for workflows across AWS services, Amazon MWAA for teams that already use Apache Airflow, and Kubernetes on EKS for container platforms.

> **Exam trap.** "500 models, one per store, same XGBoost framework, low traffic each" means a multi-model endpoint. "One scikit-learn preprocessor followed by one PyTorch model" means an inference pipeline. Multi-container direct mode suits neither.

<!-- section: bedrock-capacity | objectives: 3.1.4, 3.1.7 -->
## Serving foundation models on Amazon Bedrock

| Need | Option |
| --- | --- |
| Variable traffic, pay per token | On-demand, Standard tier |
| Interactive requests that must be processed first, without a reservation | **Priority** tier (higher price) |
| Work that tolerates longer processing, discount | **Flex** tier |
| Predictable critical volume, reserved tokens per minute | **Reserved** tier (1 or 3 months), overflow to Standard |
| Dedicated throughput billed by the hour | **Provisioned Throughput** in Model Units (no commitment, 1 or 6 months) |
| Large offline dataset | **Batch inference**, S3 to S3, 50% below on-demand for supported models |
| Throttling at peaks, one Region too small | **Cross-Region inference** profile |

The tier is chosen per request with the `service_tier` parameter. Batch inference and inference profiles can't be used with Provisioned Throughput.

The model identifier decides where a request is processed: the plain model ID stays in one Region, a prefix such as `us.` or `eu.` stays in the geography, and `global.` can go anywhere. Some models are offered only through a profile.

A model fine-tuned in Bedrock can be served with a **custom model deployment** (on-demand, for supported base models and Regions) or with Provisioned Throughput. In both cases, the application passes the resulting ARN as `modelId`.

The **Converse** API gives the same request format for all supported models; `InvokeModel` uses the native format of each model. Converse makes a later change of model easier. An application written with the OpenAI SDK can keep it: change the base URL, the API key and the model name.

> **Exam trap.** Priority is about processing order for each request and needs no commitment; Reserved and Provisioned Throughput reserve capacity. For a nightly job on 200,000 documents, batch inference beats any reserved capacity.

<!-- section: fm-hosting | objectives: 3.1.4, 3.1.7 -->
## Hosting a foundation model on SageMaker AI

Choose SageMaker AI when you need an open-weight model that Bedrock doesn't offer, control of the instance type, the container or the network, or a steady load that keeps GPUs busy.

- **SageMaker JumpStart** deploys an open-weight model in a few clicks or lines of code, to an endpoint or to an existing HyperPod cluster with idle GPUs.
- **Amazon Bedrock Marketplace** deploys a model from its catalog on a SageMaker-managed endpoint, but the application calls it through Bedrock APIs.
- **Large Model Inference (LMI) containers** serve LLMs with continuous batching, quantization and tensor parallelism.

First estimate the memory. The weights take roughly parameters × bytes per parameter: 7 billion parameters in 16-bit precision need about 14 GB, plus the KV cache, which grows with context length and concurrency.

| Problem | Optimization |
| --- | --- |
| Model too large for one GPU | Tensor parallelism over several GPUs |
| Reduce memory and cost, small quality loss accepted | Quantization (8-bit, 4-bit) |
| Reduce latency without quality loss | Speculative decoding (a small draft model proposes tokens) |
| Better throughput with many users | Continuous batching |
| Specific hardware (GPU, Inferentia, Trainium) | Ahead-of-time compilation |
| New instances start slowly because of model loading | Fast model loading |

> **Exam trap.** Quantization can lower accuracy: evaluate the model again. More instances raise throughput, not the speed of a single response.

<!-- section: external-models | objectives: 3.1.5 -->
## Deploying models built outside AWS

| Model | Destination |
| --- | --- |
| LLM of a supported architecture (Llama, Mistral, Qwen and others), Hugging Face format | **Bedrock Custom Model Import** |
| scikit-learn, XGBoost, PyTorch or TensorFlow model | SageMaker AI endpoint with the framework image |
| Unsupported LLM architecture, embedding model, control of the GPU | SageMaker AI endpoint, usually with an LMI container |
| Proprietary server or library | Your own container on SageMaker AI |

**Custom Model Import**: files in S3 (`.safetensors` weights, `config.json`, tokenizer files), under 200 GB for text models and 100 GB for multimodal ones, context under 128K tokens. It serves on demand, without instance management. Billing is per Custom Model Unit and active copy, in 5-minute windows. After inactivity, the model is unloaded and the first call can return `ModelNotReadyException`: retry with backoff. Batch inference and embedding models aren't supported.

**SageMaker AI**: package the artifact as `model.tar.gz`, place it in S3 in the endpoint's Region, supply an inference script if needed, then create the model. A custom container must listen on port **8080**, answer `GET /ping` for health and `POST /invocations` for predictions. `ModelBuilder` in the SageMaker Python SDK automates the packaging, including for models registered in MLflow; an `InferenceSpec` adds your own loading and request code.

> **Exam trap.** Custom Model Import isn't for an XGBoost model or an embedding model. If the stem asks for the Bedrock API with your own fine-tuned Llama weights and no servers, import is the answer; if it asks to choose the GPU instance, use SageMaker AI.

<!-- section: agents | objectives: 3.1.6 -->
## Deploying agents and connecting tools

Amazon Bedrock Agents Classic no longer accepts new customers. New agents use **Amazon Bedrock AgentCore**.

| Need | Component |
| --- | --- |
| Agent defined by configuration, no loop to code | AgentCore harness |
| Your own code, any framework (Strands Agents, LangGraph...) | AgentCore Runtime |
| Existing APIs, Lambda functions and MCP servers exposed as tools | AgentCore Gateway |
| Context within a session and facts across sessions | AgentCore Memory (short-term, long-term) |
| Credentials to call third-party services | AgentCore Identity |
| Deterministic rules on tool calls | AgentCore Policy (Cedar) |
| Run code or browse the web in isolation | Code Interpreter, Browser |

Runtime isolates each session in its own microVM, for up to 8 hours, with a 15-minute idle timeout by default. Each update creates an immutable **version**. The `DEFAULT` endpoint follows the latest version; a named endpoint such as `prod` changes only when you update it, so a rollback means pointing it to the previous version.

| Protocol | Connects | Port in Runtime |
| --- | --- | --- |
| HTTP | Application to agent | 8080, `/invocations` |
| **MCP** (Model Context Protocol) | Agent to tools and data | 8000, `/mcp` |
| **A2A** (Agent2Agent) | Agent to agent, with Agent Cards | 9000 |
| **AG-UI** | Agent to user interface | 8080 |

> **Exam trap.** MCP connects an agent to **tools**; A2A connects an agent to **other agents**. To expose an existing REST API to agents without rewriting it, add it as a target in AgentCore Gateway.

<!-- section: rag-configuration | objectives: 3.1.8 -->
## Configuring RAG in production

| Setting | Choice |
| --- | --- |
| API | `Retrieve` for chunks only; `RetrieveAndGenerate` for an answer with citations |
| `numberOfResults` | 5 by default; higher for recall, lower for cost |
| `overrideSearchType` | `SEMANTIC`, or `HYBRID` when exact terms matter and the vector store supports it |
| Metadata filter | `equals`, `in`, `greaterThan`, `listContains` (attribute that is a list), combined with `andAll` or `orAll` |
| Reranker | Reorders the candidates and keeps the best ones; can consider only selected metadata |
| Query decomposition | Splits a complex question into sub-queries |
| Prompt template, inference parameters | `$current_time$` for questions about today; higher `maxTokens` for answers that are cut off |
| Guardrail | Applied to the generated answer |

```json
{
  "vectorSearchConfiguration": {
    "numberOfResults": 20,
    "overrideSearchType": "HYBRID",
    "filter": {
      "andAll": [
        { "equals": { "key": "department", "value": "claims" } },
        { "greaterThan": { "key": "year", "value": 2024 } }
      ]
    }
  }
}
```

A typical order is: filter, retrieve about 20 candidates, rerank, send the best 5 to the model. The reranker adds a call but shortens the prompt. For files in S3, metadata comes from a companion file named after the document with the suffix `.metadata.json`.

Without a knowledge base, the `Rerank` operation reorders the results of your own search engine, and `RetrieveAndGenerate` with `EXTERNAL_SOURCES` answers questions about one document.

Set filters in the application from the authenticated user's attributes. A filter written in the prompt isn't access control.

> **Exam trap.** A reranker can only reorder what was retrieved. If the right passage isn't among the candidates, change the chunking, the search type or the number of results first.

<!-- section: key-points -->
## Key points

- Real-time: 25 MB and 60 s. Serverless: 4 MB, no GPU. Asynchronous: 1 GB and 1 hour. Batch transform: no endpoint.
- Multi-model: same framework, many models. Multi-container: different frameworks. Serial mode: pipeline.
- Inference components allocate GPUs per model and allow scaling to zero.
- Bedrock: Flex for discount, Priority for speed, Reserved or Provisioned Throughput for capacity, batch for offline work.
- Custom Model Import takes supported LLM architectures; everything else goes to SageMaker AI.
- AgentCore Runtime hosts agents; MCP is for tools, A2A for agents.
- Filter, retrieve wide, rerank, then generate.
