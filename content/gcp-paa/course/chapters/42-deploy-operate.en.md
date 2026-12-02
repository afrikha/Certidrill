A working prototype becomes a production agent when it runs on the right platform, recovers from failures and is observed closely enough to catch drift, slow tools, loops and hallucinations before users do. The exam gives a use case with constraints (operational overhead, control, compliance, latency, cost) and asks for the **runtime**; it describes a symptom and asks for the **root cause and fix**; and it asks which **telemetry** or optimization addresses a performance, reliability or cost goal.

<!-- section: runtime-selection | objectives: 4.2.1 -->
## Selecting the deployment runtime

| | **Agent Runtime** (formerly Agent Engine) | **Cloud Run** | **GKE** |
| --- | --- | --- | --- |
| Model | Fully managed, opinionated agent runtime | Serverless containers | Kubernetes you configure |
| Built-in agent services | Agent Platform Sessions, Memory Bank, Code Execution, Agent Identity, evaluation and observability integrations | None built in: wire sessions (Cloud SQL, Firestore, Memorystore or Agent Platform Sessions) and memory yourself; Agents CLI can give the service its own Agent Identity principal | None built in: same as Cloud Run, plus your own platform add-ons |
| Frameworks | ADK (full integration), LangChain, LangGraph, AG2, LlamaIndex, CrewAI and custom templates | Any containerized code | Any containerized code |
| Scaling | Automatic, no configuration needed | Automatic per request, scale to zero, minimum instances to avoid cold starts | Autoscalers you configure (HPA, cluster autoscaler), node pools with GPUs or TPUs |
| Operational overhead | Lowest | Low | Highest |
| Control | Lowest | Medium (container, networking, revisions) | Full (network policies, sidecars, service mesh, sandboxes) |
| Cost model | Usage of the managed runtime | Pay per use, nothing when idle | Cluster resources, committed use discounts for steady load |
| Hosts custom MCP servers | No | Yes | Yes |
| Agent Gateway | Available (Google-managed) | Limited Preview | Available |

**Decision table:**

| Requirement | Runtime |
| --- | --- |
| Small team, ADK agent, managed sessions and long-term memory, least operations | Agent Runtime |
| The company already runs its services on Cloud Run and wants one deployment model, scale to zero for a low-traffic internal agent | Cloud Run |
| Platform team runs Kubernetes, strict compliance and data residency, custom network policies | GKE |
| Agent code runs next to a self-hosted open model on GPUs, with untrusted generated code isolated in sandboxes | GKE (GPU node pools, Agent Sandbox) |
| A custom MCP server shared by many agents | Cloud Run (or GKE); Agent Runtime does not host MCP servers |
| Register the agent in Gemini Enterprise with managed sessions, memory and identity and the least setup | Agent Runtime |

**Deploying.** Agents CLI scaffolds the deployment target at creation (`--deployment-target agent_runtime`, `cloud_run` or `gke`) with Terraform infrastructure and Cloud Build CI/CD; `agents-cli deploy` deploys it, and `--agent-identity` turns on Agent Identity. For Cloud Run, new Agents CLI projects run the service as its own Agent Identity principal by default (`create --cloud-run-identity-default agent_identity`; `service_account` keeps a service account). ADK's own deployment guides cover the same three targets. Agent Runtime also accepts a container image from Artifact Registry or a Dockerfile it builds for you. Its API resource is still named `ReasoningEngine` for backward compatibility.

```bash
agents-cli deploy --project example-agents --region europe-west4 --agent-identity
```

> **Exam trap.** "Full control" and "least operational overhead" point to opposite runtimes. Do not choose GKE because it is the most powerful: choose it when the stem states a Kubernetes team, a policy or isolation need, or specialized hardware. When the stem stresses managed memory, sessions and minimal operations, the answer is Agent Runtime.

<!-- section: troubleshooting | objectives: 4.2.2 -->
## Troubleshooting agent issues

Start every investigation from a **trace**: each agent invocation is a tree of spans (agent, model calls, tool calls) with durations, inputs and outputs. It shows where time goes, which tool returned what, and how many reasoning steps the agent took.

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Quality slowly drops with no code change | **Drift**: user requests changed, source data changed, a model alias moved to a new version | Pin model versions; online monitors with alerts; re-run the golden set and add new production cases |
| Quality drops right after a release | Prompt, tool description or model change | Compare evaluation runs of both versions; roll back the revision |
| One request takes 30 seconds | **Tool invocation latency**: a slow API, or independent tools called one after another | Read the tool spans; run independent calls in parallel (parallel branches of a graph workflow); cache results; set tool timeouts; place the agent in the region of its data and model endpoint |
| The agent calls the same tool repeatedly and never answers | **Reasoning loop**: unclear tool errors, an exit condition never met, conflicting instructions | A hard bound: a counter in a graph or dynamic workflow (graph cycles are not bounded automatically), or a `before_tool_callback` that counts calls and stops; return explicit error messages from tools; clarify instructions |
| `429 RESOURCE_EXHAUSTED` from the model | Quota or shared capacity exceeded | Retries with exponential backoff; a smaller model for simple steps; Provisioned Throughput for steady, critical traffic; quota increase |
| `PERMISSION_DENIED` right after a redeployment | Agent Identity creates a new principal at each deployment | Reapply bindings to the new `spec.effectiveIdentity`, or grant to the project principal set |
| Tool calls fail only in production | Missing role, unreachable private endpoint, egress blocked by policy | Audit logs, Agent Gateway access logs, network path |
| Answers ignore earlier turns | In-memory session service lost state at restart, or context truncated | Persistent sessions (Agent Platform Sessions); summarize or trim history |
| Confident answers that are not in the documents | Hallucination: retrieval missed, or the model ignores context | Check retrieved chunks in the trace; grounding instructions; groundedness evaluation |

**Loop control in code.** Bound every iterative pattern twice: a hard limit and a semantic exit.

```text
def stop_runaway_tools(tool, args, tool_context):
    count = tool_context.state.get("temp:tool_calls", 0) + 1
    tool_context.state["temp:tool_calls"] = count
    if count > 8:
        return {"error": "Tool budget exceeded. Answer with what you have or ask the user."}
    return None   # None lets the tool run

agent = Agent(name="research_agent", model=PRO_MODEL, tools=[search_catalog],
              before_tool_callback=stop_runaway_tools)
```

Returning a value from `before_tool_callback` skips the tool and uses that value as its result, so the model receives a clear instruction instead of another call.

> **Exam trap.** Increasing the timeout or the model size does not fix a reasoning loop; it makes each lap more expensive. The fix is a bound (an iteration counter, a tool-call budget) and a clearer exit condition or tool error message. ADK's template `LoopAgent` (with `max_iterations`) is deprecated in favor of graph-based workflows, so expect the bound to be written in code.

<!-- section: monitoring-optimization | objectives: 4.2.3 -->
## Monitoring and optimizing agents

| Signal | Google Cloud tool | Use |
| --- | --- | --- |
| Traces (OpenTelemetry) | **Cloud Trace** | Latency per step, tool and model spans, reasoning path; evaluate collected traces directly in Agent Platform Evals |
| Logs | **Cloud Logging** (prompt-response logging, Agent Gateway access logs) | Debug individual conversations; audit; Observability Analytics (formerly Log Analytics) queries |
| Metrics and alerts | **Cloud Monitoring** | Request count, error rate, latency percentiles, alerting policies and SLOs |
| Product analytics | **BigQuery Agent Analytics** plugin (`agents-cli create --bq-analytics`) | Event-level tables of agent activity for dashboards and cost attribution |
| Quality over time | **Online monitors** (Agent Platform Evals) | Scores on live traffic, drift alerts |
| Network-level telemetry | **Agent Gateway** feeding Agent Observability | Every agent-to-tool and agent-to-agent call in one place |

Prompt and response logs can contain personal data: restrict access to them, set retention and redact sensitive fields before export.

**Optimizing by goal:**

| Goal | Levers |
| --- | --- |
| Lower latency | Smaller or faster model for routing and extraction steps; parallel tool calls; streaming responses; fewer, better retrieved chunks; minimum instances to avoid cold starts; co-locate agent, data and model endpoint |
| Lower cost | Route simple requests to a Flash-Lite class model; context caching for long, repeated system prompts or documents; limit `max_output_tokens`; `include_contents='none'` for stateless helper agents; trim conversation history; cap tool and model calls per request |
| Higher reliability | Retries with backoff on model and tool calls; fallback model; idempotent tools; persistent sessions; health checks and revision rollback on Cloud Run or GKE |
| Fewer logic errors | Trace review of failed cases; tool trajectory metrics; deterministic graph workflow nodes for fixed steps; output schemas |
| Fewer hallucinations | Grounding with RAG or Google Search grounding; instruct the agent to cite sources and say it does not know; groundedness metrics in CI and online monitors |

| Requirement | Answer |
| --- | --- |
| Find which of five tools makes requests slow | Cloud Trace spans for the tool calls |
| Alert when the agent's error rate exceeds 2 % for 10 minutes | Cloud Monitoring alerting policy |
| Monthly dashboard of conversations, tool usage and cost per business unit | BigQuery Agent Analytics plugin and BigQuery reporting |
| Detect a slow decline of answer quality on production traffic | Online monitors with alerts |
| A long product catalog is resent in every request | Context caching |

> **Exam tip.** Monitoring answers usually pair a **signal** with a **tool**: latency breakdown means Cloud Trace, thresholds and paging mean Cloud Monitoring, analytical history means BigQuery, quality drift means online evaluation. A dashboard of averages does not explain a single slow conversation; a trace does.

<!-- section: key-points -->
## Key points

- **Runtime**: Agent Runtime for managed sessions, memory, identity and least operations; Cloud Run for serverless containers, scale to zero and hosting MCP servers; GKE for control, compliance, GPUs and sandboxes.
- **Deploy**: `agents-cli create --deployment-target`, `agents-cli deploy --agent-identity`; Cloud Run services from new Agents CLI projects run as their own Agent Identity principal.
- **Troubleshoot from traces**: drift (pin versions, online monitors), tool latency (parallelize, cache, timeouts), loops (iteration counter, tool budget in `before_tool_callback`), 429 (backoff, smaller models, Provisioned Throughput), new principal after redeployment.
- **Monitor**: Cloud Trace, Cloud Logging, Cloud Monitoring, BigQuery Agent Analytics, online monitors, Agent Gateway telemetry.
- **Optimize**: right-size models per step, context caching, fewer tokens and calls, retries and fallbacks, grounding and groundedness checks.
