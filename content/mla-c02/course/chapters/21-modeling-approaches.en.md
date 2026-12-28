Before any training job, the exam asks what kind of model the problem needs: a managed AI service, a traditional ML model, a foundation model (FM) used as it is, an FM with retrieval, or a customized FM. The right answer is the least complex option that meets every stated requirement: labeled data available, explainability, latency, freshness of knowledge, cost per request. This chapter gives the decision tables; training and customization details follow in the next chapter.

<!-- section: build-or-buy | objectives: 2.1.4 -->
## From managed service to custom model

| Option | Effort | Choose it when | Limits |
| --- | --- | --- | --- |
| AWS AI service (Textract, Comprehend, Transcribe...) | Lowest: one API call, no training data | The task is a common one and the service output fits | Little control over the model |
| FM on Amazon Bedrock | Prompts, no infrastructure to manage | Generation, summarization, reasoning, extraction from varied text | Priced by use, output isn't deterministic |
| FM on Bedrock with RAG or customization | Data pipeline or training data | Private knowledge, or a specific behavior | More components to evaluate |
| Pre-trained model from SageMaker JumpStart | Deploy or fine-tune on your own endpoint | You need an open-weight model, a chosen instance type, or control of the hosting | You pay for the endpoint while it runs |
| SageMaker AI built-in algorithm | Data and hyperparameters, no code | Tabular, time series, anomaly, image or text task on your data | Only the listed algorithms |
| Script mode on a supported framework | Your training script | Custom architecture in PyTorch, TensorFlow, scikit-learn, XGBoost | You maintain the code |
| Your own container | Highest | A language or package that no framework image covers | You maintain image, training and serving |

AWS ranks its own implementation options in that order of effort: pre-trained models, built-in algorithms, framework images, custom images. SageMaker Canvas and Autopilot (AutoML) sit beside built-in algorithms: they choose and tune the algorithm for you on tabular data.

> **Exam trap.** "Least operational overhead" plus a common task (read invoices, detect sentiment, transcribe calls) means an AI service, not an FM and not a custom model. The custom route wins only when a stated requirement rules out the service, such as labels that it doesn't know or a model that must be explained feature by feature.

<!-- section: ai-services | objectives: 2.1.8 -->
## AWS AI services by business problem

| Business problem | Service |
| --- | --- |
| Text, tables, forms, invoices or identity documents from scans | Amazon Textract |
| Entities, sentiment, key phrases, language or PII in plain text; custom text classifier without ML skills | Amazon Comprehend |
| Medical conditions, medications and PHI in clinical notes, linked to ICD-10-CM or RxNorm | Amazon Comprehend Medical |
| Objects, faces, text or unsafe content in images and video; your own logos or parts (Custom Labels) | Amazon Rekognition |
| Speech to text, call transcripts | Amazon Transcribe |
| Text to speech | Amazon Polly |
| Translation | Amazon Translate |
| Voice or text chatbot with intents and slots | Amazon Lex |
| Product or content recommendations from user interactions | Amazon Personalize |
| Structured output from documents, images, audio and video through one API | Amazon Bedrock Data Automation |

Services are chained: Transcribe then Comprehend gives the sentiment of recorded calls; Textract then Comprehend finds entities in scanned contracts; Transcribe, Translate and Polly give a spoken translation.

Textract now has two parts. **Textract Core** offers synchronous responses, cell-level tables and all key-value pairs of a form. **Textract Insights** is an asynchronous generative AI feature that splits mixed packets, fills your own schema and returns Markdown for RAG, in a limited set of Regions.

Some features no longer accept new customers: Comprehend topic modeling, event detection and prompt safety classification, Rekognition streaming video events and batch image content moderation. Amazon Kendra, Amazon Forecast and Amazon Fraud Detector are closed too. For new work, the replacements to think of are SageMaker AI topic algorithms (LDA, NTM) or an FM for topics, an FM for events, Bedrock Guardrails for prompt safety, Bedrock Knowledge Bases for enterprise search, and SageMaker AI or Canvas for forecasts and fraud models.

> **Exam trap.** Textract reads the document; Comprehend understands the text. A scanned PDF that needs entity detection usually needs both. Rekognition detects text in photos (signs, plates), but it doesn't return the tables or key-value pairs of a form.

<!-- section: traditional-ml | objectives: 2.1.3, 2.1.6 -->
## Choosing a traditional ML model

Start with the target variable, then apply the constraints.

| Problem | Candidate algorithms |
| --- | --- |
| Binary or multiclass classification, regression on tables | XGBoost, LightGBM, CatBoost, Linear Learner, k-NN, AutoGluon-Tabular |
| Sparse, high-dimensional interactions (clicks, recommendations) | Factorization Machines |
| Many related time series | DeepAR |
| Anomaly detection without labels | Random Cut Forest |
| Suspicious IP address for a user or account | IP Insights |
| Groups without labels | K-Means |
| Fewer dimensions | PCA |
| Topics in documents | LDA, Neural Topic Model |

| Requirement | Prefer | Avoid |
| --- | --- | --- |
| Each decision must be explained to a regulator | Linear or logistic regression, shallow decision tree | Deep network, large ensemble |
| Best accuracy on medium-sized tables | Gradient-boosted trees | Deep network by default |
| Images, audio, long text | Deep learning, transfer learning from a pre-trained model | Training from scratch on little data |
| Very low latency, low cost, structured input | Small traditional model | LLM |
| Few labels | Pre-trained model with fine-tuning, or an FM with few-shot prompts | Large network from scratch |
| Hundreds of related series, some with little history | DeepAR (one global model) | One ARIMA model per series |

**Performance, training time and cost** pull against each other. A deeper network or a larger tuning job can add a fraction of a point of accuracy for many times the compute. The usual levers:

- Set a simple baseline first (linear model, small XGBoost). A complex model is justified only by its gain over that baseline.
- Train on a sample to discard weak candidates, then use the full dataset for the best ones.
- Start from a pre-trained model: transfer learning needs less data and fewer epochs.
- Use GPUs only when the algorithm benefits. Built-in XGBoost trains on CPUs, where it is limited by memory rather than compute, so a general-purpose instance suits it better than a compute-optimized one; recent versions also train on GPUs.
- Use Managed Spot Training for interruptible jobs: up to 90% less than on-demand.
- Include the retraining frequency. A model retrained every day must be cheap to train, even if a heavier one scores slightly higher.

JumpStart **solution templates** (demand forecasting, fraud detection and others) deploy a complete example workflow, but they exist only in Studio Classic, which is closed to onboarding. For a new project, the current starting points are JumpStart pre-trained models and SageMaker Canvas.

> **Exam trap.** An LLM is a poor choice to predict churn or credit risk from a table: costlier, slower and harder to explain than gradient-boosted trees. "Generative AI" in a stem doesn't make every task a generative one.

<!-- section: fm-selection | objectives: 2.1.1, 2.1.7 -->
## Selecting a foundation model on Amazon Bedrock

Filter first, then measure:

1. **Hard filters**: input and output modalities, context window, languages, Region and data residency, required features (tool use, structured output, fine-tuning, batch), license terms.
2. **Quality on your task**: run Amazon Bedrock evaluations on a prompt dataset that looks like production. Public benchmarks only help to build a short list.
3. **Latency and cost** at the expected volume: time to first token, tokens per second, price per input and output token.
4. **Choose the smallest model that passes the quality threshold**, not the best score.

| Lever | Quality | Latency | Cost |
| --- | --- | --- | --- |
| Larger model | Better on complex reasoning | Slower | Higher per token |
| Smaller or distilled model | Enough for narrow tasks | Faster | Lower |
| Shorter prompt, fewer retrieved chunks | Risk of missing context | Faster | Lower |
| Maximum output tokens, stop sequences | Risk of truncated answers | Faster | Lower |
| Prompt caching of a repeated prefix | Same | Faster | Lower for the cached part |
| Streaming the response | Same | Same total time, first token shown sooner | Same |
| Batch inference | Same | Asynchronous | 50% below on-demand for the supported models |

**Intelligent prompt routing** uses one endpoint to send each request to one of two models of the **same family**, according to the predicted response quality: useful when easy and hard requests are mixed. **Cross-Region inference** profiles bring more capacity: a **geographic** profile keeps processing within an area such as the EU, a **global** profile can use any supported commercial Region and costs about 10% less.

Inference parameters are part of the choice. For extraction or classification, use a low **temperature**. For creative text, raise temperature or **top P**. **Top K** limits the number of candidate tokens; top P limits their cumulative probability. None of them adds knowledge to the model.

> **Exam trap.** Streaming improves the perceived latency, not the cost or the total generation time. A global inference profile breaks a requirement that data be processed only in Europe; a geographic one meets it.

<!-- section: customization-strategy | objectives: 2.1.2 -->
## Prompt, retrieve or fine-tune

| Gap observed | Approach | Weights change |
| --- | --- | --- |
| Instructions, format or tone not respected | Prompt engineering, few-shot examples | No |
| The model lacks private or recent facts, or must cite sources | RAG | No |
| Consistent style, format or domain behavior that prompts don't achieve; labeled pairs exist | Supervised fine-tuning (SFT) | Yes |
| Answers are correct but users prefer another kind of answer; chosen and rejected pairs exist | Direct preference optimization (DPO) | Yes |
| No labels, but a function or a judge can score an answer | Reinforcement fine-tuning (RFT) | Yes |
| A large model is good enough but too slow or expensive for one task | Distillation to a smaller student | Yes (student) |
| The vocabulary of a field is foreign to the model; much unlabeled text exists | Domain adaptation (continued pre-training) | Yes |

Bedrock documents three customization methods: supervised fine-tuning, reinforcement fine-tuning and distillation. Training on raw domain text is done on SageMaker AI (for example, JumpStart domain adaptation). SageMaker AI also adds DPO and the choice between **LoRA** (small adapters, frozen base model) and **full fine-tuning**.

The approaches combine. A common design fine-tunes or distills a small model for behavior and cost, then adds RAG for facts that change.

> **Exam trap.** Fine-tuning isn't the way to keep prices, stock or policies up to date: each change would need a new training job, and the model can't cite a source. "Updated daily", "with citations" and "without retraining" all point to RAG.

<!-- section: rag-patterns | objectives: 2.1.5 -->
## RAG architecture patterns

| Requirement | Pattern on AWS |
| --- | --- |
| RAG with the least infrastructure, native connectors, managed embedding and reranking | Bedrock **Managed Knowledge Base** |
| Existing vector database, or control over index, embedding model and search type | Bedrock **customer-managed** knowledge base (OpenSearch Serverless, Aurora PostgreSQL, S3 Vectors...) |
| Low storage cost, large volume, infrequent queries | Vector store on Amazon S3 Vectors |
| Exact product codes, names or acronyms plus meaning | Hybrid search (keywords and vectors) |
| Questions over warehouse tables ("total sales by region") | Structured data store: natural language to SQL (`GenerateQuery`) |
| Facts linked across documents, entity relationships | GraphRAG with Amazon Neptune Analytics |
| Multi-part questions that need several searches | Agentic retrieval (`AgenticRetrieveStream`), managed knowledge bases only |
| Custom prompt, own ranking or a non-Bedrock model | `Retrieve` only, then call the model yourself |
| Complete RAG call with citations | `RetrieveAndGenerate` |
| Each tenant sees only its documents | Metadata filters set by the application, or one knowledge base per tenant |

A long-context prompt can replace RAG when the corpus is small, stable and fits in the window; prompt caching then limits the cost. As the corpus grows, RAG sends fewer tokens per request.

> **Exam tip.** Match the failure to the pattern. Vector search over text chunks can't compute a sum: use the structured data store. Semantic search that misses the reference "AX-4471" needs hybrid search. Relevant chunks ranked too low need a reranker.

<!-- section: key-points -->
## Key points

- Take the simplest option that meets every requirement: AI service, then FM with prompts, then RAG or fine-tuning, then a custom model.
- Textract reads documents, Comprehend analyzes text, Rekognition analyzes images, Transcribe converts speech, Personalize recommends.
- Gradient-boosted trees suit tables; linear models and shallow trees suit strict explainability; DeepAR suits many related series.
- Select an FM with hard filters, then an evaluation on your own prompts, then the smallest model that passes.
- Prompting fixes instructions, RAG fixes knowledge, fine-tuning fixes behavior, distillation fixes cost and latency.
- Managed knowledge bases give the least overhead; customer-managed ones give control over the vector store.
- Kendra, Forecast, Fraud Detector and Comprehend topic modeling no longer accept new customers.
