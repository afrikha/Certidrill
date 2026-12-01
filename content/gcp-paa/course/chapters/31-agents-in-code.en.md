When low-code builders are not enough, you build the agent in code. The exam expects four decisions: which **model** each agent uses and how it is hosted, how the agent is written with the **Agent Development Kit (ADK)**, how it keeps **context** within a conversation (sessions and state) and across conversations (Memory Bank), and how **Agents CLI** skills and options support the developer and the coding agent that build it. Stems give cost, security, latency or continuity requirements and ask for the model, the ADK construct or the service configuration.

<!-- section: model-selection | objectives: 3.1.1 -->
## Selecting the language model

Model choice is per agent, not per system: a router can run on a fast, cheap model while a specialist runs on a larger one. Three axes:

| Axis | Option A | Option B | Decide with |
| --- | --- | --- | --- |
| Size | **LLM** (Gemini Pro class, Claude): complex reasoning, planning, long context, multi-step tool use | **SLM** (Gemini Flash-Lite class, Gemma): classification, extraction, routing, short answers | Task complexity versus cost, latency and volume |
| Hosting | **SaaS / managed API**: Gemini and partner models (Claude) through Agent Platform, open models as a managed API (MaaS); pay per token, no infrastructure | **Self-hosted**: open or custom weights deployed from Model Garden to a dedicated Agent Platform endpoint, or served on GKE (for example with vLLM); pay for the machines | Operations you accept, steady versus spiky traffic, need for custom weights or full network control |
| License | **Proprietary** (Gemini, Claude): best quality, managed, no weights | **Open source / open weights** (Gemma, Llama and others): inspect, fine-tune, run anywhere, including disconnected sites | Customization, portability, data sovereignty |

| Requirement | Model choice |
| --- | --- |
| Classify 50 million support messages a day into 12 categories at the lowest cost | A small model (Flash-Lite class), or a tuned SLM |
| A planner that decomposes ambiguous requests and calls ten tools | A large model (Pro class) |
| Inference must run in a factory with no internet connection | An open-weights SLM (Gemma) self-hosted on site |
| Model must use proprietary weights tuned in-house, served inside the company's VPC | Self-deployed model on an Agent Platform endpoint or on GKE |
| Spiky, unpredictable traffic and no MLOps team | A managed API (pay per token, scales automatically) |
| Steady, very high volume on one open model | Self-hosting can cost less than per-token pricing; compare with the managed API |

**Security.** Managed APIs on Agent Platform keep data in your Google Cloud boundary with IAM, regional or multi-regional endpoints, VPC Service Controls and CMEK; Google doesn't use customer data to train its models. Self-hosting adds control of weights and network, and the duty to patch and scale. In ADK, the `model` parameter takes a Gemini model string or another model through an integration (Claude, LiteLLM, Ollama, vLLM, Agent Platform hosted endpoints), so mixing models costs no rewrite.

> **Exam trap.** The biggest model is rarely the answer. When the stem stresses cost or latency for a narrow, repetitive task, choose the smallest model that meets the quality bar, measured with evaluation. A self-hosted model is justified by a stated need (custom weights, isolation, offline sites, steady volume), not by default.

<!-- section: adk-agents | objectives: 3.1.2 -->
## Building custom agents with ADK

ADK is Google's open source, model-agnostic framework for agents, available in Python, TypeScript, Go, Java and Kotlin. The core building block is the **LLM agent** (`LlmAgent`, alias `Agent`):

```text
from google.adk.agents import Agent

FAST_MODEL = "your-flash-model-id"   # a Flash-class Gemini model
PRO_MODEL = "your-pro-model-id"     # a Pro-class Gemini model

def get_order_status(order_id: str) -> dict:
    """Returns the shipping status of an order."""
    return {"order_id": order_id, "status": "shipped"}

refund_agent = Agent(
    name="refund_agent",
    model=FAST_MODEL,
    description="Handles refund requests for delivered orders.",
    instruction="Check eligibility, then explain the refund steps.",
    mode="single_turn",   # called as a tool: returns its result to the parent
)

root_agent = Agent(
    name="support_agent",
    model=PRO_MODEL,
    instruction="Help {user_name?} with orders. Use tools; never invent a status.",
    tools=[get_order_status],
    sub_agents=[refund_agent],
    output_key="last_answer",
)
```

| Parameter | Role |
| --- | --- |
| `name` | Unique identifier, used for delegation |
| `description` | Used by **other** agents to decide whether to route a task to this one: make it specific |
| `instruction` | Task, persona, constraints, tool guidance, output format; `{key}` inserts session state, `{key?}` tolerates a missing key |
| `tools` | Python functions (wrapped automatically, docstring and type hints become the tool schema), `BaseTool` instances, MCP and OpenAPI toolsets, `AgentTool` (legacy syntax in Python) |
| `sub_agents` | Child agents: chat-mode ones receive the conversation by transfer; `mode="single_turn"` ones are exposed to the parent as tools |
| `output_key` | Saves the final response in session state |
| `output_schema`, `input_schema` | Force a JSON response; validate arguments when the agent is called as a tool |
| `generate_content_config` | Temperature, max output tokens, safety settings |
| `planner` | `BuiltInPlanner` (the model's native thinking, with a thinking budget) or `PlanReActPlanner` (for models without built-in thinking) |
| `include_contents` | `'none'` sends only the current turn, for stateless helpers |

**Composition.** Besides LLM agents, ADK offers custom agents and graph and dynamic workflows that mix model reasoning with deterministic code (the template sequential, parallel and loop workflow agents are deprecated); chapter 32 covers orchestration. A sub-agent with `mode="single_turn"` is called like a function and returns its result to the parent: in Python, ADK prefers this over the direct `AgentTool(agent=...)` syntax. A chat-mode sub-agent takes over the conversation.

**Control points.** **Callbacks** run before and after the agent, the model call and each tool call (`before_tool_callback` can validate arguments or block a call; `after_model_callback` can filter a response). Content returned by `before_agent_callback` skips the agent and becomes its response; content returned by `after_agent_callback` does not replace the agent's output, it is emitted as an additional event. **Plugins** apply the same kind of hooks globally to every agent and tool of an app, for logging, retries or shared instructions (`GlobalInstructionPlugin` replaces the deprecated `global_instruction`).

**Run and test.** A `Runner` executes the agent with a session service and an optional memory service. The `adk` CLI runs it locally: `adk web` (development UI with traces), `adk run` (terminal), `adk api_server` (local API).

> **Exam tip.** A tool's docstring is part of the prompt: the model chooses tools from their names, descriptions and parameters. When an agent picks the wrong tool, fix the tool descriptions and the agent's `description` before changing the model.

<!-- section: sessions-memory | objectives: 3.1.3 -->
## Sessions, state and Memory Bank

| Concept | Scope | What it holds |
| --- | --- | --- |
| **Session** | One conversation thread (`id`, `app_name`, `user_id`) | The chronological **events** (messages, tool calls) and the session **state** |
| **State** | Key-value scratchpad | No prefix: this session; `user:` all sessions of the user in the app; `app:` all users of the app; `temp:` the current invocation only, never persisted |
| **Memory** | Across sessions | Searchable long-term knowledge about the user or past conversations |

Session services:

| Service | Persistence | Use |
| --- | --- | --- |
| `InMemorySessionService` | Lost when the process restarts | Local development and tests |
| `DatabaseSessionService` | Your relational database (PostgreSQL, MySQL, SQLite) | Self-managed persistence |
| `VertexAiSessionService` | **Agent Platform Sessions**, managed by Agent Runtime | Production on Google Cloud, no database to operate |

Update state through `output_key`, `EventActions(state_delta=...)`, or `tool_context.state` and `callback_context.state` in tools and callbacks. Modifying `session.state` directly on a session read from the service bypasses event tracking and can lose data.

**Agent Platform Memory Bank** generates long-term memories from conversations. An LLM **extracts** meaningful facts and **consolidates** them with existing memories of the same **scope** (by default `{"user_id": ...}` from the session): each generation creates, updates or deletes memories, and revisions keep the history. Generation can run in the background so the agent doesn't wait, at the end of a session or periodically; event ingestion streams conversation events and triggers generation by batching rules you configure. Retrieval is either all memories of a scope or a **similarity search** for the current conversation. A **TTL** can expire memories; topics and few-shot examples customize what is extracted.

```text
from google.adk.memory import VertexAiMemoryBankService
from google.adk.tools import preload_memory

memory_service = VertexAiMemoryBankService(
    project="example-agents", location="europe-west4", agent_engine_id="AGENT_RUNTIME_ID")

async def save_to_memory(callback_context):
    await callback_context.add_session_to_memory()

agent = Agent(name="concierge", model=FAST_MODEL,
              instruction="Use what you remember about the guest.",
              tools=[preload_memory], after_agent_callback=save_to_memory)
```

`load_memory` lets the model decide when to search memory; `preload_memory` retrieves relevant memories at the start of every turn. Locally, `adk web --memory_service_uri="agentengine://AGENT_RUNTIME_ID"` uses the same Memory Bank.

| Requirement | Configuration |
| --- | --- |
| Remember a guest's room preference next month | Memory Bank, scope per user, `preload_memory` or `load_memory` |
| Keep the cart during one chat, even if the server restarts | Persistent session service (Agent Platform Sessions) |
| Store a discount code valid only for this request | `temp:` state |
| A default currency shared by all users of the app | `app:` state |
| Memories must stay in the EU and use the company's key | CMEK set when the instance is created (key can't be changed later; not with the `global` endpoint); if the same instance also deploys the agent on Agent Runtime, a single EU region, because deployed runtimes don't support CMEK on `us` or `eu` |
| Each support engineer may read only memories of their own region's customers | IAM Conditions on memory scopes (`roles/aiplatform.memoryViewer`, `roles/aiplatform.memoryEditor`) |

> **Exam trap.** Sessions are not long-term memory, and Memory Bank does not replay transcripts: it stores consolidated facts. Memory is also an attack surface (memory poisoning): screen inputs with Model Armor and keep human review for critical actions.

<!-- section: agents-cli-skills | objectives: 3.1.4 -->
## Configuring skills with Agents CLI

Agents CLI ships **skills**, context files that `agents-cli setup` installs into the coding agents it finds (also `npx skills add google/agents-cli`; refresh with `agents-cli update`):

| Skill | Teaches the coding agent |
| --- | --- |
| `google-agents-cli-workflow` | Always active: the whole lifecycle, code preservation rules, model selection |
| `google-agents-cli-adk-code` | Agent types, tools, orchestration, callbacks, state, graph workflows |
| `google-agents-cli-scaffold` | `scaffold create`, `enhance`, `upgrade`, templates, deployment targets |
| `google-agents-cli-eval` | Metrics, dataset schema, LLM-as-judge, failure causes |
| `google-agents-cli-deploy` | Deployment, service accounts, rollback |
| `google-agents-cli-publish` | Registration in Gemini Enterprise (ADK or A2A), Agent Registry |
| `google-agents-cli-observability` | Cloud Trace, prompt-response logging, BigQuery Agent Analytics |

**Plugins and options at scaffold time.** `agents-cli create` selects the template (`--agent`), deployment target (`agent_runtime`, `cloud_run`, `gke`), session backend (`--session-type in_memory`, `cloud_sql` or `agent_platform_sessions`), `--memory-bank` (for templates that support it, such as the Claude Agent SDK template), and `--bq-analytics`, which wires the BigQuery Agent Analytics plugin into the agent for production analytics. Team **extensions** (`agents-cli extension add`) can contribute commands and skills, but the whole `extension` command group is marked **experimental**: not a production answer.

**Agent mode and human mode.** The same commands serve a coding agent and a person. For an agent, commands must run without prompts so they can be chained: `--yes` (`--auto-approve`) skips prompts and uses defaults. For a person at the terminal, `--interactive` (`-i`) turns on prompts to choose each option. `agents-cli login` requires `--interactive`: a person authenticates, then the agent works with those credentials.

```bash
agents-cli create claims-agent --agent adk_python --deployment-target agent_runtime \
  --session-type agent_platform_sessions --yes
agents-cli deploy --project example-agents --region europe-west4 --agent-identity
```

> **Exam tip.** A coding agent that stalls on a question during scaffolding or deployment lacks a non-interactive flag; a developer who wants to choose each option runs the command with `--interactive`. Persistent sessions (and Memory Bank, where the template supports it) are scaffold options, not code to write by hand.

<!-- section: key-points -->
## Key points

- **Models**: LLM for reasoning and planning, SLM for narrow high-volume tasks; managed API (per token, no operations) versus self-hosted (endpoint or GKE, control and custom weights); proprietary versus open weights. Choose per agent.
- **ADK**: `Agent` with `name`, precise `description`, `instruction` with state templating, function tools from docstrings, single-turn sub-agents (called as tools) versus chat sub-agents (handover), callbacks and plugins; `adk web` to test.
- **Sessions and state**: events and state per conversation; `user:`, `app:`, `temp:` prefixes; `VertexAiSessionService` for managed persistence.
- **Memory Bank**: extraction and consolidation per scope, background generation, similarity retrieval, TTL, IAM Conditions; `preload_memory` or `load_memory`.
- **Agents CLI**: `agents-cli setup` installs the skills; scaffold options for sessions, Memory Bank and BigQuery analytics; `--yes` for agents, `--interactive` for humans.
