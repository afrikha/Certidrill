An agent is only as useful as the knowledge it can reach, the permissions it holds and the other agents and tools it can coordinate with. This chapter covers the three integration decisions the exam tests in section 3: how to build a **retrieval-augmented generation (RAG)** pipeline and choose the vector store, how to give an agent its own **identity** and least-privilege permissions, and how to plug in **tools** (Google Cloud MCP servers, custom MCP servers, APIs) through **Agent Registry**. It then covers orchestration: **MCP versus A2A**, and the ADK patterns for multiagent handoffs (graph workflows, coordinators, agents as tools, remote agents).

<!-- section: rag-pipelines | objectives: 3.2.1 -->
## RAG pipelines and vector retrieval

A RAG pipeline grounds the model in your documents at query time instead of changing the model's weights. Its stages are always the same:

| Stage | What happens | Decisions the exam tests |
| --- | --- | --- |
| Ingest and parse | Files are read from Cloud Storage, Google Drive or other sources; PDFs, tables and images are parsed | Layout-aware parsing for complex PDFs |
| Chunk | Documents are split into passages with an overlap | Chunk size: too large dilutes relevance, too small loses context |
| Embed | An embedding model turns each chunk into a dense vector | Model, dimensionality, task type |
| Index and store | Vectors and metadata go into a vector database | Managed versus self-managed store, KNN versus ANN |
| Retrieve | The query is embedded and the nearest chunks are returned (`top_k`) | Similarity metric, metadata filters, hybrid search |
| Rerank | A ranking model reorders the candidates by relevance | Latency versus precision |
| Generate | The model answers from the retrieved context, with citations | Grounding instructions, hallucination checks |

**Embedding models** on Agent Platform:

| Model | Output dimensions (default = maximum) | Max input tokens per text | Languages |
| --- | --- | --- | --- |
| `gemini-embedding-001` | 3072 | 2048 | Multilingual |
| `gemini-embedding-2` | up to 3072 | 8192 | Multilingual |
| `text-embedding-005` | 768 | 2048 | English |
| `text-multilingual-embedding-002` | 768 | 2048 | Multilingual |

`output_dimensionality` returns shorter vectors (less storage, faster search, little quality loss). Text over the token limit is silently truncated unless `autoTruncate` is `false`. Full-size vectors are normalized, so cosine, dot product and Euclidean distance rank identically (check normalization yourself before relying on this for shortened vectors). Embed documents and queries with the **same model**; changing the model means re-embedding the corpus.

**Where to store and search vectors:**

| Requirement | Service |
| --- | --- |
| Enterprise search over websites, documents and connected SaaS data, with parsing, chunking, ranking and answers managed for you | **Agent Search** (formerly Vertex AI Search), often through Gemini Enterprise data stores |
| A managed RAG pipeline you control from code: corpora, chunking, embedding model, retrieval and reranking settings | **RAG Engine** |
| A fully managed AI-native search engine over collections of JSON data objects, with auto-generated embeddings | **Agent Retrieval** (formerly Vector Search 2.0) |
| An approximate nearest neighbor index service you build and deploy yourself | **Vector Search** (index, index endpoint, deployed index) |
| Vectors next to the operational rows, queried with SQL | AlloyDB for PostgreSQL or Cloud SQL for PostgreSQL with `pgvector` |

**RAG Engine vector databases.** The default `RagManagedDb` is GA and needs no provisioning: cosine metric, KNN by default (exact) or ANN (faster at scale; rebuild the index after large changes), CMEK and VPC Service Controls. Alternatives: Vector Search and Pinecone (GA), Weaviate and Feature Store (Preview).

**Reranking in RAG Engine:**

| Reranker | Configuration | Latency | Cost |
| --- | --- | --- | --- |
| Agent Platform ranking API | `rank_service` with `model_name` such as `semantic-ranker-default@latest`; needs the Discovery Engine API | Under 100 ms | Per RAG Engine request |
| LLM reranker | `llm_ranker` with a Gemini `model_name` | 1–2 s | Gemini token pricing |

Retrieval is set in `RagRetrievalConfig` (`top_k`, ranking) and called with `retrieveContexts` or attached to `generateContent` as a retrieval tool. Retrieve a generous `top_k`, rerank, and keep the best few chunks.

> **Exam trap.** RAG and fine-tuning solve different problems. Knowledge that changes often, must be cited or must respect per-user access goes in a RAG pipeline; fine-tuning teaches style, format or a narrow task and does not keep facts current. When answers are off-topic, check chunking, embeddings and reranking before changing the model.

<!-- section: agent-permissions | objectives: 3.2.2 -->
## Agent permissions with Agent Identity

**Agent Identity** gives each agent its own IAM principal, tied to the agent's lifecycle, instead of a shared service account. It is based on SPIFFE: an X.509 certificate with the same identity is provisioned automatically, and a Google-managed Context-Aware Access policy binds access tokens to that certificate (mTLS and DPoP), so a stolen token does not work elsewhere. Agent identities cannot be impersonated and have no long-lived keys.

```text
principal://agents.global.org-ORGANIZATION_ID.system.id.goog/resources/aiplatform/projects/PROJECT_NUMBER/locations/LOCATION/reasoningEngines/AGENT_ID
```

Without an organization, the trust domain is `agents.global.proj-PROJECT_NUMBER.system.id.goog`. The API returns the identity as `spec.effectiveIdentity`.

**Enable it at deployment** (otherwise the agent keeps running as a service account):

| Tool | Setting |
| --- | --- |
| Agents CLI | `agents-cli deploy --agent-identity` |
| ADK CLI | `.agent_engine_config.json` containing `{"identity_type": "AGENT_IDENTITY"}`, then `adk deploy` |
| Agent Platform SDK | `identity_type` set to `AGENT_IDENTITY` in the runtime `config` |

**Grant roles** to the principal like any other member. Agent identities receive `roles/aiplatform.agentContextEditor` and `roles/aiplatform.agentDefaultAccess` by default. Google recommends adding `roles/serviceusage.serviceUsageConsumer`, `roles/browser` and `roles/secretmanager.secretAccessor` granted **per secret**; do not grant `roles/aiplatform.user` or `roles/aiplatform.expressUser`.

```bash
gcloud storage buckets add-iam-policy-binding gs://claims-docs \
  --member="principal://agents.global.org-123456789012.system.id.goog/resources/aiplatform/projects/987654321/locations/europe-west4/reasoningEngines/4567" \
  --role="roles/storage.objectViewer"
```

| Requirement | Configuration |
| --- | --- |
| One agent reads one bucket, nothing else | Role on the bucket for that agent's `principal://` |
| Every agent in a project needs the same baseline access | Role for the project principal set `principalSet://agents.global.org-ORG_ID.system.id.goog/attribute.platformContainer/aiplatform/projects/PROJECT_NUMBER` |
| Agents must never delete or update agent deployments | IAM deny policy on those permissions for the agent principals |
| Cap what any agent can reach, whatever its roles | Principal Access Boundary policy (chapter 51) |
| An agent calls a third-party SaaS API on behalf of the user | Agent Identity auth manager with OAuth (chapter 51) |

> **Exam trap.** Redeploying an agent creates a **new** principal, and bindings on the old one do not follow. Reapply the bindings from `spec.effectiveIdentity` after each deployment, or grant baseline access to the project principal set. Also remember that anyone with `aiplatform.reasoningEngines.update` on an agent can change its code and act with its identity.

<!-- section: tools-capabilities | objectives: 3.2.3 -->
## Tools, MCP servers and Agent Registry

Agents reach systems through four kinds of tools:

| Tool type | Use it when | Examples |
| --- | --- | --- |
| Built-in tools | The capability exists in the platform | Google Search grounding, code execution, RAG retrieval |
| Google Cloud MCP servers | An agent must use a Google Cloud service through MCP, managed by Google | BigQuery MCP server |
| Custom or third-party MCP servers | A capability is shared by many agents, or a SaaS vendor publishes one | Self-hosted on Cloud Run or GKE, vendor-hosted remote servers |
| API and function tools | A REST API or a few lines of code are enough | ADK function tools, OpenAPI toolsets, APIs governed by Apigee and API hub |

**Google Cloud MCP servers** are remote servers with managed endpoints, IAM authorization, audit logging and optional Model Armor screening. The BigQuery MCP server is a good model of how they work:

| Item | Value |
| --- | --- |
| Endpoint and transport | `https://bigquery.googleapis.com/mcp`, Streamable HTTP |
| Enablement | Enabled with the BigQuery API |
| Authentication | OAuth 2.0 with IAM; scope `https://www.googleapis.com/auth/bigquery` |
| Roles | `roles/mcp.toolUser` (permission `mcp.tools.call`), plus `roles/bigquery.jobUser` and `roles/bigquery.dataViewer` |
| Tools | `list_dataset_ids`, `list_table_ids`, `get_dataset_info`, `get_table_info`, `execute_sql`, `execute_sql_readonly` |

`execute_sql_readonly` rejects DML and DDL; an IAM deny policy can block the read-write tool for agents. A Model Armor floor setting with `--add-integrated-services=GOOGLE_MCP_SERVER` screens Google MCP server traffic in the project (`tools/call` and `prompts/get`, not `tools/list`; chapter 51).

**Custom MCP servers.** Agent Runtime calls MCP servers but does not host custom ones: deploy them on Cloud Run or GKE. For managed databases, expose curated, parameterized queries rather than free SQL (MCP Toolbox for Databases is the open source option). In ADK, `McpToolset` connects with `StreamableHTTPConnectionParams(url=...)` and an optional `auth_scheme`.

**Agent Registry** is the central directory of approved **agents, MCP servers and tools, external endpoints and standalone skills**. Supported workloads in the governance project are registered automatically; custom components and remote endpoints are registered manually as `Service` resources; a management boundary aggregates member projects. Teams query it to reuse A2A skills and MCP tools (ADK: `AgentRegistry.get_mcp_toolset(...)`), IAM policies bind agent principals to registered targets, and Agent Gateway checks it before allowing a connection.

> **Exam tip.** Discovery and governance go together: an MCP server that is not in Agent Registry cannot be found by other teams or allowed by Agent Gateway policies. When the stem says "reuse", "catalog" or "approved tools", think Agent Registry.

<!-- section: agent-protocols | objectives: 3.3.1 -->
## Orchestrating with MCP and A2A

| | **MCP** (Model Context Protocol) | **A2A** (Agent2Agent) |
| --- | --- | --- |
| Connects | An agent to **tools and data** | An agent to **another agent** |
| Unit | Tools, resources and prompts exposed by a server | An agent that accepts tasks and returns messages and artifacts |
| Discovery | `tools/list` on the server | An **agent card** (JSON) published by the remote agent, listing its skills, endpoint and authentication |
| State | Stateless tool calls (Google Cloud remote MCP servers use MCP version 2026-07-28: no `initialize` handshake, no `Mcp-Session-Id`) | Long-running tasks with states, streaming and push notifications |
| Opacity | The caller sees and drives each tool call | The remote agent's internals, tools and memory stay hidden |

A2A is framework-neutral: an ADK agent can delegate to a LangGraph or CrewAI agent. In ADK, `RemoteA2aAgent` consumes a remote agent from its agent card like a local sub-agent, and `to_a2a` exposes an ADK agent as an A2A server. Cloud Run and GKE host A2A servers; A2A multiagent systems on Agent Runtime are labeled Preview.

> **Exam trap.** MCP is agent-to-tool, A2A is agent-to-agent. Wrapping another team's agent as an MCP tool loses task state, streaming and opacity; exposing a simple database query as an A2A agent adds a model call and latency for nothing.

<!-- section: multiagent-workflows | objectives: 3.3.2 -->
## Multiagent handoffs and workflows

Split one agent only when instructions conflict, tools are too many to select reliably, or parts need different models or owners.

| Pattern | ADK construct | Behavior | Use when |
| --- | --- | --- | --- |
| Sequential pipeline | Graph workflow: one edge chain `("START", a, b, c)` | Each node's output is the next node's input | Extract, then validate, then summarize |
| Parallel fan-out and join | Graph workflow: one edge per branch from `START`, ending in a `JoinNode` | Branches run concurrently; the `JoinNode` waits for all of them and passes the collected outputs on | Independent lookups (flights, hotels, weather) where latency matters |
| Conditional routing and loops | A node returns `Event(route=...)`; a dict maps route values to next nodes; a back-edge forms a loop | Deterministic code decides the path; a cycle needs at least one routed edge | Policy-driven branching, generator and critic refinement |
| Dynamic workflow | Orchestration written as ordinary code | Loops, conditions and recursion too complex for a static graph, with bounds you write | Variable plans, explicit iteration limits |
| Coordinator (dispatcher) | LLM agent with `sub_agents` (chat mode) | The model transfers the conversation to the sub-agent whose `description` matches | Open-ended requests routed to specialists |
| Agent as a tool | Agent with `mode="single_turn"` in `sub_agents` (Python), or `AgentTool` | The parent calls the specialist like a function and keeps control | The parent must combine several specialists' answers |
| Remote agent | `RemoteA2aAgent` | Delegates over A2A | The specialist belongs to another team or framework |

```text
from google.adk import Agent, Workflow
from google.adk.workflow import JoinNode

flights = Agent(name="flights", model=FAST_MODEL, instruction="Find flights.")
hotels  = Agent(name="hotels",  model=FAST_MODEL, instruction="Find hotels.")
gather  = JoinNode(name="gather")
writer  = Agent(name="writer", model=PRO_MODEL, instruction="Draft a trip plan from the options.")

root_agent = Workflow(
    name="trip_planner",
    edges=[
        ("START", flights, gather),
        ("START", hotels, gather),
        (gather, writer),
    ],
)
```

The template workflow agents `SequentialAgent`, `ParallelAgent` and `LoopAgent` are **deprecated** in ADK Python, TypeScript, Go and Kotlin, superseded by graph-based and dynamic workflows (ADK 2.0); treat them as legacy code, not as the recommended answer. Routing between nodes is decided by code, not by a model. An LLM agent used as a graph node runs in `single_turn` mode by default. A graph cycle is **not bounded automatically**: put a counter in the routing node, or use a dynamic workflow with an explicit limit. A node can take `@node(retry_config=RetryConfig(...), timeout=...)` (from `google.adk.workflow`): `max_attempts` counts the first attempt (default 5), the timeout applies to each attempt, a timeout is retried only if `NodeTimeoutError` is in `exceptions`, and the workflow fails after the last failed attempt.

**Human steps.** A graph node that yields `RequestInput(message=...)` (from `google.adk.events`) pauses the workflow until the user replies, without a model call; the reply becomes the next node's input. That collects input. Approving a specific tool call inside an LLM agent is **tool confirmation** (`require_confirmation=True` or `tool_context.request_confirmation`), covered in chapter 52.

**Google Cloud controls for handoffs:**

| Need | Control |
| --- | --- |
| Agent A may call agent B on Agent Runtime, nothing else | A role bound on agent B's reasoning engine resource only, for agent A's identity: a custom role with `aiplatform.reasoningEngines.query` and `aiplatform.reasoningEngines.get` (tightest), or `roles/aiplatform.user` on that resource as in Google's A2A example |
| A parent agent discovers sub-agents at run time | Agent Registry, with `roles/agentregistry.viewer` for the parent |
| Every agent-to-agent and agent-to-tool call is authorized and logged centrally | Agent policies enforced by Agent Gateway (IAM policies against registry entries; all connections blocked unless allowed) |

> **Exam trap.** A coordinator that uses chat-mode `sub_agents` hands the conversation over: the sub-agent answers the user. If the parent must merge or check the results, call the specialist as a tool (a `single_turn` sub-agent or `AgentTool`) or use a graph workflow. Choose a graph workflow, not an LLM coordinator, when the order of steps is fixed by policy.

<!-- section: key-points -->
## Key points

- **RAG**: parse, chunk, embed with one model, retrieve `top_k`, rerank (ranking API under 100 ms, LLM reranker 1–2 s), generate with citations. Agent Search = managed enterprise search; RAG Engine = configurable pipeline (`RagManagedDb` default); Agent Retrieval = managed collections; Vector Search = self-built ANN index.
- **Agent Identity**: one SPIFFE-based `principal://` per agent, enabled at deployment, bound tokens, no keys; least-privilege roles; rebind after redeployment or use principal sets.
- **Tools**: Google Cloud MCP servers (`roles/mcp.toolUser`, read-only tools, deny policies), custom MCP servers on Cloud Run or GKE, Agent Registry as the catalog Agent Gateway enforces.
- **Protocols and workflows**: MCP = agent-to-tool, A2A = agent-to-agent; graph workflows (edge chains, fan-out to a `JoinNode`, routes, bounded cycles, retries, `RequestInput`) replace the deprecated `SequentialAgent`/`ParallelAgent`/`LoopAgent`; chat `sub_agents` hand over, single-turn sub-agents return results.
