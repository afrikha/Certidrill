The gen AI landscape is a stack of five layers: infrastructure at the bottom, then models, platforms, agents and, at the top, applications that people use. Each layer builds on the one below. An organization can enter the stack at any layer: the higher it enters, the faster it gets value and the less it controls. The exam names a business need and asks which layer, or which Google Cloud offering of that layer, answers it.

<!-- section: layers-overview | objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5 -->
## The five layers at a glance

| Layer | What it provides | Google Cloud examples | Who works there |
| --- | --- | --- | --- |
| **Applications** | Finished gen AI experiences for end users | Gemini app, Gemini Enterprise, Google Workspace with Gemini, Gemini for CX | Business users, employees, customers |
| **Agents** | Systems that reason, plan and use tools to complete tasks | Agents built with Agent Development Kit or Agent Studio, prebuilt agents in the Gemini Enterprise Agent Gallery | Business teams and developers |
| **Platforms** | Tools to access, customize, deploy, govern and monitor models and agents | Gemini Enterprise Agent Platform, Google AI Studio | Developers, data scientists |
| **Models** | The foundation models that generate content | Gemini (including Gemini image models), Gemma, Veo, Lyria, plus third-party and open models in Model Garden | Model providers; teams that choose and adapt models |
| **Infrastructure** | Compute, storage and networking to train and serve models | AI Hypercomputer: TPUs, GPUs, data centers, networking and storage | Infrastructure and ML engineers |

| Entry point | Speed to value | Control and customization | Skills needed |
| --- | --- | --- | --- |
| Use an application | Fastest | Lowest | None beyond the business task |
| Build or adopt an agent | Fast to medium | Medium | Low-code tools or developers |
| Build on the platform | Medium | High | Developers, data scientists |
| Train or host your own model on infrastructure | Slowest | Highest | ML engineers, large budget |

> **Exam tip.** Match the layer to the stated need: "employees want help in Gmail and Docs now" is the application layer; "automate a multi-step process across our systems" is the agent layer; "customize, deploy and govern our own models and agents" is the platform layer; "accelerators to train a large model" is the infrastructure layer.

<!-- section: infrastructure | objectives: 1.3.1 -->
## Infrastructure

The infrastructure layer is the physical and virtual foundation: the processors that train and run models, the storage that holds data and models, and the networks that connect them, in data centers or at the edge.

- **Accelerators**: **GPUs** (graphics processing units, from NVIDIA) and **TPUs** (Tensor Processing Units, chips designed by Google for ML). Training and serving large models needs thousands of them working together.
- **AI Hypercomputer**: Google Cloud's integrated system that combines performance-optimized hardware (TPUs, GPUs, storage, networking), open software (frameworks such as PyTorch, JAX and TensorFlow, orchestration with GKE) and flexible consumption models (on demand, reservations, Spot VMs).
- **Edge**: small models can run on devices close to where data is produced, for low latency, offline use or data that must stay on site.

Business implications: building AI infrastructure in-house is extremely expensive and slow. Renting it from the cloud turns a huge capital expense into a pay-as-you-go cost and gives access to the latest accelerators. Most organizations never touch this layer directly: the managed services above it use it for them.

> **Exam trap.** TPUs are Google's own accelerators; GPUs come from NVIDIA. AI Hypercomputer is not a single machine but the combination of hardware, software and consumption models.

<!-- section: models | objectives: 1.3.2 -->
## Models

The model layer contains the foundation models that understand and generate content. Google Cloud offers Google's own (first-party) models and, through **Model Garden**, third-party and open models.

| Model family | Strength |
| --- | --- |
| **Gemini** | Google's most capable multimodal models: text, code, images, audio and video in; text and other content out; long context and reasoning |
| **Gemma** | Lightweight **open** models built from the same research as Gemini; can be downloaded, run on your own infrastructure or devices, and customized |
| **Gemini image models** (Nano Banana) | Generate and edit images from text and image prompts; they replace Imagen, retired on Agent Platform on June 30, 2026 |
| **Veo** | Generates video from text or image prompts |

Business implications: few organizations train a foundation model from scratch; they **choose** an existing one and adapt it with prompts, grounding or tuning. Model choice drives cost, quality, latency and where data goes. Access to many models avoids lock-in: a team can switch when a better or cheaper model appears.

> **Exam trap.** A model alone is not an application: users need an interface, data connections and controls, which the layers above provide.

<!-- section: platforms | objectives: 1.3.3 -->
## Platforms

The platform layer sits between models and solutions: it gives developers and data scientists the tools to access models, customize them, build and deploy agents and applications, and govern and monitor them at scale, without managing infrastructure.

- **Gemini Enterprise Agent Platform** (Agent Platform, formerly Vertex AI): Google Cloud's unified platform to build, scale, govern and optimize models and agents. It includes Model Garden, Agent Studio (low-code prompt and agent design), Agent Development Kit, Agent Runtime, Agent Search, RAG Engine and Vector Search, AutoML, custom training and MLOps tools, with enterprise security, data controls and governance.
- **Google AI Studio**: a web-based tool for developers to prototype quickly with Gemini models through the Gemini API; production enterprise workloads move to Agent Platform.

Business implications: a platform cuts the time from idea to production, reuses common capabilities (security, evaluation, monitoring) across projects and keeps control over data and models in one governed place.

> **Exam trap.** Agent Studio and Google AI Studio both let you try prompts. Agent Studio is part of Agent Platform on Google Cloud, with enterprise governance; Google AI Studio is the fast path for developers experimenting with the Gemini API.

<!-- section: agents | objectives: 1.3.4 -->
## Agents

An **agent** is a system that pursues a goal with some autonomy. It uses a model to **reason** and **plan**, calls **tools** (APIs, databases, search, applications) to act in the outside world, observes the results and adjusts. A model answers a prompt; an agent completes a task.

| Element | Role |
| --- | --- |
| **Model** | The "brain" that understands the goal, reasons and decides the next step |
| **Tools** | Extensions, functions, data stores and APIs that let the agent fetch information and take actions |
| **Memory** | Short-term memory of the current interaction and long-term memory of past conversations and data |
| **Persona** | A defined role that keeps the agent's behavior consistent and appropriate |

The agent works in a loop: it **plans** steps toward the goal, **acts** with a tool, **observes** the result and decides what to do next. Google contrasts three levels of autonomy: a **bot** follows pre-programmed rules, an **assistant** helps but leaves decisions to the user, and an **agent** pursues a goal and decides its own steps.

Examples: a customer service agent that checks an order and issues a refund; an employee agent that researches a topic and drafts a report; a coding agent that writes and tests code. On Google Cloud, developers build agents with **Agent Development Kit** (code) or **Agent Studio** (low code), deploy them on **Agent Runtime**, and can start from the prebuilt agent samples of **Agent Garden** (a Preview feature).

Business implications: agents move gen AI from answering questions to doing work, automating multi-step processes. Because they act, they need clear permissions, monitoring and human oversight for sensitive actions.

> **Exam trap.** A chatbot that only answers from a fixed script is not an agent. The signs of an agent are reasoning over several steps and using tools to act.

<!-- section: applications | objectives: 1.3.5 -->
## Applications

The application layer is what users see and use: finished products with an interface, built on the layers below.

| Application | For whom | Typical use |
| --- | --- | --- |
| **Gemini app** | Individuals | Writing, brainstorming, research, analysis; reusable custom assistants (Gems, being replaced by skills) |
| **Google Workspace with Gemini** | Employees in Gmail, Docs, Sheets, Slides, Meet | Draft emails, summarize threads and documents, analyze sheets, take meeting notes |
| **Gemini Enterprise** | Employees across the organization | Search and act across company data and applications through connectors, with agents |
| **Gemini for CX** (Customer Engagement Suite in the exam guide) | A company's customers and contact center agents | Virtual agents, real-time help for human agents (Agent Assist), conversation insights |

Business implications: applications deliver value fastest, with no development, and spread AI across the workforce. The trade-off is less customization; when an application can't meet a specific need, the organization goes down a layer and builds an agent or a solution on the platform.

> **Exam trap.** Gemini Enterprise serves the organization's own employees; Gemini for CX serves its customers. Both are applications, for different users.

<!-- section: key-points -->
## Key points

- Five layers, bottom to top: infrastructure, models, platforms, agents, applications.
- Higher layers: faster value, less control. Lower layers: more control, more cost and skills.
- Infrastructure: TPUs (Google), GPUs (NVIDIA), AI Hypercomputer, data centers, edge.
- Models: Gemini (multimodal, including image generation), Gemma (open), Veo (video), Model Garden for choice. Imagen is retired.
- Platforms: Agent Platform for building, deploying and governing; Google AI Studio for fast prototyping with the Gemini API.
- Agents reason, plan and use tools to complete tasks.
- Applications: Gemini app, Google Workspace with Gemini, Gemini Enterprise (employees), Gemini for CX (customers).
