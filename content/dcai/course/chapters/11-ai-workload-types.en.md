Infrastructure decisions start with one question: what is the model doing? Training, inference, generative AI and retrieval-augmented generation (RAG) stress different parts of the data center, and the exam often gives you the workload and expects you to deduce the bottleneck. This chapter covers topic 1.1. It describes the four workload types, what each one needs from GPUs, network and storage, and the decisions between fine-tuning, RAG and a larger model. Main sources are the [Cisco AI POD for Enterprise Training and Fine-Tuning Design Guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html), the [FlexPod RAG design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_rag_nim.html) and the NVIDIA documentation.

<!-- section: workload-map | objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4 -->
## Four terms that are not on the same level

Topic 1.1 lists four items as if they were alternatives. They overlap:

| Term | What it names | Changes the model weights? |
| --- | --- | --- |
| Training | The phase that teaches a model from data | Yes |
| Inference | The phase that uses a trained model to answer | No |
| Generative AI | A class of models that produce new content. They are trained, then used for inference | Depends on the phase |
| RAG | An application pattern: inference with retrieved documents added to the prompt | No |

So a chatbot built on company documents is generative AI, RAG and inference at the same time. A fraud score computed for a card payment is inference, but not generative AI.

Cisco's page on [AI workloads](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-workloads.html) splits inference again. **Real-time inference** answers while a user waits. **Batch inference** processes large volumes when speed matters less. **Agentic** workloads chain several steps toward a goal, so one user request can trigger many inference calls.

> **Exam trap.** RAG is not a kind of training. If a stem says that the model must stay unchanged and must cite documents updated every day, RAG fits and fine-tuning doesn't.

<!-- section: training | objectives: 1.1.2 -->
## Training and fine-tuning

Training repeats the same loop: read a batch of data, compute predictions (forward pass), measure the error, compute gradients (backward pass), update the weights. When one GPU isn't enough, the job is spread over many, and the GPUs exchange data through **collective operations** such as AllReduce. The library is usually NCCL on NVIDIA GPUs.

Three properties explain nearly every design rule:

- **It is synchronous.** Each step ends with an exchange that every GPU waits for. Cisco puts it this way: ["If even one slow path exists in the network, all of the GPUs will stall"](https://www.cisco.com/c/en/us/solutions/collateral/silicon-one/evolve-ai-ml-network-silicon-one.html). The metric is **job completion time**, and it follows the slowest path, not the average one.
- **Its traffic is east-west, in few and large flows.** GPU servers talk to one another in synchronized bursts at line rate.
- **It is long.** A job that runs for days saves its state periodically in a **checkpoint**, so that a failure costs only the work done since the last one. Checkpoints are large writes; loading data is mostly reads. With [asynchronous saving](https://docs.nvidia.com/nemo-framework/user-guide/latest/nemotoolkit/checkpoints/dist_ckpt.html), the state is copied to host memory first and written to storage in the background, which shortens the interruption.

To compare delays, bring them to one step. A checkpoint that stops the job for 60 s every 1,000 steps costs 0.06 s per step, while a wait for training data counts in full at every step.

Training also needs more GPU memory than inference with the same model, because the GPUs hold gradients and optimizer state as well as the weights.

Few enterprises train a large model from scratch. They adapt one:

| Method | What is updated | Data and effort |
| --- | --- | --- |
| Pretraining from scratch | All weights, from random values | Very large corpus, largest cluster, longest job |
| Full fine-tuning (SFT) | [All parameters](https://docs.nvidia.com/nemo-framework/user-guide/25.07/sft_peft/peft_nemo2.html) of an existing model | Labeled examples of the task; memory needs close to those of training |
| Parameter-efficient fine-tuning (PEFT), for example LoRA | Small added adapters, often less than 1 % of the parameters. The base weights stay frozen | Same kind of examples, far less compute and storage |

LoRA is the first choice in most cases. [Full fine-tuning](https://docs.nvidia.com/nemo-helix/documentation/customizer-reference/tutorials/sft-customization-job) suits small models (1 to 8 billion parameters) and a fundamental change of behavior. In both cases, compare two curves: if the training loss falls while the validation loss stays flat or rises, the model is **overfitting**. Reduce the number of epochs or add data.

> **Exam tip.** Training and fine-tuning are usually offline jobs. An interruption is expensive but no customer sees it, and the last checkpoint limits the loss. Inference is production traffic: an interruption is an outage.

<!-- section: inference | objectives: 1.1.3 -->
## Inference

Inference sends an input through a model whose weights are fixed. For a small vision or scoring model, one request needs a fraction of a GPU. For a large language model (LLM), it runs in two phases:

| Phase | Work | Limited mainly by | Metric it drives |
| --- | --- | --- | --- |
| Prefill | Processes the whole prompt and fills the KV cache | Compute | **Time to first token (TTFT)** |
| Decode | Produces the output one token at a time | Memory bandwidth | **Inter-token latency (ITL)**, also called time per output token (TPOT) |

The [NVIDIA metric definitions](https://docs.nvidia.com/nim/benchmarking/llm/metrics) are worth knowing exactly. TTFT runs from the submission of the query to the first token received, so it includes queuing time, prefill time and network latency. End-to-end latency is TTFT plus generation time. For a TTFT of 0.5 s, an ITL of 25 ms and 400 output tokens:

```text
Generation time    = (400 - 1) x 0.025 s = 9.975 s
End-to-end latency = 0.5 s + 9.975 s     = 10.475 s
```

Two rules follow. A longer prompt raises TTFT. A longer answer raises end-to-end latency but not TTFT.

**Latency against throughput.** Serving several requests in one batch raises the total number of tokens per second, while each user waits longer. Throughput climbs with concurrency until the maximum batch size. Beyond it, requests queue: throughput stays flat and latency keeps rising.

**Memory decides whether the model fits.** Weights take the number of parameters times the bytes per parameter:

| Precision | Bytes per parameter | Weights of a 70-billion-parameter model |
| --- | --- | --- |
| FP16 or BF16 | 2 | 140 GB |
| FP8 or INT8 | 1 | 70 GB |
| FP4 | 0.5 | 35 GB |

Add the **KV cache**, which grows with context length (input and output tokens) and with the number of concurrent requests, and some overhead (NVIDIA's [Dynamo guide](https://docs.nvidia.com/dynamo/cli/model-deployment) recommends 10 to 15 %). In FP16, this model doesn't fit in one 96 GB GPU. There are two ways out: split one copy of the model over several GPUs, which is best done inside an NVLink domain, or use a lower precision (**quantization**) and check that accuracy stays acceptable.

> **Exam trap.** Adding replicas of a model raises the number of requests served. It never helps a model that doesn't fit: every replica needs room for all the weights.

Inference replicas are independent of one another, so an orchestrator can add or remove them as demand changes. Most of the traffic is north-south, on the frontend network. The exception is a model split across several servers, or a service that places prefill and decode on different servers. [Separate prefill and decode workers](https://docs.nvidia.com/dynamo/knowledge-base/concepts/system-architecture/disaggregated-serving) keep long prompts from blocking the generation of the other answers, and the KV cache then travels from the GPU memory of one worker to that of the other. In these cases, inference also needs a fast network between GPUs.

<!-- section: generative-ai | objectives: 1.1.4 -->
## Generative AI

NIST's [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) quotes this definition: models that "emulate the structure and characteristics of input data in order to generate derived synthetic content", such as text, images, audio or video. Most are **foundation models**, trained once on broad data and reused for many tasks.

| | Predictive AI | Generative AI |
| --- | --- | --- |
| Output | A class, a score, a forecast, a detected object | New text, code, image, audio |
| Typical question | Is this payment fraudulent? | Summarize this contract |
| Model size | Often fits in part of a GPU, sometimes on a CPU | Often fills one GPU or several |
| Cost of a request | Nearly constant | Varies with input and output tokens |
| Typical failure | Wrong prediction, measured against known answers | **Hallucination**: confident but false content. NIST calls it confabulation |

For infrastructure, the main change is variability. One user sends a ten-word question and the next one a whole contract, so capacity is planned in tokens per second and concurrent requests, not only in requests per second.

The same NIST profile describes **model collapse**: when training relies too much on synthetic data, data points disappear from what the new model produces, and its outputs become uniform. The training set needs original data.

> **Exam trap.** "Uses a GPU" doesn't mean "generative". Defect detection on a production line, demand forecasting and recommendations are predictive workloads.

<!-- section: rag | objectives: 1.1.1 -->
## Retrieval-augmented generation

An LLM knows what was in its training data, up to a cutoff date, and nothing about your internal documents. RAG supplies the missing facts at question time. It has two flows.

**Ingestion** (offline, repeated when documents change):

1. Extract text, tables and images from the documents.
2. Split the text into **chunks**.
3. Turn each chunk into a vector with an **embedding model**.
4. Store and index the vectors in a **vector database**, such as Milvus.

**Retrieval and generation** (online, for every question):

1. Embed the question with the same embedding model.
2. Search the vector database for the most similar chunks. [Hybrid search](https://docs.nvidia.com/rag/2.4.0/hybrid_search.html) adds a keyword search, which finds exact terms such as a part number.
3. Optionally **rerank** this pool of candidates and keep the best ones. Only the chunks that are kept lengthen the prompt.
4. Add those chunks to the prompt. This is the augmentation.
5. The LLM generates the answer, which can cite its sources.

Consequences for the infrastructure:

- Several models run side by side: embedding, reranking, LLM. In NVIDIA's [enterprise RAG architecture](https://docs.nvidia.com/reference-architectures/enterprise-rag-deployment-guide/enterprise-rag-on-enterprise-ra), the embedding service uses half a GPU, the reranker and the LLM one GPU each. That makes RAG a good candidate for GPU sharing (chapter 24).
- The search happens before the LLM starts, so retrieval time adds to the time to first token. The added chunks also lengthen the prompt, which lengthens prefill.
- The vector database needs low-latency storage and enough memory. The source documents need capacity.
- The documents are the sensitive part. Access rights must apply at retrieval, or the assistant will quote a file that the user may not open. OWASP recommends [permission-aware vector stores](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/).

> **Exam trap.** RAG reduces hallucinations but doesn't remove them. If retrieval returns the wrong chunk, the model answers confidently from the wrong source. Changing the embedding model also means embedding all documents again, because vectors from two models can't be compared.

<!-- section: choosing-a-workload | objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4 -->
## From requirement to workload, from workload to infrastructure

| Requirement | Answer |
| --- | --- |
| Answers must use documents that change daily | RAG |
| Answers must show their source | RAG |
| The model must adopt a tone, a format or a specialized vocabulary | Fine-tuning |
| Same goal, with little GPU memory and many variants to store | PEFT (LoRA) |
| Both a specialized style and current facts | Fine-tuning and RAG together |
| No existing model covers the domain, and a very large corpus is available | Pretraining |
| Score millions of records before morning | Batch inference: optimize throughput |
| Answer a caller in real time | Real-time inference: optimize TTFT and ITL |

| | Training | Inference | RAG |
| --- | --- | --- | --- |
| Main metric | Job completion time | Latency and throughput | Time to first token, answer relevance |
| Dominant traffic | Backend, east-west | Frontend, north-south | Frontend, plus calls between services |
| Storage pattern | Large reads, checkpoint writes | Load the model at start, then little | Low-latency vector search, document capacity |
| Scaling | More GPUs in one job | More replicas | Each service separately |
| After a failure | Restart from the last checkpoint | Other replicas take over | As inference, plus the vector database |

> **Exam tip.** When two designs look valid, ask who is waiting. If other GPUs are waiting, protect the backend network. If a person is waiting, protect latency and availability.

<!-- section: key-points -->
## Key points

- Training and fine-tuning change weights; inference and RAG don't. Generative AI is a class of models, not a phase.
- Training is synchronous: the slowest path sets the job completion time. Checkpoints limit the loss after a failure.
- PEFT trains small adapters and leaves the base weights frozen.
- TTFT covers queuing, prefill and network. ITL describes decoding. A longer prompt raises TTFT.
- Weights: parameters times bytes per parameter, then add the KV cache and overhead. Replicas add capacity, not room.
- RAG: extract, chunk, embed, index; then embed the question, search, rerank, augment, generate.
- RAG for facts that change, fine-tuning for behavior.
