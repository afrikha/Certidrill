Why choose Google Cloud for generative AI? The exam expects a leader to explain the differentiators in business terms: decades of AI research turned into products, a platform built for enterprise requirements, gen AI integrated across Google's products, an open approach that avoids lock-in, infrastructure designed for AI, control over data, and tools that let people without ML skills build with AI.

<!-- section: ai-first | objectives: 2.1.1 -->
## An AI-first company

Google has organized its products around AI for years, and its research feeds directly into Google Cloud:

- **Research leadership**: Google researchers introduced the **Transformer** architecture (2017) on which today's large language models are built; **Google DeepMind** builds the Gemini, Gemma and Veo models.
- **AI at planet scale**: Search, Gmail, Maps, YouTube and Android have used AI for billions of users, so the models and infrastructure are proven at very large scale before enterprises get them.
- **Custom hardware**: Google designs its own AI accelerators, the **TPUs**, and has used them in production for about a decade.
- **Fast delivery of innovation**: new model generations reach Google Cloud customers through the same platform (Model Garden of Agent Platform), so an organization benefits from frontier models without rebuilding its applications.
- **Commitment to responsible innovation**: Google's **AI Principles** combine bold innovation with responsible development and deployment (risk management across the lifecycle, human oversight, safeguards against harmful outcomes and unfair bias, privacy and security) and collaborative progress.

<!-- section: enterprise-ready | objectives: 2.1.2 -->
## An enterprise-ready AI platform

Consumer AI tools are not enough for a business: it needs guarantees. Google Cloud's AI platform is designed to be:

| Quality | How Google Cloud delivers it |
| --- | --- |
| **Responsible** | AI Principles, safety filters and system instructions, evaluation tools, Content Credentials (C2PA) on generated images and videos |
| **Secure** | Secure-by-design infrastructure, IAM, VPC Service Controls, Model Armor to screen prompts and responses, Security Command Center |
| **Private** | Customer data is **not used to train or fine-tune Google's models** without the customer's permission or instruction; enterprise data access respects user permissions |
| **Reliable** | Global network and data centers, managed services with SLAs, Provisioned Throughput for guaranteed model capacity |
| **Scalable** | Serverless, managed model endpoints and agent runtimes that scale from a prototype to millions of requests |

> **Exam tip.** When a scenario stresses that a regulated company worries about its prompts or documents being used to improve public models, the answer is Google Cloud's data governance commitment: customer data is not used for training without permission.

<!-- section: ai-ecosystem | objectives: 2.1.3 -->
## A comprehensive AI ecosystem

Google integrates gen AI across its products, so value appears where people already work:

| Where | Gen AI integration |
| --- | --- |
| **Productivity** | Gemini in Gmail, Docs, Sheets, Slides, Meet, Drive, Chat and Vids (Google Workspace with Gemini) |
| **Enterprise search and agents** | Gemini Enterprise: one assistant and search across company data, with agents |
| **Customer experience** | Gemini Enterprise for Customer Experience: support agents, Agent Assist, insights |
| **Data and analytics** | Gemini in BigQuery, Looker, Data Studio and Colab Enterprise to explore data, build reports and generate code with natural language |
| **Cloud development and operations** | Gemini Code Assist (new Standard and Enterprise subscriptions no longer sold since October 9, 2026), Gemini Cloud Assist (Preview) |
| **Building** | Agent Platform: models, RAG, agents, evaluation, governance |
| **Consumer reach** | Gemini app, Search, Android, Chrome |

The benefit is a **consistent model family and security model** from the employee's inbox to the developer's platform, fewer integration projects, and partners (system integrators, ISVs, Google Cloud Marketplace) that extend the same stack.

<!-- section: open-approach | objectives: 2.1.4 -->
## An open approach

Google Cloud does not force one model or one framework:

- **Model choice**: **Model Garden** offers Google models (Gemini, Gemma, Veo, Lyria), **partner models** (for example Anthropic Claude, Mistral AI, Meta Llama) and **open models** (Gemma, Llama, DeepSeek and others), as managed APIs or self-deployed.
- **Open models from Google**: Gemma weights are published for anyone to run and adapt.
- **Open frameworks**: AI Hypercomputer runs PyTorch, JAX and TensorFlow; orchestration with GKE or Slurm.
- **Open agent ecosystem**: the **Agent Development Kit (ADK)** is a model-agnostic framework available in several languages (Python, TypeScript, Go, Java, Kotlin); agents interoperate through the open **Agent2Agent (A2A)** protocol and use tools exposed with the **Model Context Protocol (MCP)**.

Business benefits: **no vendor lock-in**, the freedom to pick the best model for each task (quality, latency, cost), reuse of existing skills and code, and the ability to switch models as the market evolves.

> **Exam trap.** "Open approach" does not mean that Google gives away Gemini's weights. Gemini stays proprietary; openness is about choice of models (including open ones such as Gemma), frameworks and interoperability standards.

<!-- section: ai-infrastructure | objectives: 2.1.5 -->
## AI-optimized infrastructure

**AI Hypercomputer** is Google Cloud's **integrated supercomputing system** for AI workloads: one portfolio for training, tuning and serving, from prototype to very large scale. It combines three layers:

| Layer | Components |
| --- | --- |
| **Performance-optimized hardware** | **Cloud TPUs**, **NVIDIA GPUs**, high-throughput storage, high-bandwidth networking |
| **Open software** | Optimized PyTorch, JAX and TensorFlow; GKE and cluster tools for orchestration |
| **Flexible consumption** | On-demand, Spot VMs, reservations, Flex-start and Dynamic Workload Scheduler to obtain accelerators when needed |

**TPUs** (Tensor Processing Units) are **custom-designed ASICs** built by Google for machine learning: hardware optimized for large matrix operations, grouped into slices to scale. The latest generation is **Ironwood** (TPU7x).

| Accelerator | Best fit |
| --- | --- |
| **CPU** | Prototyping, small models, workloads limited by input/output |
| **GPU** | Flexible acceleration, models with many custom operations, broad framework support |
| **TPU** | Large models dominated by matrix math, long training runs, large-scale serving, recommendation models with very large embeddings |

These run in Google's **global data centers**, among the most efficient in the industry, connected by Google's private network. For the business, cloud delivery means no up-front hardware purchase, capacity on demand, and the same infrastructure Google uses for its own models.

<!-- section: data-control | objectives: 2.1.6 -->
## Control over your data

Google Cloud gives an organization control over its data and its AI choices:

| Control | What it provides |
| --- | --- |
| **Security** | IAM roles on AI resources, VPC Service Controls perimeters, customer-managed encryption keys (CMEK), Model Armor |
| **Privacy** | No training on customer data without permission; options to limit caching and logging for zero data retention |
| **Governance** | Regional endpoints to keep processing in chosen locations (data residency), audit logs, Access Transparency |
| **Choice of models** | Leading first-party models (Gemini) and open models (Gemma and others) that can run in your own environment |
| **Pre-built and customizable solutions** | Use ready-made products (Gemini Enterprise) or build your own on Agent Platform, grounded in your data |
| **Governed agents** | Agent Identity (an identity per agent) and Agent Registry (a catalog of agents and tools) let administrators control what each agent can access; Agent Gateway adds policy enforcement, still in Limited Preview for some deployments |

> **Exam trap.** Grounding an agent in company data does not copy that data into Google's models. The data stays in the customer's project and is retrieved at answer time, under the customer's access controls.

<!-- section: democratize-ai | objectives: 2.1.7 -->
## Democratizing AI development

Google Cloud offers a path for every skill level, so AI is not reserved for data scientists:

| Approach | Offerings | Who |
| --- | --- | --- |
| **No-code** | Gemini app with Gems (now skills), Gemini Enterprise (Workflow Builder to create agents) | Business users |
| **Low-code** | **Agent Studio** (prompt and agent design), **AutoML** on Agent Platform (train models on your data without code) | Analysts, citizen developers |
| **Pre-trained models and APIs** | Gemini and other models in Model Garden; Vision, Speech-to-Text, Translation, Natural Language and Document AI APIs | Developers without ML expertise |
| **Full code** | Agent Development Kit, custom training on Agent Platform | ML engineers, developers |

The business value: faster time to value, experiments run by the teams who know the problem, and expert resources kept for the use cases that differentiate the company.

<!-- section: key-points -->
## Key points

- **AI-first**: research (Transformer, DeepMind), planet-scale products, custom TPUs, AI Principles.
- **Enterprise-ready**: responsible, secure, private (no training on customer data without permission), reliable, scalable.
- **Ecosystem**: gen AI built into Workspace, Gemini Enterprise, customer experience, analytics and the developer platform.
- **Open**: Model Garden with first-party, partner and open models; open frameworks; ADK, A2A and MCP; no lock-in.
- **AI Hypercomputer**: performance-optimized hardware (TPUs, GPUs), open software, flexible consumption.
- **Democratized**: no-code, low-code, pre-trained APIs and full-code options.
