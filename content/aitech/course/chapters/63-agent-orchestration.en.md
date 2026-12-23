Orchestration is the coordination of several agents, tools and people around one result: who does what, in which order, with which information, and who checks. It lets a system handle work that one agent does badly. It also adds messages, delay and new failures. This chapter follows a company that wants to automate the evaluation of new suppliers. The design of each agent is in chapter 62; the format of the data that passes from one to the other is in chapter 66.

<!-- section: one-or-several | objectives: 6.2.3 -->
## One agent or several?

Before a contract is signed, the company checks a supplier's finances, its legal documents and its data security. Then a buyer reads a summary. A single agent can do all of it. Is it enough?

| Sign in the case | What it suggests |
| --- | --- |
| Parts of the work are independent of each other | Several agents can work at the same time |
| The parts need different knowledge, tools or access rights | Specialized agents, each with its own rights |
| The context of one agent is full of details from three subjects | Separate contexts, with a short result from each |
| A check must be independent from the work | A second agent, or better a rule or a person |
| Each step needs all the details of the previous one | Keep one agent: each transfer loses information |
| One agent already meets the targets for quality and delay | Keep one agent |
| Steps are fixed and need no decision | A workflow, without agents (chapter 53) |

Research supports this caution. In a large comparison of designs, several agents did much better than one on a task that divides well, and much worse on a planning task where each step depends on the one before. Agents aren't a team that improves with each new member: the shape of the task decides.

> **Exam trap.** "Add more agents" is not a general cure for poor results. If the trace shows a vague goal or a bad tool, several agents repeat the fault several times.

<!-- section: patterns | objectives: 6.2.3 -->
## The main patterns

| Pattern | How it works | Suits | Weak point |
| --- | --- | --- | --- |
| Fixed order | The result of one agent goes to the next | Each step needs the previous result | An early error passes through the whole line |
| Parallel | Several agents work at the same time, then the results are combined | Independent parts, short delay | The combination must handle gaps and contradictions |
| Manager and workers | One agent divides the work, assigns it, checks and combines | A list of tasks that changes with each case | The manager is a single point of failure and an extra cost |
| Routing | A first agent recognizes the kind of request and passes it to one specialist | Requests of clearly different kinds | A wrong direction gives a wrong specialist |
| Peers | Agents exchange as equals, without a manager | Reviewing or discussing from several points of view | Nobody ends the discussion, the path is hard to follow |

Cisco describes two of them: a manager agent that supervises workers, and several agents that collaborate as equals. Real systems mix patterns. The supplier evaluation uses three parallel checks under one manager.

**Reading the case.** "The legal check needs the company number found by the first agent" excludes parallel work for these two. "The number and the type of checks depend on the country" points to a manager that decides. "Each request concerns either invoices or deliveries" points to routing.

<!-- section: parallel-calculation | objectives: 6.2.3 -->
## What parallel work changes

Suppose these average durations:

```text
finance check    4 s
legal check      6 s
security check   5 s
summary          3 s   (needs the three results)
```

One after the other: 4 + 6 + 5 + 3 = **18 seconds**. With the three checks in parallel, the slowest one sets the delay: 6 + 3 = **9 seconds**.

The delay is halved, not the cost. The same four pieces of work still run, so the tokens for them are the same. In practice the total often rises, because each agent receives its own instructions and the manager adds its calls.

Two consequences. To gain more time, act on the slowest branch: speeding up the finance check changes nothing here. And the summary can't start in parallel, because it needs the three results.

> **Exam trap.** Parallel work reduces the waiting time, not the number of calls. If the case asks for a lower cost, look at the number of agents, the size of the context or the choice of a smaller model.

<!-- section: orchestrator-role | objectives: 6.2.3 -->
## What the orchestrator does

The **orchestrator** is the part that conducts the work. It can be a manager agent, ordinary software with fixed rules, or a mix of both. Its tasks:

1. **Divide** the goal into tasks without overlap or gap.
2. **Assign** each one to an agent that has the right tools and rights.
3. **Give the needed context**, no more.
4. **Follow** the progress: done, waiting, failed.
5. **Check** each result before using it.
6. **Combine** the results, and show the contradictions instead of hiding them.
7. **Decide the end**: finished, stopped by a limit, or passed to a person.

A task given to a worker must be complete, because the worker doesn't see the whole conversation:

```text
TASK      legal-03
GOAL      Check that the insurance certificate is valid on 2027-01-15
INPUT     document "certificate.pdf", supplier number 5521
RETURN    status (valid / not valid / not found), end date, page
LIMITS    read only; 6 steps; if the document is missing, return "not found"
```

"Look at the legal part" would give three different results on three days. Note the answer "not found": without it, a worker that finds nothing may invent something.

When the order never changes, software conducts better than a model: same path each time, no extra call, easy to test. Leave to a model only the decisions that need judgment.

<!-- section: shared-state | objectives: 6.2.3 -->
## Passing work and sharing information

The transfer from one agent to another is where information gets lost. Good practice:

- **A defined message** rather than free text: status, result, source, open points. The next step can check that nothing is missing.
- **The evidence with the result**: "valid until 2027-06-30, certificate page 2", not "the certificate is fine".
- **What is uncertain**, stated as such. A doubt that disappears in a summary becomes a fact for the next agent.
- **One reference for the state.** The agents read and write the progress in one shared place, instead of each having its own version.
- **One owner for each piece of data.** If two agents change the same record, one can erase the other's work. Let one agent write, or make the system refuse a change based on an old version.

Sending the full history to every agent looks safe. It costs more, and buries the useful fact. It also shows confidential data to agents that don't need it. Cisco notes that a manager can delegate work without giving the workers access to sensitive data. In our case, the security agent doesn't need the prices of the contract.

<!-- section: error-propagation | objectives: 6.2.3 -->
## Errors that travel

In a chain of agents, each one tends to treat the message it receives as true. OWASP gives this example: an agent reports that a customer's identity is verified although it is not; the payment agent trusts it and releases the money.

Here is the trace of a supplier evaluation:

```text
finance   -> "revenue 2.4 M EUR"      source: supplier's brochure, 2022
manager   -> "finances: confirmed"
summary   -> "Finances confirmed. No open point."
buyer     -> signs
```

No agent invented the figure, but the word "confirmed" appeared on the way, while the source was an old brochure. The fault isn't in the summary, where it becomes visible. It is in the passage from "revenue found in a brochure" to "confirmed".

Protections, from the most to the least independent of the models:

| Protection | Example |
| --- | --- |
| Check in the source system | The payment service itself checks the identity status |
| Rule in the software | No "confirmed" without a document less than 12 months old |
| Review by a person | The buyer opens the source before signing |
| Review by another agent | It receives the result **and** the evidence, with precise criteria |

A reviewing agent is useful, with a limit: if it uses the same model and the same false document, it can repeat the same error. Three agents that agree aren't three proofs when they all read the same page.

> **Exam trap.** Agreement between agents isn't verification. Look for the option that compares the result with an independent source.

<!-- section: rights-and-trust | objectives: 6.2.3 -->
## Rights and trust between agents

Several agents mean several doors. Three rules:

- **The user's rights follow the request.** If an employee can't see salaries, the manager agent must not obtain them through a worker with wider rights. OWASP recommends keeping the original user's context and authorization across the chained calls.
- **Each agent keeps its own small set of rights.** The agent that reads documents from outside has no payment tool. A hidden instruction in a document then reaches an agent that can do little.
- **A message from another agent is checked like any input.** The receiver verifies who sends it and whether this sender may request the action. A valid signature proves the sender, not the right to the action. "The manager asked me" isn't an authorization.

This separation is one of the good reasons to use several agents. It fails if all of them share one administrator account.

<!-- section: failures-and-limits | objectives: 6.2.3 -->
## When an agent fails

One worker doesn't answer. What happens to the evaluation? Decide it in advance:

| Situation | Decision to prepare |
| --- | --- |
| A worker is slow or silent | A time limit, a small number of new attempts, then the status "missing" |
| An optional part is missing | Continue, and state the gap in the result |
| A required part is missing | Stop and pass the case to a person |
| Two results contradict each other | Apply a priority rule fixed in advance, or ask a person |
| Two agents send the work back to each other | A maximum number of transfers |
| A worker fails for each case | Stop calling it for a while, so that the fault doesn't spread |
| Some actions are done, the next one fails | Undo or complete them, following a planned procedure |

The limits must apply to the **whole** task as well as to each agent. Five agents limited to 10 steps can use 50 steps in total, and more if the manager starts them again.

To understand a failure, give each case one identifier that all the agents write in their traces. You can then follow the case from the first message to the result, and find the agent where the error **started**, not only the one that displayed it.

After a change to one agent, test the whole chain again: its result can be right alone and unusable for the next agent.

Judge the system on the whole: the share of cases completed correctly, delay and cost for each completed case. Compare these figures with those of a single agent. If the difference is small, choose the simpler design.

<!-- section: key-points -->
## Key points

- Use several agents when the work divides well or needs separate knowledge or rights. Otherwise one agent, or a fixed workflow, is simpler.
- Fixed order for dependent steps, parallel for independent ones, a manager when the tasks vary, routing for distinct kinds of requests, peers for discussion.
- Parallel work shortens the delay to the slowest branch. It doesn't reduce the number of calls.
- A worker needs a complete task: goal, input, expected return, limits, and an answer for "not found".
- Pass the evidence and the doubts with the result. Send only the context that is needed.
- Errors travel: check against an independent source. Agreement between agents isn't proof.
- The user's rights follow the request through all the agents.
- Plan for missing, late and contradictory results, limit the whole task, and use one identifier in all the traces.
