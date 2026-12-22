An AI-based network automation solution chains a user, a large language model (LLM), an agent loop, MCP servers or other tools, and finally controllers and devices. Every link adds a way for untrusted text to become an action on the network. The exam gives you such a solution (a diagram, an MCP server, agent code, a configuration file) and asks which risk it shows and which control reduces it. This chapter takes the risks one at a time, using the names of the OWASP Top 10 for LLM Applications and the MCP security guidance, with network examples.

<!-- section: attack-surface | objectives: 4.2.1 -->
## The attack surface of an AI automation solution

Start every exhibit by drawing the trust boundaries: where text comes from, and what it can make happen.

| Component | What it holds or does | What can go wrong |
| --- | --- | --- |
| User and chat interface | Natural-language requests | Direct prompt injection, requests outside the user's rights |
| System prompt | Role, rules, output format | Treated as a security control; secrets written into it |
| LLM (hosted or self-hosted) | Chooses answers and tool calls | Hallucination, manipulation by injected text, data sent to a third party |
| Agent loop (host, MCP client) | Sends the model's tool calls to tools | Executes calls without checks, loops without limit |
| MCP servers and tools | Wrap Catalyst Center, Meraki, RESTCONF, SSH, files | Too many tools, too much privilege, no authentication |
| Data the model reads | Device output, syslog, tickets, documents, web pages, tool descriptions | Indirect prompt injection, poisoned or stale data |
| Credentials | API keys, device passwords, OAuth tokens | Over-broad scope, leaked through prompts, logs or environment |

Two principles drive most answers:

- **The model is not a security boundary.** Its output can be steered by anything in its context, so every decision that matters (authorization, input validation, approval of a change) is enforced in code or in the downstream system, never by asking the model to behave.
- **What the model can do equals what its tools can do with their credentials.** Reduce the tools, then the credentials, then the autonomy.

<!-- section: prompt-injection | objectives: 4.2.1 -->
## Prompt injection, direct and indirect

OWASP defines prompt injection as input that alters the LLM's behavior or output in unintended ways. The input does not need to be visible or readable by a human, only parsed by the model.

| Type | Where the text comes from | Network examples |
| --- | --- | --- |
| Direct | The user's own prompt | A user asks the assistant to ignore its rules and push a configuration they are not allowed to change |
| Indirect | External content the model reads | An interface description, an SNMP location, a syslog message, an LLDP neighbor name, a ticket comment, a wiki page or an MCP tool description that contains instructions |

Indirect injection is the one that matters most in network automation: an agent that summarizes `show` output or syslog is reading text that anyone able to configure a device, send a log line or edit a ticket can control. Retrieval-augmented generation (RAG) and fine-tuning do not remove the risk.

Mitigations listed by OWASP, applied to automation:

- Constrain the model's role in the system prompt, and define the expected output format, then **check it with deterministic code** (a JSON schema, an allowlist of commands or actions).
- Segregate and label untrusted content (device output, logs, retrieved documents) so it is passed as data, not as instructions.
- Least privilege: handle privileged functions in code with the application's own tokens instead of giving them to the model.
- Human approval for high-risk actions.
- Adversarial testing: treat the model as an untrusted user when you test trust boundaries.

> **Exam trap.** "Add a sentence to the system prompt telling the model to ignore instructions found in device output" is not a sufficient control. OWASP is explicit that prompt injection has no fool-proof prevention and that the system prompt must not be used as a security control. The correct answers limit what a manipulated model can do: fewer and narrower tools, read-only credentials, validation outside the model, approval of changes.

The system prompt itself can leak. OWASP's system prompt leakage risk says the prompt is not a secret: never put credentials, connection strings or role rules in it, and never rely on it to enforce authorization.

<!-- section: excessive-agency | objectives: 4.2.1 -->
## Excessive agency and tool permissions

Excessive agency (OWASP) is the vulnerability that lets damaging actions happen in response to unexpected, ambiguous or manipulated model output, whatever caused the malfunction (hallucination or injection). Its three root causes map directly to exam answers:

| Root cause | Network automation example | Control |
| --- | --- | --- |
| Excessive functionality | An MCP server exposes `run_command(device, command)` when the use case only needs interface status; a test tool left enabled after development | Expose only the tools the use case needs; replace open-ended tools (any command, any URL, any shell) with narrow ones (`get_interfaces`, `set_description`) |
| Excessive permissions | The read-only assistant uses a Catalyst Center account with full administrative rights, or a Meraki read-write API key; one privileged service account for every user | Credentials with the minimum role; act in the user's own context with the minimum scope |
| Excessive autonomy | The agent pushes configuration to production without confirmation | Human-in-the-loop approval for high-impact actions; change windows; dry runs |

Two more OWASP controls: **complete mediation** (the downstream system authorizes every request, the LLM does not decide whether an action is allowed) and input sanitization in the tools. Logging, monitoring and rate limiting do not prevent excessive agency, but they limit the damage and help detect it.

Cisco applies the same rule to its own MCP server: the Meraki MCP server documentation recommends giving the agent an API key associated with read-only Dashboard access, because an agent that holds a read-write key may call the Dashboard API directly and make changes outside the MCP server.

> **Exam tip.** When a question asks for the *most effective* control against an agent changing the network unexpectedly, prefer the answer that removes the capability (read-only credential, tool not exposed) over one that only detects it (logging) or asks the model nicely (prompt wording).

<!-- section: mcp-risks | objectives: 4.2.1 -->
## Risks specific to MCP servers and clients

MCP gives the model tools; the MCP specification and its security best practices list the weaknesses to look for.

| What you see | Risk | Fix |
| --- | --- | --- |
| HTTP transport, no authentication configured | FastMCP servers default to `auth=None`: anyone who can reach the endpoint can call every tool | Configure an auth provider (for example a JWT verifier that checks issuer and audience) or enforce it in a gateway and block direct access |
| `host="0.0.0.0"` on a server meant for local use | Reachable from the whole network | Bind to `127.0.0.1` locally; the Streamable HTTP specification says servers must validate the `Origin` header (DNS rebinding) and, when running locally, should bind only to localhost. Binding to 127.0.0.1 is **not an authentication boundary**: other local processes and, through the browser, web pages can still reach the port |
| Server forwards the client's token unchanged to Catalyst Center or another API | Token passthrough (forbidden by the MCP authorization specification): no audience check, broken audit trail, confused deputy | Accept only tokens issued for this server; use the server's own credentials toward downstream APIs |
| One token with every scope granted up front | Large blast radius if it leaks | Scope minimization: start with read scopes, step up only when a privileged tool is first used |
| Third-party local (stdio) server installed from a one-line command | Runs with the user's privileges: code execution, access to files and credentials | Check provenance, pin versions, run in an isolated environment, show the exact command before consenting; give a file server the narrowest directory that works, read-only if possible, never the home directory |
| Tool descriptions from a server you do not control | The model reads them as instructions: an injection surface | Review the tool list (MCP Inspector), prefer clients that pin tool definitions, keep few servers |
| Tool marked `readOnlyHint: true` | Annotations are **hints**; clients must treat them as untrusted unless the server is trusted | Enforce read-only with credentials and server code, not with the annotation |
| Tool that fetches any URL | Server-side request forgery (SSRF) toward internal addresses or cloud metadata | Allowlist destinations, block private ranges, use an egress proxy |

The MCP tools specification adds obligations on both sides: servers must validate all tool inputs, implement access controls, rate limit invocations and sanitize outputs; clients should prompt for confirmation on sensitive operations, show tool inputs before calling, validate results before passing them to the model, apply timeouts and log tool usage for audit.

Credentials deserve their own check. A local stdio server may inherit the environment of whatever launched it, so secrets exported globally in a shell profile reach every server. MCP's local server guidance: pass secrets per server, give each server its own narrowly scoped token, and keep long-lived secrets out of plaintext client configuration files.

<!-- section: data-output-risks | objectives: 4.2.1 -->
## Data leakage, unsafe output and runaway agents

| OWASP risk | In network automation | Control |
| --- | --- | --- |
| Sensitive information disclosure | Running configurations with passwords, SNMP communities, keys or customer data sent to an external LLM service; personal data in tickets | Redact before sending, choose a deployment that meets data-residency and privacy requirements, minimize the data each tool returns |
| Improper output handling | Model output pasted into a CLI session, a shell (`shell=True`), `eval`, a SQL query or a file path | Treat the model like any untrusted user: validate against a schema or allowlist, parameterize, encode for the context; resolve a file path first, then refuse it outside the allowed directory |
| Misinformation | A hallucinated command, an invented Ansible parameter, a wrong subnet calculation presented confidently | Verify against device state and documentation before acting (chapter 45) |
| Unbounded consumption | An agent loop that never stops calling tools; a flood of requests that exhausts the LLM budget (denial of wallet) | Cap tool turns, set timeouts, limit input size, rate limit and set budgets |

OWASP separates the two output risks: **improper output handling** is about output passed downstream without validation; **excessive agency** is about the model being *able* to act. An exhibit can show both at once.

<!-- section: reading-an-exhibit | objectives: 4.2.1 -->
## Interpreting a given solution

The following MCP server is an exhibit to analyze, not a model to copy.

```python
import subprocess
from fastmcp import FastMCP

mcp = FastMCP("netops")


@mcp.tool
def run_command(device: str, command: str) -> str:
    """Run any EXEC or configuration command on a device."""
    out = subprocess.run(f"ssh admin@{device} '{command}'",
                         shell=True, capture_output=True, text=True)
    return out.stdout


if __name__ == "__main__":
    mcp.run(transport="http", host="0.0.0.0", port=8000)
```

| Line | Risk | Better design |
| --- | --- | --- |
| `FastMCP("netops")` with HTTP and no `auth` | Unauthenticated endpoint | Auth provider with audience check, or a protected gateway |
| `host="0.0.0.0"` | Exposed on every interface | `127.0.0.1` for local use; network exposure only behind authentication and TLS |
| `run_command` with free text | Excessive functionality: one open-ended tool reaches every command | Narrow tools per task, typed and constrained parameters |
| `ssh admin@...` | Excessive permissions: a privilege-15 account for every request | Per-task accounts with command authorization (AAA) on the device |
| f-string into `shell=True` | Improper output handling: model-controlled text reaches a shell | No shell; library calls with argument lists; strict validation |
| No confirmation step | Excessive autonomy | Approval in the agent before any configuration change |

In answer options, "any command runs with administrative rights" and "unauthenticated connections are accepted from any host" are risks; "the tool returns standard output" is not.

<!-- section: key-points -->
## Key points

- Map the solution: user, system prompt, LLM, agent loop, MCP servers, data the model reads, credentials. Untrusted text plus tools equals risk.
- Prompt injection can be direct (user) or indirect (device output, logs, tickets, documents, tool descriptions). It cannot be fully prevented; limit what a manipulated model can do.
- The system prompt is neither a secret nor a security control: no credentials in it, no authorization by it.
- Excessive agency has three causes: functionality, permissions, autonomy. Fix with fewer and narrower tools, least-privilege credentials (read-only keys), human approval and authorization in downstream systems.
- MCP: authenticate HTTP servers (FastMCP defaults to `auth=None`), bind local servers to `127.0.0.1` (which does not authenticate the caller), no token passthrough, minimal scopes, vet third-party and local servers, treat annotations and tool descriptions as untrusted.
- Validate model output before it reaches a CLI, shell or API; redact sensitive data; cap loops, timeouts and budgets.
