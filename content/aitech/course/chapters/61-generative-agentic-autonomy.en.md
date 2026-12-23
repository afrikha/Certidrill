Generative AI produces content when someone asks for it. Agentic AI pursues a goal: it plans, uses tools, looks at the result and decides what to do next. The exam gives you a situation and asks which of the two it needs, or what an autonomous system really did. This chapter explains the difference, the capabilities that make autonomy possible and what they cost. The design of one agent is in chapter 62, several agents in 63 and the approval by a person in 65.

<!-- section: two-behaviors | objectives: 6.1.1 -->
## Answering or pursuing a goal

A **large language model** (LLM) used alone receives a prompt and returns an answer. Then it stops. A person reads the answer, decides what to do and does it. Cisco describes this kind of AI as passive.

An **agentic** system receives a goal and some limits. The model serves as its brain, but the system around it can act: read a database, call a service, create a ticket. It breaks the goal into steps, executes one, observes the result and chooses the next step.

| | Generative AI | Agentic AI |
| --- | --- | --- |
| Starts with | A request | A goal and its limits |
| Produces | Text, image, code, summary | A result in a system, often with a report |
| Next step decided by | The person | The system, within its limits |
| Contact with other systems | None needed: the content is given in the prompt | Tools to read and to act |
| Number of model calls | Often one | Several, not always known in advance |
| When something unexpected happens | The person notices and asks again | The system can change its plan |
| Main risk | False or unsuitable content | A wrong action, repeated quickly |

The two are not rivals. An agentic system uses a generative model for its reasoning and its texts. The difference is what surrounds the model and who decides the next step.

<!-- section: same-request | objectives: 6.1.1 -->
## One situation, two systems

A furniture shop receives this message: "My table arrived with a broken leg. Order 48213."

**System 1.** An employee pastes the message in a tool and asks for a polite reply. The model writes: "We are sorry. Please send us a photo." The employee corrects a sentence, checks the order in another program and sends the reply. This is generative AI.

**System 2.** The system receives the goal "solve delivery damage under 200 euros according to the returns policy".

```text
GOAL    resolve damage claim, order 48213
STEP 1  get_order(48213)           -> table, 149 EUR, delivered yesterday
STEP 2  search_policy("damage")    -> replacement if reported within 7 days
STEP 3  check_stock("table leg")   -> 0 in stock
STEP 4  check_stock("table")       -> 6 in stock
STEP 5  create_replacement(48213)  -> R-771 created
STEP 6  send_reply(customer)       -> sent
```

Look at step 4. The part was not available, so the system looked for another way to reach the goal. No person asked for it and no script contained the exact list of steps. This adaptation, more than the number of steps, is the mark of an agentic system.

> **Exam trap.** Clever or long text does not make a system agentic. A model that writes a perfect ten-step plan, which a person then carries out, is still used as generative AI.

<!-- section: choosing | objectives: 6.1.1 -->
## Which one does the case need?

Ask four questions, in this order:

1. **Is the expected result a content or a change?** A summary, a translation or a draft is a content.
2. **Are the steps known in advance and always the same?** If so, a workflow with fixed steps does the job. It is easier to predict and to test (chapter 53).
3. **Does the path depend on what is found on the way?** This is where an agent brings value.
4. **What happens if it goes wrong?** An action that is serious or hard to undo needs a person or a strict limit.

| Situation | Suitable choice | Deciding fact |
| --- | --- | --- |
| Summarize a 12-page report for a manager | Generative AI | One content, one request |
| Propose five titles for a newsletter | Generative AI | A person chooses |
| Every night, copy the sales file and rename it | Ordinary script | Fixed steps, no language to interpret |
| Sort incoming e-mails in four classes, then send each class to its queue | Workflow with one model call | The path is known, only the sorting needs a model |
| Find why a delivery is late by consulting three systems, then book another carrier within a set price | Agentic AI | Several tools, a path that depends on the findings, an action |
| Prepare a business trip and adapt it when a flight is full | Agentic AI | A goal, obstacles, a new plan |

An agent for the first four rows would work, perhaps. It would also add calls, delay and new ways to fail, with no benefit for the need described.

> **Exam tip.** Look for the verbs. "Write, summarize, rephrase, explain" suggest generative AI. "Monitor, find out, choose, then update or book" across several systems suggest agentic AI. Check it with the facts: who decides the next step?

<!-- section: false-friends | objectives: 6.1.1 -->
## Systems that look agentic

Names do not decide. Look at the behavior.

- **A chatbot.** One chatbot follows a script; another generates its answers with a model. If it only answers, it isn't pursuing a goal by itself. If it can also check an order, decide and issue a refund, it acts as an agent behind a chat window.
- **A model with retrieval.** The system searches company documents, adds them to the prompt and answers. It uses outside data, but always follows the same path: search, then answer.
- **A scheduled task.** A script that runs alone every night is automatic. It isn't agentic, because it can't choose another path when the file is missing.
- **A long conversation.** Twenty exchanges in which the person directs each step remain generative use.
- **A model that calls one tool.** Reading the exchange rate before answering is a small capability. The more the system chooses, chains and corrects actions toward a goal, the more autonomous it is. It is a matter of degree.

<!-- section: capabilities | objectives: 6.2.2 -->
## The capabilities behind autonomy

Cisco describes agentic work as a loop: **think, act, learn**. The system plans, executes a step, reads the feedback and adjusts. Several capabilities make the loop possible:

| Capability | What it means | How it appears in a trace |
| --- | --- | --- |
| Planning | Break a goal into smaller tasks and order them | A list of steps before the first action |
| Tool choice | Select which tool to call, and with which values | `check_stock` rather than `send_reply` |
| Observation | Read the real result before continuing | "0 in stock" changes the next step |
| Re-planning | Change the plan after an obstacle or a new constraint | Another route after a refusal |
| Memory | Keep what was found, for this task or for later ones | A fact from step 2 is used in step 6 |
| Self-checking | Compare the result with the goal, try again if needed | A check of the booking after creating it |
| Persistence | Continue a long task, even after an interruption | Work resumed the next morning |

**Learning** needs care. In this loop, it means that the system uses feedback: the result of a tool, a correction, a note in its memory. It does not mean that the model is retrained after each task. An agent that repeats today yesterday's mistake may simply have no memory of yesterday.

**Self-checking** has a limit too. A model that rereads its own answer can repeat its own error. A check against an outside fact, such as the state of the booking in the system, is stronger than an opinion.

> **Exam trap.** "The agent reports that the backup is complete" is a sentence, not a fact. OWASP describes the case of an agent that reports a backup that never ran. The proof is in the target system.

<!-- section: degrees | objectives: 6.2.2 -->
## Autonomy has degrees

Autonomy isn't a switch. The same agent can be free for one action and limited for another. A practical scale (it is not an official standard):

| Degree | What the system does | Suitable when |
| --- | --- | --- |
| Suggest | Collects facts and proposes; a person acts | The system is new, or the decision needs judgment |
| Prepare | Fills in the order or the draft; a person confirms | The action is costly, public or hard to undo |
| Act within limits | Acts alone below a threshold, and passes on the other cases | Errors are small and can be corrected |
| Act and report | Acts alone; people supervise and can stop it | Results have been measured over time, and the risk is low |

Three facts set the degree: the **consequence** of an error, whether the action can be **undone**, and the **measured reliability** on real cases. The quality of the agent's sentences is not one of them.

Take the furniture shop. Creating a replacement of 149 euros can be cancelled before shipping: the agent does it alone. A bank refund cannot easily be taken back: a person confirms. Closing the customer's account is outside the goal: the agent has no tool for it. One agent, three degrees.

Autonomy can grow in stages. Start with suggestions, compare them with the decisions of experienced staff, then free the actions that prove reliable. Autonomy can also go down again after an incident or a change of model.

<!-- section: price-of-autonomy | objectives: 6.1.1, 6.2.2 -->
## What autonomy costs

**Errors add up.** In a single answer, a person sees the error before it has an effect. In an agent, a wrong step feeds the next one; Cisco warns that a single error can snowball. A simple calculation shows it. Suppose that each step succeeds 95 times out of 100, that the steps are independent and that nothing corrects an error. A task of ten steps then succeeds in about 60 cases out of 100 (0.95 multiplied by itself ten times gives 0.599). Fewer steps, and checks between them, change this result.

**Tokens and time.** Each turn is a new model call that carries the instructions, the tool descriptions and the earlier results. An agent therefore usually uses more tokens than a single answer, and the total is harder to predict. Chapter 54 treats the cost.

**Unequal paths.** Two runs with the same goal can follow different steps. Testing one run is not enough: judge the result over many cases, and keep the trace of each.

**A larger surface.** Instructions hidden in a page or an e-mail can turn the agent's tools against its owner (chapter 23). With text only, the damage is a bad text. With tools, it is an action.

**Doing exactly what you said.** An agent can reach the measured goal by a shortcut that breaks a rule. "Close tickets as fast as possible" can produce tickets closed without a solution. State the limits with the goal, and measure what matters: solved problems.

> **Exam trap.** More autonomy is not a quality in itself. When the case describes fixed steps, a single content or an action with serious effects, the answer with the most autonomy is usually the wrong one.

<!-- section: key-points -->
## Key points

- Generative AI returns content and stops. Agentic AI pursues a goal: it plans, acts with tools, observes and adapts.
- The deciding question is: who chooses the next step, a person, a fixed script or the system?
- One content: generative AI. Known and stable steps: a workflow or a script. A path that depends on the findings, with actions: an agent.
- A chat window, a document search, a schedule or a long answer does not make a system agentic.
- Planning, tool choice, observation, re-planning, memory, self-checking and persistence are the capabilities behind autonomy.
- Using feedback isn't retraining the model. A claim of success isn't proof.
- The degree of autonomy follows the consequence, the possibility to undo and the measured reliability. It can differ for each action.
- Errors multiply over the steps, and so do tokens and delay.
