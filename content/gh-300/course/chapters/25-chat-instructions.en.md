Copilot Chat answers better when you point it at the right context, and it becomes consistent when the rules of the project are written down. This chapter covers the vocabulary of the chat box, the models and limits, then the files that carry your conventions: custom instructions, which apply by themselves, and prompt files, which you run.

<!-- section: chat-keywords | objectives: 2.5.2 -->
## Participants, variables and slash commands

In VS Code, three characters have a special meaning in the chat box:

| Character | Name | Purpose | Examples |
| --- | --- | --- | --- |
| `@` | Chat participant | Address a specialist of one domain | `@github`, `@terminal`, `@vscode`, `@azure` (preview) |
| `#` | Chat variable | Add precise context | `#file`, `#selection`, `#function`, `#class`, `#sym`, `#project` |
| `/` | Slash command | Run a common request without writing it in full | `/explain`, `/fix`, `/tests`, `/fixTestFailure`, `/new`, `/clear`, `/help` |

They combine in one prompt:

```text
/tests #selection Use the test framework of the project. Cover the empty
list and a negative amount.

@terminal Why did the last command fail?

@github Which open issues mention the export feature?
```

Two commands are easy to confuse. In VS Code, `/new` creates a new **project**, whereas `/clear` starts a new **chat**. In chat on GitHub.com, `/new` starts a new conversation, and `/rename` and `/delete` manage existing ones.

The same characters behave differently on GitHub.com: there, `@` attaches a repository, a file, an issue or a pull request to the conversation. The available list depends on the editor, its version and the context: type the character alone to see it.

> **Exam trap.** Choose by the need. "Ask about the editor's settings": `@vscode`. "Limit the answer to the lines I selected": `#selection`. "Generate tests quickly": `/tests`. A participant is *who* answers, a variable is *what* it looks at, a command is *what* it does.

After an answer, expand the list of **references** at the top: it shows the files that Copilot used, including your instructions file. If the right file is missing, attach it and ask again.

<!-- section: chat-models-limits | objectives: 2.5.2 -->
## Models, feedback and usage limits

**Choosing a model.** The model picker is under the chat box. A fast model suits simple questions; a model with stronger reasoning suits a difficult bug or a design choice. **Auto** lets Copilot choose according to the task and to availability.

What you see in the picker depends on:

- your **plan**: Copilot Free and Copilot Student only have automatic selection;
- the **client** you use;
- the **policies** of the organization, which can disable a model. *Auto* respects them as well.

> **Exam trap.** The model chosen in chat doesn't change the model used for **inline suggestions**, which has its own setting. And it doesn't change the model of Copilot code review, which can't be chosen.

On GitHub.com, you can also regenerate an answer with another model and compare the two, or edit an earlier question to open a separate branch of the conversation.

**Getting better answers.** Keep one subject per conversation and start a new one when the subject changes, because old messages still influence the answers. Follow up with a precise correction rather than repeating the same prompt. Chapter 42 covers history in detail.

**Giving feedback.** Thumbs up and thumbs down appear next to an answer. They inform GitHub about quality; they don't correct the answer or teach Copilot your conventions. For that, write instructions.

**Limits.** Two different mechanisms can stop you:

| | Rate limit | AI credits used up |
| --- | --- | --- |
| Meaning | Too many requests in a short time | The usage included in the plan is consumed |
| Duration | Temporary | Until more usage is available |
| What to do | Wait and retry, space out automated requests | Allow additional usage with a budget, or change plan; with a company seat, ask the administrator |

Larger context and stronger models consume more credits. Sending only the relevant files is good for both quality and usage.

<!-- section: instruction-types | objectives: 2.5.1 -->
## Custom instructions: which type, which file

Custom instructions are written once and added **automatically** to the requests in their scope. They save you from repeating "we use Vitest" in every prompt.

| Type | Where | Applies to |
| --- | --- | --- |
| Personal | Your settings in Copilot Chat on GitHub.com | Your conversations **on GitHub.com** only |
| Repository-wide | `.github/copilot-instructions.md` | Every request made in the context of the repository |
| Path-specific | `.github/instructions/NAME.instructions.md` with `applyTo` | Requests about files that match the pattern |
| Agent | `AGENTS.md`, or `CLAUDE.md` and `GEMINI.md` | Agents, including those of other vendors |
| Organization | Organization settings, **Copilot > Custom instructions**, by an owner | All members, for sessions on the GitHub website and for code review |

Organization instructions need a Copilot Business or Copilot Enterprise plan. Local tools keep personal instructions in files: Copilot CLI and Copilot sessions in VS Code read `~/.copilot/copilot-instructions.md`.

**Path-specific files** start with a header. The pattern is relative to the root of the repository, and several patterns are separated by commas:

```text
---
applyTo: "src/api/**/*.ts,src/api/**/*.tsx"
excludeAgent: "code-review"
---

- Validate every request body with the schemas in src/api/schemas.
- Return errors with the ApiError class, never with a plain string.
- Add an integration test in tests/api for each new route.
```

`applyTo: "src/*.ts"` covers only the files directly in `src`; `"src/**/*.ts"` covers the subfolders as well. The optional `excludeAgent` key hides the file from code review (`"code-review"`) or from the cloud agent (`"cloud-agent"`).

**Support is not the same everywhere:**

| Surface | Repository-wide | Path-specific | `AGENTS.md` | Organization |
| --- | --- | --- | --- | --- |
| Chat on GitHub.com | Yes | No | No | Yes |
| Cloud agent and code review on GitHub.com | Yes | Yes | Yes | Yes |
| Chat in VS Code | Yes | Yes | Yes | No (see below) |
| Chat in Visual Studio | Yes | Yes | No | No (see below) |
| Copilot CLI | Yes | Yes | Yes | No |

> **Exam trap.** An owner writes organization instructions and a developer sees no effect in the IDE. GitHub's documentation says that they aren't supported in local sessions. To be sure that the rule reaches the IDE and Copilot CLI, put it in the repository.

For editors, the documentation isn't unanimous. Microsoft Learn says that Visual Studio applies organization instructions automatically, and the VS Code documentation says that some kinds of session can read them. Check the **References** of an answer to see which files were used.

> **Exam trap.** In VS Code, custom instructions guide chat and agents, **not the inline suggestions** that appear as you type.

<!-- section: instruction-conflicts | objectives: 2.5.1 -->
## Priority, review standards and good writing

When several files apply, they are **combined**: one doesn't switch off the other. A path-specific file adds to the repository-wide file. If they contradict each other, Copilot Chat on GitHub.com follows this order:

1. personal instructions;
2. repository instructions;
3. organization instructions.

> **Exam trap.** The order can surprise administrators: the organization has the **lowest** priority. Instructions are guidance for a model, not a policy. For a rule that must hold, use a linter, a required check or a ruleset. In VS Code, Visual Studio and Copilot CLI, don't count on any order: remove the contradiction.

**Review standards.** Copilot code review reads the same files. Write what the reviewers of your team look for:

```text
# Review rules

- Flag any SQL query built by string concatenation.
- Flag a public function without a unit test.
- Don't comment on formatting: the formatter runs in CI.
- Severity first: security, then data loss, then readability.
```

The files are read from the branch under review, so you can try a new rule in the pull request that introduces it. An administrator can turn the use of instructions off in the repository's code review settings.

**What works, what doesn't:**

| Write | Avoid |
| --- | --- |
| Short, independent statements | A long essay |
| The purpose, the stack with its versions, the folder structure | Facts that the code already shows |
| Exact commands: `pnpm test --filter api` | "Run the tests" |
| Rules useful for most requests | Rules for one task (use a prompt file or a skill) |
| The rule itself | "Follow the style guide in another repository": it may not be read |

Keep the files under version control and review them like code. You can ask the cloud agent to write a first version from the repository. To check that instructions are used, look for the file in the references of an answer. If the result still ignores a rule, make the rule more precise before adding others.

<!-- section: prompt-files | objectives: 2.5.3 -->
## Prompt files

A **prompt file** saves a request that you run often, such as "create a form component" or "check this endpoint for security problems". It is a Markdown file that ends with `.prompt.md`, stored in `.github/prompts` to share it with the team, or in your user profile to keep it for yourself.

```text
---
name: review-endpoint
description: Check an endpoint for common security risks
agent: agent
argument-hint: [file or folder]
---

Review the endpoint given by the user. Ask for the path if it is missing.
Follow the rules in [API rules](../instructions/api.instructions.md).
Check authentication, authorization, input validation and logging.
Return a table: risk, file and line, severity, proposed fix.
Don't change any file.
```

You run it from the chat with `/` and its name, followed by any extra detail:

```text
/review-endpoint src/api/refunds.ts
```

In VS Code, all the header fields are optional. Without `name`, the file name becomes the command. `agent` chooses the mode, `model` the model, and `tools` limits the tools available. The body can link to other files, so you don't copy the same rules twice.

Prompt files work in VS Code, Visual Studio, JetBrains IDEs and Xcode (the last two in preview). They don't work on GitHub.com, in Copilot CLI or in Eclipse.

> **Exam tip.** The exam outline names prompt files, so know them. In VS Code, they only run with the *Local* agent harness, which is deprecated and due for removal by February 2027. For new reusable workflows, the VS Code documentation recommends **agent skills**.

<!-- section: choose-customization | objectives: 2.5.1, 2.5.3 -->
## Choosing the right customization

| | Custom instructions | Prompt file | Agent skill | Custom agent |
| --- | --- | --- | --- | --- |
| Started by | Automatic, by scope | You, with `/` | Copilot when relevant, or you | You, or the main agent |
| Contains | Lasting rules | One task, with inputs | A procedure with scripts and templates | A role, with its tools |
| File | `copilot-instructions.md`, `*.instructions.md` | `*.prompt.md` | `SKILL.md` in its own folder | Profile in `.github/agents` |

| Requirement | Answer |
| --- | --- |
| Every answer must use the company's logging library in this repository | Repository-wide instructions |
| Test files follow different conventions from the rest of the code | Path-specific instructions |
| Developers generate the same type of migration script each week, with another table name | Prompt file |
| I want short answers in Dutch on GitHub.com, without changing anything for my colleagues | Personal instructions |
| Same security advice for all repositories, in chat on GitHub.com and in reviews | Organization instructions |

> **Exam trap.** The deciding word is often *automatically* or *on demand*. A rule that must be present in every request is an instruction. A task that someone starts is a prompt file.

<!-- section: key-points -->
## Key points

- `@` chooses who answers, `#` adds context, `/` runs a command; type the character to see the list.
- The chat model depends on plan, client and policy, and doesn't change the model of inline suggestions.
- A rate limit passes with time; used-up credits need more usage or another plan.
- Repository-wide: `.github/copilot-instructions.md`. Path-specific: `.github/instructions/*.instructions.md` with `applyTo`.
- Instructions are combined. On GitHub.com: personal, then repository, then organization.
- Don't count on organization instructions in local sessions: put the rule in the repository; instructions don't affect inline suggestions in VS Code.
- Instructions apply automatically, prompt files run on request.
