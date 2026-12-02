An agent combines a user's request, a model's decisions and real credentials. Security therefore has to answer four questions the exam keeps asking: how the agent **authenticates** when it calls a tool, which resources it can **ever** reach, where its traffic is **observed and enforced**, and which **governance** controls (registry, policies, content screening) apply to every agent of the organization. This chapter covers OAuth 2.0 and secure tool execution, Principal Access Boundary (PAB) policies for agent identities, Agent Gateway, and the policy model built on Agent Registry and Model Armor. Chapter 52 goes deeper into guardrails, human approval and identity propagation.

<!-- section: tool-authentication | objectives: 5.1.1 -->
## Authentication and secure tool execution

Pick the credential by asking **on whose behalf** the call is made and **what the target accepts**:

| Target and situation | Credential | How the agent gets it |
| --- | --- | --- |
| Google Cloud API, the agent acts on its own authority | Agent Identity token (certificate-bound) | Application Default Credentials, no code; IAM roles on the agent principal |
| Google Cloud MCP server (BigQuery, for example) | OAuth 2.0 access token with the service scope, plus IAM (`roles/mcp.toolUser` and service roles) | Agent Identity, or the user's token when data access must follow the user |
| Third-party SaaS API, data belongs to each user | **3-legged OAuth** (authorization code with user consent) | Auth manager auth provider; ADK requests consent the first time |
| Third-party API, server-to-server | **2-legged OAuth** (client credentials) | Auth manager auth provider |
| Third-party API that only supports keys | API key | Auth manager (preferred) or Secret Manager, granted per secret |
| Another agent on Agent Runtime | IAM | Custom role with `aiplatform.reasoningEngines.query` on the target agent |

**ADK constructs.** Tools declare how they authenticate instead of embedding secrets:

| Construct | Purpose |
| --- | --- |
| `auth_scheme` and `auth_credential` on OpenAPI and MCP toolsets | Describe the OAuth 2.0, OIDC, API key or service account scheme the API expects |
| `McpToolset(..., auth_scheme=...)` | Authenticated connection to a remote MCP server |
| `AuthenticatedFunctionTool` | A function tool that receives a credential |
| `GcpAuthProviderScheme(name=..., scopes=[...])` with `GcpAuthProvider` | Delegates the flow to the Agent Identity auth manager |
| `adk_request_credential` | The function call ADK emits when user consent is needed; the client sends the user to the consent page and resumes with a function response of that name |

The auth manager stores client secrets, API keys and user tokens in a Google-managed vault, runs the OAuth consent and code exchange, and injects headers (`Authorization`, `X-Goog-Api-Key`) into tool and MCP calls. The agent principal needs **Agent Identity User** (`roles/agentidentity.user`) on each auth provider it uses. Setup details are in chapter 52.

**Secure tool execution checklist:**

- Least privilege: request the narrowest OAuth scopes and use read-only tools when the task only reads; block write tools with IAM deny policies.
- Validate arguments before execution in `before_tool_callback` (allowed values, amounts, tenants) and return an error instead of running the tool.
- Run model-generated code only in an isolated sandbox (Agent Platform Code Execution, GKE Agent Sandbox), never in the agent's own process with its credentials.
- Never put tokens or keys in prompts, instructions, session state or logs: the model can repeat what it sees.
- Require human approval for irreversible actions (payments, deletions), covered in chapter 52.

> **Exam trap.** A service account key in an environment variable, or a user's refresh token stored by the agent, is never the best answer. For Google Cloud targets use Agent Identity; for third-party targets use the auth manager. Choose 3-legged OAuth when the target must enforce each **user's** permissions, 2-legged OAuth when the agent acts as itself.

<!-- section: principal-access-boundary | objectives: 5.1.2 -->
## Principal Access Boundary policies for agents

IAM allow policies **grant** access; a **Principal Access Boundary (PAB)** policy defines the resources a set of principals is **eligible** to access, whatever roles they hold. For agents, PAB is evaluated on outbound calls: an agent subject to a PAB policy can only reach the projects, folders or organizations the policy lists, even if someone grants it a role elsewhere by mistake.

| Element | Details |
| --- | --- |
| Policy | Organization resource: `organizations/ORG_ID/locations/global/principalAccessBoundaryPolicies/POLICY_ID` |
| Rules | Each rule lists `resources` (projects, folders, organizations) with `effect` `ALLOW`, the only allowed value |
| `enforcementVersion` | Which permissions the policy can block; pin a numeric version rather than `latest` to avoid unexpected loss of access |
| Binding | Attaches the policy to a **principal set**; optional condition on `principal.type` or `principal.subject` |
| Limits | 500 rules and 500 resources per policy, 1,000 policies per organization, 10 policies per principal set |

**Principal sets that include agent identities:**

| Principal set | Covers |
| --- | --- |
| Agent identities of a project's trust domain | Every agent identity in that project (by default) |
| Project | Service accounts, workload identity pools and agent identities in the project |
| Folder | The same, in every project under the folder |
| Organization | Every identity of the organization, agents included |

```json
{
  "displayName": "Claims agents stay in claims projects",
  "details": {
    "rules": [
      {
        "description": "Claims folder only",
        "resources": ["//cloudresourcemanager.googleapis.com/folders/123456789"],
        "effect": "ALLOW"
      }
    ],
    "enforcementVersion": "1"
  }
}
```

```bash
gcloud iam principal-access-boundary-policies bindings create example-pab-binding \
  --organization=organizations/ORGANIZATION_ID \
  --policy=example-policy \
  --target-principal-set=cloudresourcemanager.googleapis.com/organizations/ORGANIZATION_ID
```

**Evaluation rules:**

- PAB never grants: the agent still needs an allow policy on the resource.
- Several PAB policies on the same principal are additive (union of eligible resources).
- Bindings on a folder or organization principal set also cover agents in descendant projects.
- Policies fail closed: an evaluation error blocks access.
- A principal under PAB loses access to Google-owned public resources unless a rule allows their organization.
- Only permissions in the enforcement version are blocked; publicly cached content can still be viewed.

| Requirement | Control |
| --- | --- |
| Agents in the claims project must never touch HR projects, whatever roles they are granted | PAB policy listing the claims folder, bound to the claims project's agent principal set |
| Grant one agent read access to one dataset | IAM allow policy (role binding), not PAB |
| No agent may ever call a specific dangerous permission | IAM deny policy |
| Limit which network destinations and MCP servers agents can call | Agent Registry and Agent Gateway policies |

> **Exam trap.** PAB "caps reach", allow policies "grant", deny policies "remove specific permissions". A stem that wants to stop over-granting mistakes from turning into data exfiltration across projects, for every agent at once, points to PAB. PAB works on resource containers (projects, folders, organizations), not on individual tools or URLs.

<!-- section: agent-gateway | objectives: 5.1.3 -->
## Agent Gateway: monitoring traffic and tracking agents

**Agent Gateway** is the network entry and exit point for agent interactions: human-to-agent, agent-to-tool (MCP) and agent-to-agent. It checks Agent Identity, Agent Registry and policies on every call, and emits telemetry.

| Mode | Direction | Enforces |
| --- | --- | --- |
| **Client-to-Agent** | Ingress, in front of the agent | Client request authorization, prompt inspection |
| **Agent-to-Anywhere** | Egress, from the agent to tools, remote MCP servers, SaaS APIs and other agents | Workload-bound identity, registry compliance, IAM access policies, payload sanitization |

**Where it runs (stage):**

| Host | Proxy infrastructure | Stage |
| --- | --- | --- |
| Agent Runtime and Gemini Enterprise | Google-managed | Available |
| GKE | Ingress: GKE Gateway API (regional Application Load Balancer); egress: Secure Web Proxy and ambient networking | Available |
| Cloud Run | Application Load Balancer and Secure Web Proxy | Limited Preview |
| Clusters outside Google Cloud (Agent Gateway for cross-cloud) | Envoy proxies you manage | Limited Preview |

It understands MCP (with JSON-RPC inspection, so policies can target individual tools), A2A, REST and gRPC. One gateway governs up to 5,000 resources registered in Agent Registry. It is managed with `gcloud network-services agent-gateways` (REST resource `agentGateways`).

**Monitoring and tracking.** Agent Gateway writes access logs with every allow and deny decision to **Cloud Logging** (exportable with a sink to BigQuery, Pub/Sub, Cloud Storage or Google SecOps), metrics to **Cloud Monitoring**, and feeds the observability dashboard; its **Cloud Trace** integration is **Preview**, so base production answers on logs and metrics. Because every call carries the agent's SPIFFE identity and targets a registry entry, you can answer "which agent called which tool, for which user, and was it allowed" across all runtimes, without instrumenting each agent.

**Setup order** recommended by Google: provision agent identities, register destinations in Agent Registry, configure IAM policies, configure Model Armor, configure semantic governance policies, then deploy the gateway. Use dry-run and inspect-only modes (`DRY_RUN`, `INSPECT_ONLY`) to observe the effect of each control before enforcing it.

> **Exam trap.** Once traffic goes through Agent Gateway, **all connections are blocked unless an IAM policy explicitly grants access** to a registered destination. A newly added MCP server that agents cannot reach usually lacks a registry entry or an allow policy, not a firewall rule. And do not propose Agent Gateway on Cloud Run as a production answer: it is Limited Preview.

<!-- section: governance-policies | objectives: 5.1.4 -->
## Governance and policy enforcement

Google's governance model for agents is layered; each layer answers one question:

| Layer | Question | Service |
| --- | --- | --- |
| Identity | Who made the request? | Agent Identity (SPIFFE ID, mTLS and DPoP by default) |
| Catalog | Which destinations are approved? | Agent Registry |
| Policies | What is permitted? | IAM allow, deny and PAB policies; Model Armor; semantic governance policies |
| Enforcement | Where are policies applied? | Agent Gateway |
| Evidence | What happened? | Cloud Audit Logs (agent and delegating user), gateway access logs, agent traces |

**Agent Registry for governance.** The registry is the inventory: agents, MCP servers, tools, endpoints and skills, registered automatically in the governance project or manually as `Service` resources. A **management boundary** aggregates the agents and MCP servers of member projects into a management project, giving one inventory for the organization. Policies reference registry resource names, so an unregistered destination cannot be allowed.

**Model Armor for content policy.** Model Armor screens prompts and responses for responsible AI categories, prompt injection and jailbreak, sensitive data, malicious URLs and CSAM.

| Need | Model Armor setting |
| --- | --- |
| Different rules for user prompts and model responses of one app | Two **templates** |
| A minimum standard every template in the project must meet | **Floor settings** |
| Screen Google Cloud MCP server traffic in the project | Floor setting with `--add-integrated-services=GOOGLE_MCP_SERVER`: sanitizes `tools/call` and `prompts/get` requests and responses and tool execution errors, **not** `tools/list`, `resources/*` or notifications |
| Screen prompts and tool responses on all agent traffic without code changes | Model Armor policy on Agent Gateway |
| Observe detections before blocking anything | Enforcement **Inspect only**, then **Inspect and block** |
| Balance false positives for safety categories | Confidence `Medium and above` (avoid `Low and above` for general categories) |

```bash
gcloud model-armor floorsettings update \
  --full-uri=projects/example-agents/locations/global/floorSetting \
  --enable-floor-setting-enforcement=TRUE \
  --add-integrated-services=GOOGLE_MCP_SERVER \
  --google-mcp-server-enforcement-type=INSPECT_AND_BLOCK \
  --enable-google-mcp-server-cloud-logging
```

A floor-setting change applies to every integrated service of the project (Agent Platform too), not only MCP traffic. Poisoned tool descriptions arrive through `tools/list`, which the floor setting does not screen: review and register MCP servers in Agent Registry before agents use them.

**Other policy tools:**

- **IAM deny policies** on MCP tools can filter by principal, read-only attribute, service or tool name: for example, deny read-write tools to every agent of a project.
- **Semantic governance policies** express business rules about tool use in plain language (Preview); **token management policies** for shared token budgets are announced as coming soon. Neither is a production answer today.
- **Audit**: agent identities appear in Cloud Audit Logs, with both the agent and the delegating user for delegated calls.
- Policy Controller is deprecated: do not choose it for new agent governance designs.

| Requirement | Answer |
| --- | --- |
| Security team needs one list of every agent and MCP server in the company | Agent Registry with a management boundary |
| Block prompt injection in documents returned by tools | Model Armor on egress (Agent Gateway) |
| Agents must never use write tools of Google Cloud MCP servers | IAM deny policy on non-read-only MCP tools |
| Every new Model Armor template must at least detect jailbreaks | Floor settings |

> **Exam trap.** Model Armor does not decide access, and IAM does not inspect content. An agent reaching an unapproved server is fixed with the registry, IAM and the gateway; a harmful or injected payload from an approved server is fixed with Model Armor. Good answers usually combine both.

<!-- section: key-points -->
## Key points

- **Tool authentication**: Agent Identity for Google Cloud APIs; auth manager for third parties (3LO per user, 2LO as the agent, API keys); `roles/agentidentity.user` on the auth provider; no keys or tokens in code, prompts or state; validate tool arguments; sandbox generated code.
- **PAB**: organization policy listing eligible projects, folders or organizations, bound to principal sets that include agent identities; never grants; additive; fails closed; pin `enforcementVersion`.
- **Agent Gateway**: Client-to-Agent and Agent-to-Anywhere modes; available for Agent Runtime, Gemini Enterprise and GKE, Limited Preview for Cloud Run and cross-cloud; default deny; access logs to Cloud Logging (Cloud Trace integration is Preview); dry-run first.
- **Governance**: identity, registry, policies, gateway, evidence. Agent Registry as the inventory; Model Armor templates and floor settings; IAM deny on MCP tools; semantic governance is Preview.
