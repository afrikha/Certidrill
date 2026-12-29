GitHub Copilot CLI brings the Copilot agent to the terminal: it answers questions, edits files, runs commands and works with GitHub, either in a conversation or from a single command in a script. The exam covers what it is, how to install and authenticate it, its main commands, the course of a session, and above all the permissions that you give it.

<!-- section: what-it-is | objectives: 2.2.1 -->
## What Copilot CLI is and what it adds

You start it with the command `copilot`. It runs on Linux, on macOS, and on Windows from PowerShell or the Windows Subsystem for Linux. It's an **agent**, not a command dictionary: you describe a goal, and it reads the project, proposes or applies changes, runs commands and corrects its own errors, within the permissions you allow.

| Benefit | Example |
| --- | --- |
| Stay in the terminal | Explain a failing build without switching to a browser |
| Act on local files and Git | "Rename this option everywhere and run the tests" |
| Work with GitHub | List issues, open a pull request; the GitHub MCP server is already configured |
| Automate | One command in a shell script or a pipeline |
| Hand work over | `/delegate` sends a task to Copilot cloud agent |

It replaces an older product with a similar name:

| | Retired `gh copilot` extension | GitHub Copilot CLI |
| --- | --- | --- |
| Form | Extension of GitHub CLI (`gh`) | Separate program, `copilot` |
| Capabilities | Suggest a command, explain a command | Full agent: files, commands, GitHub, MCP servers, sessions |
| Status | Stopped working on October 25, 2025 | Current product, included in every Copilot plan |

> **Exam trap.** `gh copilot suggest` and `gh copilot explain` belong to the retired extension. GitHub CLI itself isn't retired, and Copilot CLI doesn't need it: a `gh` sign-in is only a fallback for authentication.

<!-- section: install-authenticate | objectives: 2.2.2 -->
## Installing, authenticating and updating

Prerequisites: a Copilot plan, a supported system, and on Windows, PowerShell. Two special cases need no plan: your own model provider (without a GitHub sign-in, `/delegate` and the GitHub MCP server are then unavailable), and an eligible Microsoft Entra account (preview). Choose one installation method:

```bash
# npm, all platforms: needs Node.js 22 or later
npm install -g @github/copilot

# Homebrew, macOS and Linux
brew install --cask copilot-cli

# Install script, macOS and Linux
curl -fsSL https://gh.io/copilot-install | bash

# WinGet, Windows
winget install GitHub.Copilot
```

Node.js is a prerequisite of the **npm** method only. To update, run `copilot update`, or `/update` in a session. In a pipeline that must keep one version, start the CLI with `--no-auto-update`.

| Situation | Authentication |
| --- | --- |
| You work at your computer | OAuth with `/login` or `copilot login`: the browser opens |
| Remote terminal, dev container | OAuth with a device code to enter in a browser |
| Pipeline, container, no person present | A token in an environment variable |
| Nothing else is configured, but `gh` is signed in | The token of GitHub CLI, as a last resort |

The CLI looks for credentials in this order: `COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, `GITHUB_TOKEN`, the saved OAuth token, then GitHub CLI. An environment variable therefore silently wins over your sign-in, which explains many "wrong account" problems. `/user` shows the active account.

A personal access token must be **fine-grained**, owned by your **personal account**, with the account permission **Copilot Requests**. Classic tokens (`ghp_`) aren't supported. In GitHub Actions, a workflow of an organization's repository can use the built-in `GITHUB_TOKEN` with `copilot-requests: write`, if the organization's policy allows it.

**The policy that can block you.** With a seat from an organization or an enterprise, you can't use the CLI if an administrator has disabled the Copilot CLI policy:

- Enabled or disabled everywhere at the enterprise level: this decides for all organizations.
- "Let organizations decide": the CLI must be enabled in **at least one** organization that gives you a seat.

> **Exam trap.** A correct installation and a successful sign-in don't help if the policy is off. Reinstalling isn't the answer: ask the administrator to enable Copilot CLI. A policy for an IDE or an editor extension has no effect on the CLI either.

<!-- section: modes-and-commands | objectives: 2.2.3 -->
## Modes and slash commands

`Shift+Tab` moves between three modes in a session:

| Mode | Behavior | Choose it when |
| --- | --- | --- |
| Ask/execute (default) | Works on each request, asks for approval when needed, stops when it needs direction | You want to follow every step |
| Plan | Studies the code, asks questions, writes a plan; direct edits to project files are blocked | The change is large or the request is ambiguous |
| Autopilot | Continues step after step until the task is done | The task is well defined and the permissions are controlled |

Modes and permissions are separate. Autopilot decides whether Copilot **continues** alone; permissions decide what it may **do**. The option `--allow-all` removes approvals but doesn't start autopilot, and `--no-ask-user` only stops clarifying questions. In autopilot with manual approval, a request that needs an approval is denied, not displayed.

The commands to recognize:

| Need | Command |
| --- | --- |
| Plan before coding | `/plan` |
| Choose the model | `/model` |
| Add a file to the prompt | `@path/to/file` |
| Run a shell command yourself, without the model | `!git status` |
| Allow another folder, or change folder | `/add-dir`, `/cwd` |
| See what fills the context window | `/context` |
| Summarize the history to free space | `/compact` |
| See the usage of the session | `/usage` |
| See the changes made | `/diff` |
| Have the local changes reviewed | `/review`, or `/security-review` for vulnerabilities |
| Send the task to the cloud agent | `/delegate` |
| Split a large task between subagents | `/fleet` |
| Choose a custom agent | `/agent` |
| Manage MCP servers | `/mcp` |
| Create the custom instructions of the repository | `/init` |
| Send comments or report a problem | `/feedback` |

`/delegate` creates a branch and a draft pull request, and the work continues on GitHub even if you close your computer. It requires a GitHub sign-in, and both policies, Copilot CLI and Copilot cloud agent, must be enabled.

The CLI reads the same instructions as other surfaces, such as `.github/copilot-instructions.md`, path-specific instructions and `AGENTS.md`. Content exclusion and MCP policies also apply to it. If the policy for MCP servers is disabled, even the built-in GitHub MCP server is unavailable.

<!-- section: tool-permissions | objectives: 2.2.3, 2.2.5 -->
## Controlling what tools may do

In manual approval, Copilot asks before a tool that isn't already allowed runs. You can approve once, approve for longer (the session, or this location, depending on the prompt), or refuse and say what to do instead. Approving `rm` for longer covers **every** `rm` command, not only the one displayed.

Options set the rules in advance:

| Option | Effect |
| --- | --- |
| `--allow-tool='shell(git:*)'` | All Git commands without approval |
| `--allow-tool='write'` | File creation and modification without approval |
| `--deny-tool='shell(git push)'` | Never `git push` |
| `--allow-url=docs.github.com` | Access to one domain; other URLs still need approval |
| `--available-tools=...` | Only these tools exist for the model |
| `--allow-all-tools` | Every tool without approval |
| `--allow-all`, alias `--yolo` | Every tool, every path and every URL |

**Deny always wins**, even over `--allow-all`:

```bash
copilot --allow-tool='shell(git:*)' --deny-tool='shell(git push)'
```

By default, file access is limited to the current folder, its subfolders and the system's temporary folder. The detection of paths in shell commands isn't perfect, so this isn't a guarantee.

Between manual approval and full permission, `/permissions assisted` lets a model approve the requests that it judges safe and asks you about the others. For strong isolation, use a sandbox: `/sandbox enable` restricts the commands on your machine, and `copilot --cloud` runs the session in an environment hosted by GitHub.

> **Exam trap.** `--allow-tool` and `--available-tools` aren't synonyms. The first removes the approval prompt; the other tools remain available and can still ask. The second removes all the other tools, and `--allow-tool` can't bring back a tool that it leaves out.

<!-- section: interactive-session | objectives: 2.2.4 -->
## Running an interactive session

**1. Start in the right folder.** Go to the project, then enter `copilot`. If the folder isn't trusted yet, the CLI asks: yes for this session, yes for this and future sessions, or no, which ends the session. Trust lets the CLI load the project's configuration, such as its MCP servers. It's **not** the same as the permission to run a tool. Don't start from your home folder, and don't trust a repository that you haven't examined.

**2. Explore, then plan.** For a complex change, first ask Copilot to read the relevant files, then use `/plan`. It writes a structured plan and waits for your approval. Correct the plan: it costs less than correcting code. A quick fix in one file needs no plan.

**3. Steer.** You can send a message while Copilot works, and it takes the message into account in the current task. You can also queue a message for the next turn. When you refuse a tool, explain why, so that Copilot can try another way. To stop, press `Esc` twice, or `Ctrl+C`.

**4. Watch the context.** Near the limit of the context window, starting at about 80 % of it, the CLI compacts the history in the background. `/compact` does it on demand and accepts a focus, for example `/compact keep the database decisions`. Between two unrelated tasks, `/clear` or `/new` starts a fresh conversation, which gives better results than one endless session.

**5. Come back later.** Sessions are saved:

| Need | Command |
| --- | --- |
| Continue the most recent session, preferably of this repository | `copilot --continue` |
| Choose a session from a list, or by its name or ID | `copilot --resume` |
| Change session from inside the CLI | `/resume` |
| Try another approach without losing this one | `/fork` |

Resuming also restores the approvals that you gave for the rest of that session. A new session asks again.

**6. Roll back.** `/undo`, alias `/rewind`, opens a list of your earlier prompts. Choose one, then **Conversation only** or **Conversation + files**. The state returns to the moment **before** that prompt.

- Only the files that Copilot changed are restored. A file that you edited afterwards is skipped.
- A rewind can't be undone: later history is removed. Use `/fork` first to keep a copy.
- It works outside a Git repository too, but it doesn't replace commits. Commit before a large task, and check the result with `!git status`.

> **Exam tip.** Match the verb: reduce the history, `/compact`; start again, `/clear`; return to an earlier point, `/undo`; find a past session, `/resume`; copy the session, `/fork`.

<!-- section: scripts-and-automation | objectives: 2.2.5 -->
## Producing scripts and files from the terminal

**Interactively**, describe the script and its constraints, review it before it runs, then refine it:

```text
Create scripts/clean-logs.sh. It deletes *.log files older than 14 days in the
folder given as an argument. Add a --dry-run option that only lists the files.
Stop with an error if the argument is missing. Don't run it.
```

The request states the path, the behavior, the safe option, the error case and a limit on the execution. Test a destructive script with its dry run, on sample data.

**With a single prompt**, `-p` (or `--prompt`) runs the task and exits:

```bash
# Read only: print an answer without session statistics
copilot -p 'Summarize what src/billing/tax.js does in 80 words' -s

# Change files and run npm commands, nothing more
copilot -p 'Write unit tests for src/billing/tax.js and run them' \
  --allow-tool='write, shell(npm:*)' --no-ask-user
```

| Option | Use |
| --- | --- |
| `-p` | Non-interactive execution |
| `-s` | Only the answer, to store or to pipe |
| `--allow-tool` | The minimum permission for the task |
| `--no-ask-user` | No clarifying question, because nobody can answer |
| `--model` | The same model on every machine |
| `--share` | Export the session to a Markdown file, to review it later |

Nobody can answer a prompt in a non-interactive run, so any request that still needs approval is **denied**. If a job reports that it couldn't write a file, add the missing permission, not `--allow-all`. A prompt can also be piped to `copilot`; the piped text is ignored if `-p` is present.

For a job in GitHub Actions: install the CLI, supply a token from a secret or `GITHUB_TOKEN`, run `copilot -p` with precise permissions, then publish the result. Be especially careful with workflows that a pull request from a fork can trigger: its content could influence the agent.

| Requirement | Command line |
| --- | --- |
| Explain a file in a report | `copilot -p '...' -s` |
| Fix lint errors, no other command | `--allow-tool='write, shell(npm run lint:*)'` |
| Git commands allowed, but nothing is published | `--allow-tool='shell(git:*)' --deny-tool='shell(git push)'` |
| Everything allowed, in a disposable container | `--allow-all` |

> **Exam trap.** `--allow-all-tools` makes the example work, so it's a tempting answer. If the question mentions least privilege, a shared machine or production, choose the specific `--allow-tool` and `--deny-tool` rules.

After any run, review as you would review a colleague's work: read the diff, run the tests, then commit.

<!-- section: key-points -->
## Key points

- `copilot` is an agent in the terminal; the `gh copilot` extension stopped working in October 2025.
- Node.js 22 or later is a prerequisite of the npm installation only.
- Pipelines use a token in an environment variable. A personal token must be fine-grained, with Copilot Requests.
- With a company seat, the Copilot CLI policy must be enabled; `/delegate` also needs the cloud agent policy.
- Mode decides whether Copilot continues alone; permissions decide what it may do; deny rules always win.
- `-p` runs one prompt and exits. Requests that need approval are denied, so grant the minimum in advance.
- `/undo` restores Copilot's changes, not yours, and can't be reversed.
