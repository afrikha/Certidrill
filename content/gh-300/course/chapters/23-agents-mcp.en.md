An agent does more than answer: it plans, calls tools, edits files, checks the result and tries again. Exam questions describe a task and ask which mode to choose, how to connect an outside system, where a session runs and who can see it, or what a subagent can and can't do.

<!-- section: agent-mode | objectives: 2.3.1 -->
## Ask, plan or act

Copilot Chat in Visual Studio Code offers three built-in modes in the dropdown at the bottom of the chat view.

| Mode | What Copilot does | Choose it when |
| --- | --- | --- |
| **Ask** | Answers questions and proposes code for you to apply | You want to understand code, compare ideas or get a snippet |
| **Plan** | Researches with read-only tools, asks about unclear requirements, writes an implementation plan | The task is large or ambiguous and you want to approve the approach first |
| **Agent** | Chooses the files, edits them, runs commands, reads the errors and iterates until the task is done | The task has several steps, touches several files or needs an external tool such as an MCP server |

Plan mode changes no code until you approve the plan. You can then start the implementation, which hands the plan to agent mode, or open the plan in the editor and save it as Markdown.

Agent mode exists in VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode, but not in Neovim. Plan mode is missing from Visual Studio. If the **Agent** option doesn't appear, an administrator has probably disabled agent mode for IDEs.

**Multi-file edits.** You state the result you want; in agent mode Copilot decides which files to change. The edits appear in the editor and in a *working set*, where you keep or undo each change, each file or everything. An older *edit mode*, in which you pick the files yourself, is no longer described in the VS Code documentation. Reason about the need: many files plus commands to run means agent mode.

> **Exam trap.** Pending edits are already saved to disk. **Keep** only marks them as reviewed: it doesn't stage or commit anything. Files changed by a terminal command may not appear in the working set, so check the Git diff as well.

**Staying in control.** By default you confirm the commands that need approval; some can run automatically, depending on settings and policy. While the agent works you can send a follow-up prompt to redirect it, or stop it.

| You want to | Use | What it doesn't do |
| --- | --- | --- |
| Reject some edits and keep the conversation | **Undo** in the working set | Remove turns from the chat |
| Go back to an earlier point of the conversation | **Restore Checkpoint** | Reverse terminal commands, deployments or calls to external services |
| Prevent a type of action from running unseen | Tool approvals and permission levels | Limit what an approved command can reach (that is sandboxing) |

<!-- section: mcp | objectives: 2.3.2 -->
## Connecting tools and data with MCP

The **Model Context Protocol (MCP)** is an open standard that connects AI applications to external tools and data. An MCP server exposes mainly *tools* (actions such as "read an issue"), and can also offer *resources* (data) and *prompts*.

| Where | How servers are configured |
| --- | --- |
| VS Code, for everyone who opens the project | `.vscode/mcp.json` in the repository, with a `servers` object |
| VS Code, for you in all workspaces | Your user configuration |
| Copilot CLI | Its own local configuration; the GitHub MCP server is built in |
| Copilot cloud agent and Copilot code review | Repository **Settings > Copilot > MCP servers**, JSON with an `mcpServers` object, written by a repository administrator |

This is the form that GitHub documents, and the one to know for the exam. Recent versions of VS Code run Copilot in a new way and share servers through a file named `.mcp.json` at the root of the project; they can convert the old file. Define a server in only one of the two VS Code locations: duplicates can conflict. You use the tools in **agent mode**; the tools icon lists the servers and lets you switch tools off.

A shared VS Code file can look like this:

```json
{
  "servers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
```

The repository setting on GitHub has its own format. The `tools` key says which tools the agent may call:

```json
{
  "mcpServers": {
    "tracker": {
      "type": "http",
      "url": "https://tracker.example.com/mcp",
      "tools": ["get_ticket", "search_tickets"],
      "headers": {
        "Authorization": "$COPILOT_MCP_TRACKER_TOKEN"
      }
    }
  }
}
```

Points to know for the repository setting:

- The **GitHub** and **Playwright** servers are configured by default. The GitHub server uses a token that can only read the current repository; Playwright only reaches the agent's own environment (`localhost`).
- Secrets and variables must have a name that starts with `COPILOT_MCP_`, otherwise the configuration can't read them.
- The cloud agent calls the allowed tools **without asking for approval**. List specific tools, read-only when possible, rather than `*`.
- Only tools are supported, not resources or prompts. Remote servers that authenticate with OAuth aren't supported there.
- Copilot code review only uses tools that declare themselves read-only (`readOnlyHint: true`).

**What governs access**

| Question | Answer |
| --- | --- |
| Can members use MCP at all? | The **MCP servers in Copilot** policy of the organization or enterprise. It is **disabled by default** |
| Whom does it cover? | Users with a Copilot Business or Copilot Enterprise seat. Free, Pro, Pro+ and Max users aren't governed by it |
| How do we allow only approved servers? | An allowlist in the enterprise `managed-settings.json` file: the recommended method |
| Can we use a private registry instead? | Yes, with **Restrict MCP access to registry servers** set to **Registry only**: a public preview with weaker enforcement |
| Does it control the GitHub MCP server in other vendors' tools? | No. The policy covers Copilot |

> **Exam trap.** A new Copilot Business member has a valid `.vscode/mcp.json` but no MCP tools, while a colleague on Copilot Pro has them. The file isn't the problem: the organization hasn't enabled the policy.

Before enabling a server, check its publisher, its tools and its credentials, and use a service account with narrow rights for shared repositories. Enable only the *toolsets* you need on the GitHub MCP server: fewer tools make tool choice more accurate.

<!-- section: agent-sessions | objectives: 2.3.3 -->
## Agent sessions, on your machine or in the cloud

A **session** is one conversation with an agent and the work attached to it. First decide where it runs.

| | Local session | Cloud session |
| --- | --- | --- |
| Started from | Agent mode in an IDE, Copilot CLI, GitHub Copilot app | Issue, **Agents** tab, github.com/copilot, pull request comment, IDE, CLI, REST API, GitHub Mobile |
| Works on | Your files, tools and branch | An isolated GitHub-hosted environment and a branch |
| Best for | Work that you want to guide closely | A well-defined task that you review later |
| Result | Changes in your folder | Commits on a branch, usually `copilot/...`, and a pull request |

**Starting.** Assigning an issue to Copilot always produces a pull request. Copilot receives the title, the description and the comments that exist **at that moment**: later comments on the issue aren't read, so continue on the pull request. When you start from a prompt, ask for a pull request in the prompt or create it from the session when the diff suits you. Mentioning `@copilot` on an existing pull request makes it work on that branch.

**Following and steering.** The session log shows the reasoning, the tools used and the checks run. To redirect the agent, type in the box under the log: the message is taken into account after the current tool call, and nothing restarts. Each steering message consumes AI credits. **Stop session** ends the run but keeps the commits already pushed.

**Resuming.** From the **Agents** tab, **Open in VS Code** and **Continue in GitHub Copilot CLI** bring the work of a cloud session to your machine. The cloud has two environments, and they differ:

| | GitHub Actions environment | Cloud sandbox |
| --- | --- | --- |
| Repositories | One per session | Several in the same organization |
| Same live session on several clients | No, it lives on the GitHub website | Yes: website, mobile, app, CLI |
| Setup | Setup steps, larger or self-hosted runners | No custom runners |
| Visibility by default | Shared with people who can access the repository | Not shared |
| Duration | 59 minutes at most | The 59-minute limit doesn't apply |

In both cases, a task works on one branch at a time and opens at most one pull request.

Local sessions are **not shared** by default. Sharing one gives colleagues a read-only view: they can't steer it. A Copilot CLI session can also be steered from GitHub.com or GitHub Mobile with *remote control*, but it still runs on your computer, which must stay on and connected.

**Reviewing.** Treat the pull request as a colleague's work:

- Commits are signed, authored by Copilot, with the person who started the task as co-author and a link to the session log in the message.
- Copilot can't approve or merge its own pull request, and **the approval of the person who asked for the work doesn't count** toward the required approvals.
- By default, GitHub Actions workflows don't run on its pushes until someone with write access clicks **Approve and run workflows**. Look first for changes in `.github/workflows/`.
- Ask for changes with an `@copilot` comment, or push commits yourself.

> **Exam trap.** Only people with **write access** to the repository can make the cloud agent work. A comment from an outside reader is never passed to it.

<!-- section: subagents | objectives: 2.3.4 -->
## Subagents

A **subagent** receives one task from the main agent, works in its **own context window** and returns only its result. The files it read and the attempts it made don't fill the main conversation.

| Good candidate | Poor candidate |
| --- | --- |
| Explore a large codebase and list the relevant files | A one-line fix |
| Read long logs or many documents and summarize them | Steps that each depend on the previous one |
| Review a change from two independent angles, in parallel | Work where you want to discuss each decision |

Let Copilot delegate on its own, or ask for it in plain language:

```text
Use a subagent to find every place where session tokens are validated.
Don't change any file. Return the file paths and a short summary.
```

GitHub's documentation names a tool to enable first in VS Code, `runSubagent`. It belongs to the older *Local* sessions, which VS Code is removing by February 2027. Copilot sessions use their own tool, with nothing to enable.

Write a complete request: goal, files, whether edits are allowed, expected answer. In an IDE, a subagent doesn't stop to ask questions, and it may not know the rest of the conversation.

Limits to remember:

- In an IDE, GitHub documents that a subagent by default uses the main session's tools and model, and **can't create other subagents**. This describes the older Local sessions.
- In **Copilot CLI**, nesting is allowed: the documented default depth is 6 levels. At the limit, the innermost agent can't start another one.
- Subagents aren't available in Visual Studio.
- A smaller main context doesn't mean a smaller bill: each subagent makes its own model requests.
- Separate context doesn't mean separate files. Two subagents that edit the same folder can collide; use worktrees or separate sessions for isolated changes.

Copilot CLI and the GitHub Copilot app add `/fleet`: the main agent splits the work, runs independent parts in parallel and combines the results.

> **Exam trap.** A **custom agent** is a definition (a Markdown profile in `.github/agents` with instructions and allowed tools). A **subagent** is a running worker, with or without such a profile. `AGENTS.md` is neither: it holds instructions.

| Requirement | Answer |
| --- | --- |
| Reusable specialist that can read but never edit | Custom agent with a restricted tool list |
| Long investigation without filling the chat | Subagent |
| Task that continues while your laptop is closed | Cloud session |
| Data from an outside ticket system | MCP server |

<!-- section: key-points -->
## Key points

- Ask explains, Plan proposes without touching code, Agent edits several files and runs commands until the task is done.
- Checkpoints restore files and chat, never external effects.
- MCP connects tools and data. The policy is off by default and covers Business and Enterprise seats only.
- In the cloud, allowed MCP tools run without approval: list only what the task needs.
- An issue assigned to Copilot becomes a pull request; later issue comments aren't read.
- The requester's approval of a Copilot pull request doesn't count, and workflows wait for a person.
- Subagents have their own context, return a result, and cost their own requests. Nesting is possible in Copilot CLI; in an IDE, GitHub documents that it isn't by default.
