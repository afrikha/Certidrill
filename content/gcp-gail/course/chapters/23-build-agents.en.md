When prebuilt products are not enough, developers build on **Gemini Enterprise Agent Platform** ("Agent Platform"), the evolution of Vertex AI. The exam asks which component fits a need (choose a model, train without code, ground answers in company data, build and run an agent), how agents use tools, which Google Cloud services and APIs serve as tools, and when to use Agent Studio rather than Google AI Studio.

<!-- section: agent-platform | objectives: 2.4.1 -->
## Agent Platform: the unified platform for models and agents

**Agent Platform** is Google Cloud's unified platform to **build, scale, govern and optimize** AI agents and model-based applications, covering the lifecycle from model access to agent deployment.

| Pillar | Main components |
| --- | --- |
| **Build** | Model Garden, Agent Studio, Agent Development Kit (ADK), Agent Garden (Preview), RAG Engine, Vector Search, Agent Search |
| **Scale** | Agent Runtime, Sessions, Memory Bank |
| **Govern** | Agent Registry, Agent Identity, Agent Gateway (Limited Preview for some deployments), Model Armor |
| **Optimize** | Gemini Enterprise Agent Platform Evals (formerly the Gen AI evaluation service), simulation, observability |

It also keeps the classic ML tools: datasets, AutoML, custom training, pipelines, Model Registry, Feature Store and endpoints.

Three components named by the exam guide:

- **Model Garden**: a single hub to **discover, test, customize and deploy models**: Google models (Gemini, Gemma, Veo, Lyria), partner models (for example Anthropic Claude, Mistral AI) and open models (Llama, DeepSeek and others), consumed as managed APIs or self-deployed. Value: choose the best model per use case and switch without changing platform.
- **Agent Search**: Google-quality search over your data, used both as a search product and as the retrieval layer for RAG.
- **AutoML** (AutoML on Gemini Enterprise Agent Platform): trains a custom **predictive** model on your **labeled data without writing code**, for **image** (classification, object detection) and **tabular** data (classification, regression, forecasting). Value: a model specific to your data without data science expertise.

> **Exam trap.** AutoML trains a predictive model (classify, detect, forecast) from your labeled data; it does not generate content. To adapt a **generative** model, use prompting, grounding or tuning of a foundation model. AutoML for text and video was shut down: do not pick it.

| Old name (still in older material) | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform (Agent Platform) |
| Vertex AI Studio | Agent Studio |
| Vertex AI Search | Agent Search |
| Vertex AI Agent Engine | Agent Runtime |
| Gen AI evaluation service | Gemini Enterprise Agent Platform Evals |
| Vertex AI Search for Commerce | AI Commerce Search (Gemini Enterprise for Customer Experience) |

<!-- section: rag-offerings | objectives: 2.4.2 -->
## RAG offerings

**Retrieval-augmented generation (RAG)** retrieves relevant passages from your data at question time and adds them to the prompt, so the model answers from **current, private** information, with fewer hallucinations and with sources. Google Cloud offers RAG at several levels of effort:

| Offering | What it is | Choose it when |
| --- | --- | --- |
| **Prebuilt RAG with Agent Search** | Fully managed, out-of-the-box: ingest websites or documents, Google-quality retrieval and grounded answers | You want the fastest path with the least engineering |
| **RAG Engine** | A managed data framework that runs the RAG pipeline: ingestion (Cloud Storage, Google Drive, local files), chunking, embedding, indexing into a corpus, retrieval, generation; choice of vector database (managed, Vector Search, Pinecone, Weaviate and others); GA only in a few regions (for example europe-west3 and europe-west4), Preview elsewhere | You need control over each step and the vector store |
| **RAG building-block APIs** | Separate services to assemble your own pipeline: text embeddings, document layout parsing, Vector Search, reranking, check grounding | Developers want maximum flexibility |
| **Grounding with Google Search** | Grounds answers in public web data | The answer needs fresh world information rather than company data |

> **Exam trap.** For information that **changes often** or is **private** (prices, policies, a product catalog), use **RAG/grounding**, not fine-tuning. Fine-tuning changes the model's behavior, style or task skill; it does not keep facts current and must be redone when data changes.

<!-- section: custom-agents | objectives: 2.4.3 -->
## Building custom agents with Agent Platform

An **agent** is a system that uses a model to **reason, plan and take actions with tools** to reach a goal on behalf of a user. Agent Platform covers the whole agent lifecycle:

| Step | Component |
| --- | --- |
| Start from a prebuilt agent sample | **Agent Garden** (curated library of agent samples, Preview) |
| Design and prototype prompts low-code | **Agent Studio** (visual agent design is in Preview) |
| Build in code, with full control (multi-agent systems, any model) | **Agent Development Kit (ADK)**, open, model-agnostic |
| Ground the agent in company data | **RAG Engine**, **Agent Search**, **Vector Search** |
| Deploy and run at scale | **Agent Runtime** (fully managed, auto-scaling runtime); ADK agents can also run as containers on Cloud Run or GKE |
| Remember context | **Sessions** (within a conversation), **Memory Bank** (across conversations) |
| Control and secure | **Agent Identity** (an identity per agent), **Agent Registry** (catalog of agents, tools and MCP servers), **Model Armor**; **Agent Gateway** (policies on traffic between agents and tools) is partly in Limited Preview |
| Measure quality | **Agent Platform Evals**, simulation, observability |
| Publish to employees | Register the agent in **Gemini Enterprise** |

Agents interoperate with other agents through the **Agent2Agent (A2A)** protocol and reach tools exposed through the **Model Context Protocol (MCP)**.

Business value: automate multi-step processes (process a claim, onboard a supplier, resolve a support case end to end), with enterprise security, governance and measurable quality.

<!-- section: agent-tools | objectives: 2.5.1 -->
## How agents use tools

A model alone only produces text from what it learned. **Tools** let an agent **interact with the outside world**: read current data and act in other systems. The agent works in a loop: **reason** about the goal, **choose a tool**, **call it**, **observe** the result, then decide the next step or answer.

| Tool type | What it does | Example |
| --- | --- | --- |
| **Extensions** | Connect the agent directly to an external API; the agent calls the API itself | Call a weather or flight-status API |
| **Functions** | The model selects a function and its parameters; **your application** executes the call, which keeps control and credentials on the application side | `create_ticket(priority, summary)` executed by the company's backend |
| **Data stores** | Give the agent access to information (documents, websites, databases, vector stores) to ground its answers | Search the HR policy library before answering |
| **Plugins** | Packaged capabilities added to an agent or its framework to extend or control its behavior | A plugin that logs, retries or checks every tool call |

> **Exam tip.** Access to **knowledge** (read, retrieve) is a data store; **actions** in another system (create, update, send) are extensions or functions. Choose functions when the application must keep control of the call, for example for authentication or approval.

<!-- section: agent-tooling-services | objectives: 2.5.2 -->
## Google Cloud services and APIs for agent tooling

Agents rely on existing Google Cloud services as tools and data sources:

| Need | Service |
| --- | --- |
| Store files and documents the agent reads or writes | **Cloud Storage** |
| Query or update business records | **Databases**: Cloud SQL, AlloyDB, Spanner, Firestore, BigQuery |
| Run custom tool logic on demand, serverless | **Cloud Run functions** (formerly Cloud Functions) |
| Host a tool, an API or the agent itself in a container | **Cloud Run** |
| Models, RAG, agent hosting | **Agent Platform** |
| Discover and enable Google APIs | **Google Cloud API Library** |

**Pre-built AI APIs** give an agent ready-made skills, with no training:

| Need | API |
| --- | --- |
| Transcribe a phone call or voice message | **Speech-to-Text API** |
| Answer with a natural voice | **Text-to-Speech API** |
| Translate text | **Translation API** |
| Translate whole documents and keep their formatting | **Document Translation** (Translation API) |
| Extract fields from invoices, forms, contracts | **Document AI API** |
| Detect objects, labels and text in images | **Cloud Vision API** |
| Extract sentiment, entities and categories from text | **Natural Language API** |
| Analyze video content | **Cloud Video Intelligence API**, deprecated since September 2026: prefer Gemini, which understands video |

> **Exam trap.** A single standard task (transcribe, translate, read a form) points to the matching pre-built API: cheaper and simpler than a custom model. An open-ended task that mixes content types and needs reasoning points to Gemini.

<!-- section: agent-studio-vs-ai-studio | objectives: 2.5.3 -->
## Agent Studio or Google AI Studio

| | **Agent Studio** (Agent Platform, formerly Vertex AI Studio) | **Google AI Studio** |
| --- | --- | --- |
| Purpose | Low-code environment to design, test and compare prompts, system instructions and models side by side, with grounding options; visual agent design is in Preview | Fastest way to try Gemini models and get a Gemini API key |
| Audience | Enterprise teams on Google Cloud | Individual developers, startups, experimenters |
| Access | Google Cloud project, IAM, service accounts | A Google account |
| Enterprise controls | Google Cloud security, data governance, data residency through regional endpoints, VPC Service Controls, CMEK | Fewer enterprise controls |
| Path to production | Same platform as Agent Runtime, RAG Engine, evaluation and governance | Gemini Developer API; migrate to Agent Platform when enterprise controls are needed |

> **Exam tip.** "Quick prototype with a personal Google account, no Google Cloud project" points to **Google AI Studio**. "Enterprise security, governance, compliance, integration with Google Cloud data" points to **Agent Studio** on Agent Platform. Do not confuse either with **Customer Experience Agent Studio**, which builds customer service agents.

<!-- section: key-points -->
## Key points

- **Agent Platform** (formerly Vertex AI): Build, Scale, Govern, Optimize; **Model Garden** for model choice, **AutoML** for no-code predictive models on image and tabular data.
- **RAG**: prebuilt with **Agent Search** (fastest), **RAG Engine** (managed, configurable), building-block APIs (most flexible), Grounding with Google Search (world data). RAG for fresh or private facts, tuning for behavior.
- **Custom agents**: Agent Studio, **ADK**, **Agent Runtime**, Sessions and Memory Bank, governance, Agent Platform Evals, A2A and MCP. Agent Garden is in Preview.
- **Tools**: extensions and functions act, data stores inform, plugins extend; agents loop reason, act, observe.
- **Tooling services**: Cloud Storage, databases, Cloud Run and Cloud Run functions, pre-built AI APIs.
- **Agent Studio** for enterprise on Google Cloud; **Google AI Studio** for quick prototyping with the Gemini API.
