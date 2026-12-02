The Professional Agentic Architect exam checks that you can design, build, evaluate, deploy and govern AI agents on Google Cloud. Questions are not about prompt tricks or ML math: a company describes an agent project and one deciding requirement (least privilege, human approval, latency, cost, operational overhead, Google-recommended practice), and you choose the architecture, the product or the configuration step that satisfies it. This chapter explains the format, a reading method for agent scenarios, the product names the exam uses in November 2026 and the pairs of answers it sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD; online proctored or at a Pearson VUE test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 1 year |
| Prerequisites | None; 3+ years building cloud solutions, including 1+ year building agentic solutions on Google Cloud, recommended |

The certification has **two parts**, and both are required. Part 1 is the proctored exam described above. Candidates who pass it receive access to **two hands-on labs** in Google Skills (Part 2). Certidrill prepares you for Part 1; the labs are practical work in a real project, which the hands-on suggestions of each chapter help you rehearse.

The five sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Building agents using low-code tools | about 13 % | 11 |
| 2. Using coding agents for application development | about 17 % | 21 |
| 3. Developing custom agents | about 33 % | 31 and 32 |
| 4. Evaluating and deploying agentic workflows | about 22 % | 41 and 42 |
| 5. Securing and governing agentic workflows | about 15 % | 51 and 52 |

The certification page announces only "multiple choice" questions: four options, one correct answer. Google's other professional exams also use multiple select questions that end with "Choose two."; Certidrill includes a few of them, scored all or nothing, so that the format never surprises you.

> **Exam tip.** Two hours for up to 60 questions gives 2 minutes each, and professional stems are long. Answer every question on the first pass, mark the ones you doubt and come back to them: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading an agent scenario

A stem describes a company, the agent it builds or runs, what already exists (Gemini Enterprise, an ADK agent on Agent Runtime, a GKE cluster, a coding agent) and one problem or requirement. Read it in this order:

1. Read the last sentence and its qualifier: least privilege, least operational overhead, lowest latency, lowest cost, human approval, minimal code changes, Google-recommended practice.
2. Classify the task: low-code builder, coding agent, agent in code, retrieval, orchestration, evaluation, deployment, security.
3. Note the hard facts: who the users are (employees, customers, developers), where the data lives, which identity the agent uses, what must never happen without a human.
4. Eliminate options that break a fact, rely on a Preview feature or need more effort than the qualifier allows; then apply the qualifier.

| Words in the stem | What they usually select |
| --- | --- |
| "business users build without code", "employees automate a task" | Gemini Enterprise Workflow Builder |
| "customer-facing chat or voice agent with deterministic steps" | CX Agent Studio (flows for strict steps, instructions for generative behavior) |
| "answers only from documents the user is allowed to see" | Gemini Enterprise data stores with an identity provider and source ACLs; Agent Search |
| "full control in code", "multi-agent", "custom tools" | Agent Development Kit (ADK) |
| "remember the user's preferences across conversations" | Agent Platform Memory Bank; within one conversation, Sessions and session state |
| "agent calls a tool, an API or a database" | MCP (agent-to-tool) |
| "agents built by different teams or vendors collaborate" | A2A (agent-to-agent) |
| "managed runtime with sessions and memory, least operations" | Agent Runtime; Cloud Run or GKE when you need container control |
| "each agent has its own identity, no shared keys" | Agent Identity |
| "cap what an agent can ever reach, whatever its roles" | Principal Access Boundary (PAB) policy |
| "block prompt injection or sensitive data in prompts and responses" | Model Armor |
| "irreversible action: payment, deletion, external email" | Human-in-the-loop (HITL) approval |
| "check the steps the agent took, not only its answer" | Trajectory evaluation |

> **Exam trap.** "Google-recommended practice" follows the documentation: managed services over self-built plumbing, per-agent identities over shared service account keys, grounding over fine-tuning for changing facts, evaluation before deployment, a human in the loop for irreversible actions. An option that "would work" with a custom script is rarely the answer.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed its AI platform in 2026, and older material uses the old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform") |
| Vertex AI Agent Engine | Agent Runtime |
| Agent Engine Memory Bank and Sessions | Agent Platform Memory Bank and Agent Platform Sessions |
| Vertex AI Search | Agent Search |
| Vector Search 2.0 | Agent Retrieval |
| Gen AI evaluation service | Gemini Enterprise Agent Platform Evals |
| Vertex AI Studio | Agent Studio |
| Dialogflow CX (for new agents) | Customer Experience Agent Studio (CX Agent Studio) |
| Cloud Functions | Cloud Run functions |

Some ADK class names keep the old prefix (for example `VertexAiSessionService` and `VertexAiMemoryBankService`): that is the code, not the product name.

A feature in **Preview** is never the correct answer in Certidrill questions. In November 2026, Agent Gateway is available for agents on Agent Platform and GKE but in Limited Preview for Cloud Run and clusters outside Google Cloud; cross-cloud Agent Registry is in Limited Preview; Gemini Cloud Assist is in Preview.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| MCP | A2A | MCP connects an agent to tools and data; A2A connects an agent to another agent |
| Sessions | Memory Bank | A session holds one conversation's events and state; Memory Bank keeps extracted facts across sessions |
| RAG | Fine-tuning | RAG brings current, private facts at query time; tuning changes the model's behavior or style |
| LLM | SLM | A large model for complex reasoning; a small model for narrow, high-volume or on-premises tasks at lower cost and latency |
| Workflow Builder | CX Agent Studio | Employees automating their work in Gemini Enterprise; versus customer-facing conversational agents |
| Agent Runtime | Cloud Run or GKE | Managed agent runtime with sessions and memory; versus container platforms you configure (GKE gives the most control) |
| Shared service account key | Agent Identity | A long-lived secret shared by agents; versus a distinct, auditable identity per agent |
| PAB policy | IAM allow policy | PAB caps the resources a principal can ever access; an allow policy grants roles |
| Model Armor | IAM | Model Armor screens prompts and responses; IAM decides who may call what |
| Final-response evaluation | Trajectory evaluation | Judges the answer; versus judges the sequence of tool calls |
| Rules | Skills (Antigravity) | Rules are constraints loaded into context; skills are procedures loaded on demand |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (low code) and module 2 (coding agents) introduce the products that modules 3 to 5 build, evaluate and secure.
2. Rehearse the labs: in a Google Cloud project, build a Workflow Builder agent on a connected data store, scaffold an ADK agent with Agents CLI from Antigravity, give it a tool through MCP, add Memory Bank, evaluate it, deploy it to Agent Runtime and give it an Agent Identity. Delete everything afterwards.
3. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
4. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
