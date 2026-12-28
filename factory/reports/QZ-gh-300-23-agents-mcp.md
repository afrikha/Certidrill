# QZ-gh-300-23-agents-mcp — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/23-agents-mcp.yaml`: 10 questions, 7 `single` and 3 `multi` (7, 9 and 10).
- 2.3.1: 01, 06. 2.3.2: 04, 07, 10. 2.3.3: 02, 05, 09. 2.3.4: 03, 08.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 24 bank questions on 2.3.1 to 2.3.4 were read, and the stems and answers of the others that mention agents, MCP or approvals.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 01 and `gh300-2b-checkpoint-and-database`: there, what a checkpoint doesn't reverse. Here, one file to undo without a checkpoint.
- 05 and `gh300-1b-workflow-file-changed-by-agent`: there, the runs must not be approved yet. Here, the diff is read and safe, so they are.
- 07 and `gh300-2b-mcp-works-for-friend`: same policy, including the personal plan. The quiz adds the surfaces and the tools of other vendors.
- 08 and `gh300-2b-subagent-facts`: the bank states that a folder is shared. The quiz makes it decide the organization of the work.
- 09 and `gh300-2b-setup-steps-needed`, `gh300-2b-who-sees-the-session`: the environment is the opposite one, and it's combined with sharing.
- 10 and `gh300-2b-review-skips-mcp-tool`, `gh300-2b-agent-must-only-read-tickets`: the quiz combines both rules with the default servers and Copilot CLI. This is the closest pair.

## Points that no question depends on
`runSubagent`, nesting and its depth, `.vscode/mcp.json` and its format, edit mode, deletion of cloud sessions, private registry (preview), connectors (preview).

## Doubts, and facts deduced rather than quoted
- 02, 04, 05, 10: assigning an issue to Copilot is described without a label in "Kick off a task", but as a public preview in "Using Copilot in the cloud on GitHub". It's only a situation or a wrong option.
- 06: goes beyond the chapter, which names sandboxing in one table cell. Permission levels and the sandbox come from the VS Code pages. That `../billing` can't be changed is deduced: the working directory and common tool folders are writable by default, this folder is neither. The sandbox doesn't block the network by default, and it's experimental on Windows, hence macOS 15 in the stem.
- 08: that subagents of Copilot CLI work in the folder of the session is deduced from the VS Code page on subagents, which says that a separate context doesn't guarantee separate files. `/new worktree` and `--worktree` are in the CLI command reference.
- 09: the session data page says that a cloud sandbox session can be shared and is unshared by default. The exact menu isn't described there, so the option doesn't name it.
- Nothing was run on GitHub, in VS Code or in Copilot CLI.

## Chapter 23: to correct or complete
- Subagents: `runSubagent` and "can't create other subagents" describe the deprecated Local harness of VS Code. With the Copilot harness, the tool is `task`, and the request is made in plain language. docs.github.com still describes the old behavior.
- MCP: `.vscode/mcp.json` with `servers` is also the older VS Code format (see `Q-gh-300-2b.md`).
- Working set: "may not appear" is now "don't appear" in VS Code for files changed by a terminal command.
- Worth adding: the permission levels (Manual, Assisted, Allow all) and the sandbox; worktrees in Copilot CLI; the MCP rules of question 10 side by side (`tools`, `readOnlyHint`, default servers).
- Deletion of cloud sessions: the session data page now separates the two cases. Sessions on GitHub Actions can only be archived, sandbox sessions can be deleted.

## Bank
No error found in the mock-exam questions read.

## Sources
docs.github.com and code.visualstudio.com, read as Markdown with `curl` (API of BRIEF-2027B, and `.md` pages), not with WebFetch. No refusal. No sample question or practice test opened.
