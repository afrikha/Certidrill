Many exam scenarios don't need a model trained from scratch. A pretrained API already reads invoices, labels images and translates text; a foundation model from **Model Garden** on Gemini Enterprise Agent Platform summarizes, extracts, generates images or video and reasons over documents. The engineer's job is to pick the right model or API for the task, adapt it with the lightest technique that works (prompting, grounding, tuning), and run it at the right cost, latency and availability. This chapter covers the selection in Model Garden, the industry APIs, building and tuning solutions on Gemini and other models, and the levers that optimize a Gemini application.

<!-- section: model-garden-selection | objectives: 1.2.1 -->
## Selecting a model in Model Garden

**Model Garden** is the catalog of models on Agent Platform. It holds three families:

| Family | Examples | How you use them |
| --- | --- | --- |
| Google first-party models | Gemini (text, code, images, audio, video, documents as input), Gemini image models, Veo (video generation), embedding models, Gemma (open weights) | Managed API, billed per token or per output |
| Partner models | Models from Anthropic, Meta, Mistral AI and others offered as a service | Managed API (models as a service, MaaS), billed per use |
| Open models | Gemma, Llama, Qwen, models imported from Hugging Face | Managed API for some, or self-deployed on your own endpoint |

Selection criteria, in the order the exam usually applies them:

1. **Task and modality.** Text in and text out, image or video understanding, image generation, video generation, embeddings for search, code.
2. **Quality on your data.** Read the model card, then evaluate candidates on a representative dataset with **Evals** (the Gen AI evaluation service): computed metrics (exact match, ROUGE, BLEU) or model-based metrics where an LLM judges fluency, groundedness or instruction following, side by side.
3. **Latency and cost.** Smaller models (Flash, Flash-Lite) answer faster and cost less per token than larger ones; choose the smallest model that meets the quality bar.
4. **Context and features.** Context window size, structured output, function calling, grounding support, tuning support.
5. **Constraints.** Region and data residency, licence terms of open models, need for custom weights, private networking. Self-deployed **partner** models are not an option for private networking: their weights can't be exported and they are served only from a shared public endpoint.

Serving a Model Garden model:

| Criterion | Managed API (MaaS) | Self-deployed (your endpoint) |
| --- | --- | --- |
| Infrastructure | Google provisions, scales and maintains GPUs or TPUs | You choose the machine type and accelerators (for example NVIDIA L4 or H100 GPUs, TPUs) |
| Best for | Prototyping, variable or bursty traffic, standard models, minimal operations | Custom or fine-tuned weights, predictable high-volume traffic, control over hardware and location, strict residency or security requirements |
| Customization | Standard foundation model | Custom weights, custom serving container, pre- and post-processing logic |
| Cost model | Pay as you go per use | You pay for the deployed resources; can lower total cost at high, steady volume |
| Serving software | Managed | Prebuilt optimized containers (vLLM, Hex-LLM, TGI, SGLang, TensorRT-LLM) or a custom vLLM container |

> **Exam trap.** Choosing the largest model "for best quality" is rarely the answer when the stem states a latency or cost requirement. Evaluate a smaller model on the task first; move up only if it fails the quality bar.

> **Exam tip.** "Use the open model with the weights we fine-tuned" or "the model must run in our VPC on hardware we control" points to self-deployment of an open model from Model Garden. "Prototype quickly with no infrastructure" points to the managed API.

<!-- section: industry-apis | objectives: 1.2.2 -->
## Building with industry-specific AI APIs

Pretrained APIs solve common tasks with a REST call and no training data. They are the least-effort answer when the task matches what the API does.

**Document AI** turns documents into structured data with **processors**:

| Processor | Use |
| --- | --- |
| Enterprise Document OCR | Text, including handwriting, from scanned documents in over 200 languages, with quality assessment |
| Form Parser | Key-value pairs, checkboxes, tables and generic entities from forms |
| Layout Parser | Text, tables and lists with structure, and context-aware chunks for retrieval-augmented generation (PDF, HTML, DOCX, PPTX, XLSX) |
| Custom Extractor | Fields specific to your documents, using generative AI (few or no training examples) or a trained custom model |
| Custom Classifier, Custom Splitter | Assign a document type; split a multi-document PDF into its documents |
| Pretrained parsers | Specialized documents: bank statements, pay slips, W-2 forms, US driver licenses, expenses, identity document proofing |

A typical pipeline: documents land in Cloud Storage, an event triggers a Cloud Run function or a workflow that calls the processor, extracted fields go to BigQuery, and low-confidence fields go to a human review step.

**Vision API** analyzes images: label detection, object localization, text detection (`TEXT_DETECTION` for text in photos, `DOCUMENT_TEXT_DETECTION` for dense text and documents), face detection (no identity recognition), landmark and logo detection, SafeSearch for explicit content, image properties.

**Cloud Translation** comes in two editions:

| Need | Edition |
| --- | --- |
| Translate short strings with the standard neural model (NMT) | Basic |
| Enforce terms (product names, legal vocabulary) with a **glossary** | Advanced |
| Translate whole documents keeping their format, or large batches from Cloud Storage | Advanced (document and batch translation) |
| Use the Translation LLM, adaptive translation from example pairs, or customized models | Advanced |

| Requirement | Choose |
| --- | --- |
| Extract totals and line items from supplier invoices, no ML team | Document AI (Custom Extractor or a pretrained parser) |
| Read text from shop signs in photos | Vision API text detection |
| Flag adult or violent user-uploaded images | Vision API SafeSearch |
| Translate support articles with fixed product terminology | Cloud Translation Advanced with a glossary |
| Classify images into your own 20 defect types | AutoML image classification (chapter 11), or Gemini with examples; the Vision API labels are generic |
| Answer free-form questions about a contract | Gemini with the document in the prompt, or Layout Parser chunks plus retrieval |

> **Exam trap.** The Vision API returns generic labels ("vehicle", "wheel"); it doesn't learn your own categories. When the stem lists company-specific classes, the answer is a trained model (AutoML image) or a Gemini model with examples, not the Vision API alone.

<!-- section: build-and-tune | objectives: 1.2.3 -->
## Building solutions and tuning models for specific use cases

Adapt a foundation model with the lightest technique that meets the requirement:

| Technique | What it changes | Use when |
| --- | --- | --- |
| Prompt design | Instructions, system instructions, few-shot examples, output schema | Always first: limited labeled data, fast iteration, a baseline |
| Structured output and function calling | Response follows a JSON schema; the model calls your APIs | Results feed code; the model must act or look up live data |
| Grounding | Adds facts at request time: Google Search, Google Maps, Agent Search, your own search API, or your documents through retrieval (RAG Engine, Vector Search, BigQuery vector search) | Answers need current, private or citable facts |
| Supervised fine-tuning | Trains a parameter-efficient adapter on input-output pairs | A consistent format, style or domain task that prompting can't reach; about 100+ quality examples |
| Preference tuning | Learns from pairs of a preferred and a dispreferred response | Align tone or quality with human preferences, after supervised tuning |
| Reinforcement learning fine-tuning | Optimizes responses against reward functions | Tasks with a checkable outcome (code that runs, an exact answer) |

Tuning facts for Gemini on Agent Platform:

- Supervised fine-tuning accepts text, image, audio, video and document examples; typical datasets have hundreds to thousands of examples. It is available on several Gemini versions (2.5 Pro, 2.5 Flash and Flash-Lite, 3.x Flash and Flash-Lite); preference tuning (hundreds to thousands of pairs) and reinforcement learning fine-tuning (dozens to a few hundred prompts) on fewer versions. Supervised fine-tuning is the method to rely on in an exam answer; check the current launch stage of preference tuning and reinforcement learning fine-tuning before using them in production.
- Tuning uses parameter-efficient adapters: cheaper and faster than full fine-tuning, which updates every parameter and needs more compute for both tuning and serving.
- Training data must look like production prompts. Fix data quality before adding volume.
- A tuned model can cut inference cost and latency, because long instructions and few-shot examples are no longer needed in each prompt.
- Open models in Model Garden can be tuned with supervised or distillation fine-tuning, typically with LoRA or QLoRA adapters, then self-deployed. Embedding models and the Translation LLM also support tuning.

Generative media:

| Need | Model |
| --- | --- |
| Generate or edit images from text | Gemini image models. **Imagen** models were retired on Google Cloud on June 30, 2026; the exam guide still names Imagen, so recognize it as the former image-generation family |
| Generate video clips from text or an image | Veo |
| Use a partner or open model without managing servers | Models as a service from Model Garden, same API style and billing per use |

Typical solution patterns:

| Use case | Design |
| --- | --- |
| Customer-support assistant answering from the knowledge base | Gemini + grounding on indexed documents, system instructions for tone, citations in the answer |
| Extract fields from varied emails into a fixed JSON format | Gemini with structured output; tune only if accuracy stays too low |
| Classify millions of product descriptions into a company taxonomy | Few-shot prompt evaluated with Evals; supervised tuning of a Flash model if the prompt plateaus; batch inference |
| Marketing visuals in brand style | Gemini image generation with reference images and safety settings |

> **Exam trap.** Tuning is not the fix for hallucinated or outdated facts: grounding is. Tuning is not the first step either: the recommended order is prompt, evaluate, then tune when a sizable labeled dataset exists and prompting has plateaued.

<!-- section: gemini-optimization | objectives: 1.2.4 -->
## Optimizing Gemini applications for cost, latency and availability

Gemini on Agent Platform offers several **consumption options**:

| Option | Behavior | Use for |
| --- | --- | --- |
| Standard PayGo | Pay per token, no commitment; shared capacity, so requests can be throttled (HTTP 429) at peaks | Default for everyday and variable traffic; traffic above a Provisioned Throughput baseline |
| Priority PayGo | Premium per-token price, priority processing, higher reliability; available on the `global`, `us` and `eu` endpoints | Important workloads that need more reliability than Standard without a commitment, including with EU or US data residency |
| Flex PayGo (**Preview**) | Half the Standard PayGo price, slower responses and more throttling accepted; `global` endpoint only, not regional or multi-regional | Latency-tolerant experiments only: as a Preview offering it is never the exam answer; use batch inference for discounted production work |
| Batch inference | Asynchronous jobs from a file (Cloud Storage or BigQuery) at a 50 % discount | Large backlogs where results can wait |
| Provisioned Throughput | Reserved throughput for a commitment (1 week, 1 month, 3 months, 1 year), longer commitments cheaper | Critical, steady, always-on workloads that need consistent latency and an SLA |

Levers by goal:

| Goal | Levers |
| --- | --- |
| Lower cost | Smallest model that meets quality (Flash-Lite, Flash); **context caching** for large content reused across requests (put the common content at the start of the prompt); batch inference for non-interactive work; size Provisioned Throughput to a percentile of traffic, not the peak, and let PayGo absorb the rest; shorter prompts, a tuned model instead of long few-shot prompts |
| Lower latency | Shorter prompts (faster time to first token); `max_output_tokens` and concise instructions; a limited thinking budget; **streaming** responses for perceived speed; Provisioned Throughput for consistent latency; a smaller model |
| Higher availability | Exponential backoff with retries on 429 errors; Provisioned Throughput plus PayGo spillover; the **global endpoint**, which draws on global capacity and reduces regional throttling (not when data must be processed in a specific location); smoothing traffic spikes; monitoring token consumption and adding throughput before known events |

| Scenario | Answer |
| --- | --- |
| Nightly summarization of 2 million reviews, results by morning | Batch inference |
| Customer-facing chat with a strict latency SLO and steady traffic | Provisioned Throughput, PayGo for overflow, streaming |
| Many questions about the same 500-page manual | Context caching of the manual |
| Frequent 429 errors at regional peaks, no residency constraint | Global endpoint plus retries with exponential backoff |
| Same traffic, but data must stay in the EU | Regional endpoint in the EU with Provisioned Throughput (or Priority PayGo on the `eu` endpoint without a commitment); the global endpoint doesn't meet the residency requirement |

> **Exam trap.** Retrying immediately in a tight loop after a 429 makes throttling worse. The documented pattern is exponential backoff, and for critical applications reserved capacity rather than PayGo alone.

<!-- section: key-points -->
## Key points

- Model Garden: first-party (Gemini, Veo, Gemma, embeddings), partner and open models; select by task, quality on your data (Evals), latency, cost, features and constraints.
- Managed API (MaaS) for minimal operations and bursty traffic; self-deployment for custom weights, hardware control, residency and steady high volume.
- Pretrained APIs first when they fit: Document AI processors for documents, Vision API for generic image analysis, Cloud Translation Advanced for glossaries, documents and batches.
- Adapt in order: prompt, structure, ground, then tune. Tune for behavior and format; ground for facts. Imagen is retired; Gemini image models and Veo cover image and video generation.
- Cost: smaller model, context caching, batch inference, right-sized Provisioned Throughput (Flex PayGo is Preview, global only). Latency: short prompts, output limits, streaming, Provisioned Throughput. Availability: backoff, Provisioned Throughput with PayGo spillover, global endpoint when residency allows.
