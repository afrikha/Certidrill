Coding agents plan, edit, run and test code on a developer's behalf. The exam names two of them: **Google Antigravity**, Google's agentic development platform, and **Claude Code on Google Cloud**, Anthropic's coding agent using Claude models served by Agent Platform. Questions test the architect's choices around them: which tools and MCP servers the agent may reach and with which credentials, where its commands run, how a refactoring or a security patch is made safely, how a team's conventions become rules, skills, hooks, subagents and plugins, and how Agents CLI lets the coding agent build, deploy and govern production agents.

<!-- section: configure-coding-agents | objectives: 2.1.1 -->
## Configuring coding agents: models, MCP servers, skills and tools

**Antigravity** runs as a desktop app (orchestrates agent teams, reviews plans and diffs), IDE extensions (VS Code, JetBrains IDEs, Visual Studio, Eclipse, Zed, Xcode, Android Studio), the `agy` terminal CLI and a Python SDK. Enterprises authenticate with Google Cloud SSO, Workforce Identity Federation or Application Default Credentials, bill through the Agent Platform API or Gemini Enterprise licenses, choose Global, US or EU endpoints, log requests in their own project and can place it under VPC Service Controls. Agents report through reviewable **artifacts**: implementation plans, walkthroughs, diffs, screenshots.

**MCP servers** give the agent tools. Antigravity reads `mcp_config.json`: global `~/.gemini/config/mcp_config.json`, per workspace `.agents/mcp_config.json`, or inside a plugin.

```json
{
  "mcpServers": {
    "bigquery": {
      "serverUrl": "https://mcp.example.com/bigquery/mcp",
      "authProviderType": "google_credentials",
      "enabledTools": ["list_datasets", "execute_sql_readonly"]
    },
    "local-lint": {
      "command": "npx",
      "args": ["-y", "example-lint-mcp"]
    }
  }
}
```

| Setting | Meaning |
| --- | --- |
| `command`, `args`, `env` | Local server over stdio |
| `serverUrl` | Remote server; must use **Streamable HTTP** (the legacy HTTP+SSE transport is not supported) |
| `authProviderType: google_credentials` | Calls a Google Cloud remote MCP server with Application Default Credentials (`gcloud auth application-default login`), so IAM decides what the tools can do |
| `oauth`, `headers` | OAuth 2.0 with PKCE, or an API key or bearer token |
| `enabledTools`, `disabledTools` | Expose only the tools the task needs |

Unconfigured MCP tools ask for approval; permission rules can target `mcp(server/tool)` or `mcp(server/*)`. Default timeouts are 300 seconds to connect and 180 seconds per tool call.

**Claude Code on Google Cloud** uses Claude models through Agent Platform (formerly Vertex AI), so prompts, billing and quotas stay in the company's project:

```bash
gcloud services enable aiplatform.googleapis.com
export CLAUDE_CODE_USE_VERTEX=1
export CLOUD_ML_REGION=global
export ANTHROPIC_VERTEX_PROJECT_ID=example-dev-ai
gcloud auth application-default login
```

Enable the Claude models in Model Garden first. Developers need `roles/aiplatform.user` (permission `aiplatform.endpoints.predict`), or a custom role with only that permission. Pin model versions with `ANTHROPIC_DEFAULT_OPUS_MODEL`, `ANTHROPIC_DEFAULT_SONNET_MODEL` and `ANTHROPIC_DEFAULT_HAIKU_MODEL` before a team rollout; a model not offered on the global endpoint gets a `VERTEX_REGION_CLAUDE_*` override. Claude Code adds MCP servers with `claude mcp add` (or a project `.mcp.json` committed with the repository), and skills as `SKILL.md` folders under `.claude/skills/`.

> **Exam trap.** A coding agent inherits the permissions of the credentials it runs with. Give it a dedicated project or identity with only the roles the task needs and expose only the needed MCP tools; never paste a service account key into a prompt or a config file in the repository.

<!-- section: sandboxes | objectives: 2.1.2 -->
## Running coding agents in secure sandboxes

| Environment | Isolation it gives | Choose it when |
| --- | --- | --- |
| **Antigravity terminal sandbox** | OS-level isolation of the agent's shell commands (Linux namespaces, macOS Seatbelt, Windows AppContainer): project folders writable, `~/.ssh` and `.env` blocked, **no network** unless a domain is allowed | Developers run agents on their own machines |
| **Cloud Workstations** | Managed development environments in your project and VPC, from admin-defined configurations (image, machine, service account, no public IP, timeouts) | Code must stay off laptops; standard toolchains; agents run next to private resources |
| **GKE Agent Sandbox** | Each agent's code in its own Pod isolated from the node kernel by **GKE Sandbox** (gVisor) or microVMs; default-deny NetworkPolicy per SandboxTemplate | Running untrusted, LLM-generated code at scale |

**Antigravity permission presets** (app): **Request Review** (sandbox off, always ask), **Default** (sandbox on; sandboxed commands run without asking, others ask), **Auto** (sandbox on; safe reversible commands may run outside, risky ones ask; **not available for business or enterprise accounts**, including Antigravity in Gemini Enterprise), **Turbo** (sandbox off, no prompts). In the CLI, set `"enableTerminalSandbox": true` (with `"toolPermission": "proceed-in-sandbox"` to run sandboxed commands without asking) or use `--sandbox`; `agy --mode=auto` exists only where Auto is offered (personal accounts). Rules refine the boundary: `command(git push)` allow, `command(sudo *)` deny, `write_file` deny on sensitive paths, `read_url` to allow a domain.

**GKE Agent Sandbox** adds Kubernetes resources: **Sandbox** (one stateful Pod with stable identity and storage; can be suspended), **SandboxTemplate**, **SandboxWarmPool** (pre-warmed Pods ready in under a second) and **SandboxClaim**. The controller is an open source Kubernetes SIG Apps project that you install and upgrade yourself. Pod snapshots, which save and restore a sandbox's state, need gVisor.

> **Exam trap.** Turbo mode or "always proceed" removes both the prompts and the sandbox: never the answer when the stem mentions untrusted code, secrets or production credentials. A standard container on GKE without GKE Sandbox shares the node kernel and is not a sandbox for generated code.

<!-- section: refactor-patch | objectives: 2.1.3 -->
## Refactoring, optimizing and patching with coding agents

Coding agents are effective when the task is bounded and verifiable. The safe loop:

1. **Plan first.** Ask for an implementation plan (Antigravity `/plan`) and review it before any edit: scope, files touched, risks.
2. **Pin behavior with tests.** Before refactoring, have the agent write or run characterization tests; for a vulnerability, a test that reproduces it.
3. **Change in small steps** in a branch or worktree; the agent runs the build, tests and linters after each step.
4. **Measure** for performance work: a baseline and a benchmark or trace before and after; keep the change only if the metric improves.
5. **Review** the diff and walkthrough; merge through the normal pipeline and code review.

| Task | What the agent does | Evidence to require |
| --- | --- | --- |
| Refactor legacy code (for example split a module, migrate a framework) | Restructure without changing behavior | Existing and new tests pass unchanged |
| Optimize an execution runtime (slow endpoint, cold starts, memory) | Remove N+1 queries, add caching, upgrade the language runtime, trim the container image | Latency or cost metric before and after |
| Patch an application-layer vulnerability (SQL injection, XSS, unsafe deserialization, vulnerable dependency) | Fix the code path, bump the dependency, add input validation | A failing test that now passes; the scanner finding cleared |

> **Exam tip.** The right answer keeps a human reviewer and an automated gate (tests, scanners, the CI pipeline) between the agent and production. "Let the agent push the fix directly to the main branch" fails Google-recommended practice even when the fix is correct.

<!-- section: antigravity-customization | objectives: 2.2.1 -->
## Customizing Antigravity: rules, skills, hooks, subagents and plugins

| Customization | What it is | Where |
| --- | --- | --- |
| **Rules** | Persistent constraints and conventions added to context | `AGENTS.md` or `GEMINI.md` (always on); `.agents/rules/*.md` with a `trigger`; global `~/.gemini/config/rules/` |
| **Skills** | A folder with `SKILL.md` (instructions) and optional `scripts/`, `examples/`, `resources/` for a multi-step procedure | `.agents/skills/<name>/`; global `~/.gemini/config/skills/` |
| **Lifecycle hooks** | Commands run on agent events | `.agents/hooks.json`; global `~/.gemini/config/hooks.json` |
| **Custom subagents** | Specialized agents the main agent delegates to | `.agents/agents/<name>.md` |
| **Plugins** | A versioned bundle of skills, MCP servers, subagents, rules and hooks, with a `plugin.json` manifest | `.agents/plugins/`; `agy plugin install` |

**Rules** take a `trigger`: `always_on`, `model_decision` (only the description is loaded until relevant), `glob` (when matching files are touched) or `manual` (@-mention, in the app only: the Antigravity CLI doesn't support rule mentions). A rules file without a valid `trigger` is silently ignored, and a file over 24 KB is truncated. Active global and `always_on` rules share a 20,000-token budget.

**Skills** use progressive disclosure: the agent sees every skill's name and `description` on each turn, reads the full `SKILL.md` only when relevant, then follows it. The description is required: it is how the agent decides to use the skill. A skill also becomes a slash command (`/release-notes`).

```text
---
name: release-notes
description: Write release notes from merged pull requests when the user asks for release notes or a changelog.
---
1. Run scripts/list_merged.sh --help, then run it for the requested range.
2. Group changes by Features, Fixes, Security.
3. Save the result to docs/releases/ and show a summary.
```

**Hooks** are events (`SessionStart`, `PreToolUse`, `PostToolUse`, `PreInvocation`, `PostInvocation`, `Stop`) mapped to commands that read JSON on stdin and answer JSON. A `PreToolUse` hook with a `matcher` on tool names returns a `decision` (`allow`, `auto_approve`, `deny`, `ask`, `force_ask`) and can rewrite arguments; `PostToolUse` only observes; `SessionStart` and `PreInvocation` can inject context.

**Subagents** are Markdown files whose frontmatter sets `name`, `description` (when to delegate), `tools`, `model` (`inherit`, `flash`, `pro`), `commandExecutionPolicy` (default `sandbox`), `mcpServers` and `skills`; the body is the system prompt. A subagent starts with a clean context, runs in the background, can work in its own Git worktree (`branch` mode), and inherits the parent's sandbox settings.

**Plugins** are installed from the official or partner marketplace, a GitHub repository or a local folder (`agy plugin install`, `list`, `disable`, `uninstall`, `validate`); `agy plugin import` migrates Gemini CLI extensions and Claude Code plugins.

| Requirement | Customization |
| --- | --- |
| "Always use our logging library" in every conversation | An always-on rule |
| A ten-step release procedure used now and then | A skill |
| Block any `rm -rf` or any write to `infra/prod/`, whatever the prompt | A `PreToolUse` hook returning `deny` |
| A security reviewer with read-only tools, run in parallel with the coder | A custom subagent with a restricted `tools` list |
| Share all of the above with every team, versioned | A plugin |

> **Exam trap.** Rules and skills are instructions the model may misread; a hook is code that runs every time. When the stem says something must **never** happen, the answer is a hook or a permission rule, not a sentence in `AGENTS.md`.

<!-- section: agents-cli | objectives: 2.2.2 -->
## Augmenting Antigravity with Agents CLI

**Agents CLI** (`agents-cli`, open source) is a command-line tool plus a set of skills that teach a coding agent the full lifecycle of a production agent on Google Cloud. `uvx google-agents-cli setup` installs the CLI and its skills into the coding agents it finds (Antigravity CLI, Claude Code and others). From Antigravity, the developer then asks in natural language ("build an agent that triages support tickets and deploy it"), and the skills make the agent run the right commands.

| Lifecycle step | Command | Purpose |
| --- | --- | --- |
| Build | `agents-cli create ticket-agent --prototype` | Scaffold from a template (ADK Python by default; ADK Go, LangGraph, Claude Agent SDK) |
| Scale | `agents-cli scaffold enhance . --deployment-target agent_runtime`, then `agents-cli deploy` | Add CI/CD and a target (`agent_runtime`, `cloud_run`, `gke`) and deploy |
| Govern | `deploy --agent-identity`, `--agent-gateway-egress`; `publish gemini` | Per-agent identity, gateway policies, registration in Gemini Enterprise |
| Optimize | `agents-cli eval run --fail-under`, Cloud Trace, BigQuery Agent Analytics | Evaluation gate, traces of agent, model and tool steps, analytics |

**Extensions** (`agents-cli extension add|list|update|remove`, installed from git, a local path or PyPI, at project scope by default) contribute commands and skills, but the CLI reference marks the whole `extension` group **experimental**: never pick it as the production answer.

> **Exam tip.** "Developers already use Antigravity and the platform team wants every agent they ship to be evaluated and deployed with its own identity" points to **Agents CLI skills** driving `eval run --fail-under` and `deploy --agent-identity` in CI, not to a wiki page of manual steps. Company policy checks belong in the CI pipeline and in Agent Gateway policies, not in an experimental CLI extension.

<!-- section: key-points -->
## Key points

- **Configure**: MCP servers in `mcp_config.json` (stdio or Streamable HTTP, `google_credentials`, `enabledTools`); Claude Code on Google Cloud with `CLAUDE_CODE_USE_VERTEX`, `CLOUD_ML_REGION`, `ANTHROPIC_VERTEX_PROJECT_ID`, `roles/aiplatform.user` and pinned models.
- **Sandbox**: Antigravity terminal sandbox (no network by default; Turbo disables it), Cloud Workstations in your VPC, GKE Agent Sandbox with gVisor and default-deny network policies.
- **Refactor and patch**: plan, test first, small steps, measure, human review and CI gate.
- **Customize Antigravity**: rules (constraints), skills (procedures on demand), hooks (enforced code), subagents (delegation with clean context), plugins (versioned bundles).
- **Agents CLI**: skills that drive build, deploy, publish, evaluate and observe; extensions are experimental.
