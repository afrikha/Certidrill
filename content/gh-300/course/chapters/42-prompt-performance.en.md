A good prompt gives a relevant answer in few attempts, without filling the conversation with noise. This chapter covers the principles that get you there, the path of a prompt as a diagnostic tool, and the management of chat history. Exam questions describe a session that goes wrong and ask for the next action.

<!-- section: prompt-principles | objectives: 4.2.1 -->
## The principles of prompt engineering

Microsoft Learn sums up the basics in four words that start with S:

| Principle | Meaning | In practice |
| --- | --- | --- |
| **Single** | One task or question for each prompt | Ask for the function, then for its tests |
| **Specific** | Explicit, detailed instructions | Name inputs, outputs, limits and errors |
| **Short** | Concise: every sentence is useful | Requirements as a list, no story |
| **Surround** | Rich context around the request | Clear file names, related files open |

*Specific* and *Short* pull in opposite directions. The balance: keep every detail that changes the result, and delete the rest. A short prompt that leaves the date format open will cost a second attempt; a page that repeats the coding standards should move into custom instructions.

Other techniques build on these principles:

| Technique | What it is | When it saves attempts |
| --- | --- | --- |
| **Examples** | Show inputs and outputs, or a similar implementation | Particular format or edge cases |
| **Chaining** | A sequence of prompts, each using the previous result | A feature in several steps: code, errors, tests, documentation |
| **Role** | Ask Copilot to answer as a given expert | To direct attention to security, performance or tests |
| **Plan first** | Ask for a plan and approve it before any code | A change that affects several files |
| **Success criterion** | Give the test or the result that proves completion | Agents, which can check their own work |

A chain, for a rate limiter:

```text
1. Write a token bucket rate limiter in Go. 10 requests per second.
2. Return a typed error when the bucket is empty.
3. Write table-driven tests: 10th request allowed, 11th refused,
   allowed again after refill.
4. Document the exported functions.
```

Each step can be checked before the next one, and an error is corrected where it appears. The same request in one prompt would give a large answer in which an early mistake affects everything that follows.

A role directs the answer; it grants nothing. "Act as a security expert and review this function" makes the answer insist on input validation, but adds neither knowledge nor a guarantee. The code still needs a scan and a review.

> **Exam trap.** The principle is a *single* task per prompt, not a single *sentence*. A prompt with six requirements for one function respects it; a one-line prompt that asks for "a login page, an API and deployment scripts" doesn't.

What "performance" covers here is the efficiency of the exchange: relevant answers, few attempts, little useless context. Since each prompt in a conversation is processed with its history, long threads also consume more tokens, hence more AI credits. A concise prompt with the right files is better on both counts.

| Goal | Lever |
| --- | --- |
| Fewer attempts | State the constraints and the criterion from the start |
| Fewer tokens for each request | Short history, only relevant files, less verbose tool output |
| Repeated instructions | Custom instructions (always applied) or a prompt file (on demand) |
| Better answer to a difficult question | A model suited to reasoning; a faster one for simple questions |

<!-- section: prompt-process-flow | objectives: 4.2.2 -->
## Following a prompt to find the step to correct

The path of a prompt is described in the chapter on data: you ask, Copilot gathers context, the request is filtered, the model generates, the answer is filtered, formatted and displayed, you react. Here it serves as a checklist. Locate the step that failed, then correct *that* step.

| Step | Typical symptom | Correction |
| --- | --- | --- |
| **Request** | The answer deals with another problem, or chooses for you | Reword: goal, constraints, format |
| **Context** | Invented names, ignored types or conventions | Attach or open the right files; check the references of the answer |
| **History** | Return of an idea you abandoned; mix of two tasks | Remove these turns or start a new conversation |
| **Input filter** | Refusal to answer | Remove the content concerned; stay on the subject of code |
| **Generation** | Old API, function that doesn't exist, different answer each time | Supply the current documentation or an example; try another model; verify |
| **Output filter** | No suggestion, or a suggestion that stops short | Consider the public code setting; ask for a version adapted to your code |
| **Reaction** | You accept, then discover the error | Read, run the tests, give precise feedback |

Three cases:

1. *Copilot Chat writes a repository class with a data access library that the project doesn't use.* The request was clear; the **context** was missing. Attach an existing class and name the library.
2. *A developer asks to convert a report to CSV and receives a correct function that prints a table.* The **request** didn't state the output. Add the format and an example line.
3. *After an hour spent on authentication, Copilot answers a question about CSS by mentioning tokens.* The **history** is the cause. A new conversation solves it; a longer prompt doesn't.

> **Exam tip.** Before you choose an answer, ask: "Did Copilot lack information, or did it have too much?" Lack: add context or constraints. Too much: reduce the history or the files.

The flow is a loop. Your next message starts from the first step, this time with the previous answer in the history. Precise feedback is therefore a prompt like any other: "The 11th request isn't refused; the counter is reset at each call" helps, "it doesn't work" doesn't.

Not every failure comes from the prompt. If *no* request works, look at the sign-in, the seat, the policy or the network; if a single file gets no suggestion, look at content exclusion or at the language setting. Rewriting the prompt would change nothing.

<!-- section: chat-history | objectives: 4.2.3 -->
## Managing chat history

A conversation has a memory only because its history is sent again with each request. It fills the **context window** together with system instructions, tool definitions, files that were read and command output. The size of the window depends on the model. When it is almost full, older content has to be condensed.

| Situation | Best action |
| --- | --- |
| You refine code that Copilot has just written, or you follow the same bug | **Continue** the conversation |
| You start an unrelated task | **Start a new** conversation |
| One exchange went in the wrong direction | **Remove** the turn or go back to the point before it |
| A long session on the *same* task approaches the limit | **Compact**: replace the history with a summary |
| You want to try another approach without losing the current one | **Fork** the conversation, where available |
| A secondary investigation would produce a lot of output | Give it to a **subagent**, which has its own context |
| Details have been lost after several compactions | Start a new conversation with a short written summary |

**Compaction** asks the model for a structured summary (goals, work done, key technical details, important files, next steps), then replaces the history with it. The original instructions of the user and the current state of the plan are kept. What is lost: exact wording, complete command output, small decisions made early on. It can't be undone.

- In GitHub Copilot CLI, it starts by itself at about 80 % of the window, or on request with `/compact`. You can say what to keep.
- `/context` shows how the window is used, category by category.
- In VS Code, a control in the chat input shows the use of the window, and `/compact` is available as well.
- The Xcode extension doesn't offer compaction.

```text
/context
/compact keep the public API contract and the test commands
```

> **Exam trap.** Compaction keeps a *summary*; a new conversation keeps *nothing*. Same task, too much history: compact. Different task: new conversation. Compacting before an unrelated task drags along a summary you don't need.

The names of commands differ between surfaces:

| Surface | New conversation | Go back |
| --- | --- | --- |
| Copilot CLI | `/clear` or `/new` | `/undo` or `/rewind`: the conversation alone, or the conversation and the files. The part removed is lost for good; `/fork` first keeps a copy. For a quick side question, `/btw` answers without adding to the history |
| VS Code | **New Chat** or `/clear` | **Restore Checkpoint** on an earlier request |
| Copilot Chat on GitHub | `/new` | `/clear` empties the conversation |

In VS Code, `/new` has another meaning in the documentation: it creates a new *project*.

Going back has limits. In VS Code, restoring a checkpoint restores the affected files **and** removes the later turns, but doesn't cancel a command that was run, a deployment or a change in an external service. Conversely, compacting or opening a new conversation never cancels file changes: use source control.

Some habits that keep the history useful:

- One conversation for each task, with a clear title.
- Before leaving a long conversation, ask for a summary of the decisions, check it, and paste it at the start of the next one.
- Move lasting rules into custom instructions: they survive a new conversation, unlike what you said at the beginning of the old one.
- Refer to earlier work ("the validator from your last answer") rather than pasting it again.
- For very long output, ask for the failing lines only.

> **Exam trap.** A new conversation doesn't erase custom instructions. If Copilot keeps applying a rule after `/clear`, the rule comes from an instructions file, not from the history.

<!-- section: key-points -->
## Key points

- Single, Specific, Short, Surround: one task, precise, concise, with context around it.
- Chain prompts for a feature, plan first for a change over several files, and give a criterion that proves success.
- Diagnose by step: request, context, history, filters, generation, reaction. Correct the step that failed.
- Continue for the same task, start again for another, remove bad turns, compact a long session on one subject.
- Compaction summarizes and can't be reversed; neither it nor a new conversation cancels file changes.
- Lasting rules go into instructions, not into the first message.
