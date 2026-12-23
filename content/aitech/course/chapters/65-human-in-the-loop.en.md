An agent that acts can be wrong at the speed of a machine. Human-in-the-loop (HITL) means that a person takes part in the decisions of the system, at points chosen in advance. The hard part isn't adding a person: it is choosing where. Approval nowhere is dangerous, and approval everywhere wears people out until they click without reading. This chapter shows how to place the person, what to show them, what to do when they don't answer, and how to recognize a control that exists only on paper.

<!-- section: in-or-on-the-loop | objectives: 6.4.1 -->
## Taking part, or supervising

Cisco separates two models of oversight. The names are close, so read what the person **does**.

| Model | What the person does | What the agent does without them | Fits |
| --- | --- | --- | --- |
| Human in the loop | Takes part in the decision: approves, corrects or refuses before the action | Nothing on the points under approval: it waits | Few actions, serious or irreversible effects |
| Human on the loop | Watches at a higher level and steps in when needed, for example for an audit | Acts, within its limits | Many actions, reversible or low effects, good monitoring |

A third possibility, no person at all, suits only tasks whose errors are harmless and easy to detect.

The two models live together in one system. A network agent may restart a monitoring probe alone under supervision, and wait for approval before it changes the routing of a site.

Supervision works only if the person can really step in. A dashboard that shows an action after its effect has become final is a report, not a control. The EU AI Act expresses the same idea for high-risk systems: the people in charge of oversight must be able to understand the system's limits, to disregard or reverse its output, and to stop it safely.

> **Exam trap.** "A manager receives a weekly summary of the payments made by the agent" is not human-in-the-loop. Nobody takes part in the decision, and the money has already left.

<!-- section: where-to-place | objectives: 6.4.1 -->
## Which actions need a person

Sort the actions, not the agents. Four questions decide:

1. **Can it be undone?** A draft can be deleted. A message sent to 5,000 customers can't be taken back.
2. **How serious is an error?** Think of money, safety, rights of a person, or a service stopped.
3. **Does it leave the organization?** An external message, a payment or a publication is visible to others.
4. **Does it use special rights?** Creating an administrator account isn't the same as reading a list.

| Action of the agent | Suitable control |
| --- | --- |
| Read an article of the internal knowledge base | None, a log is enough |
| Write a draft reply that a clerk will send | Review by the clerk: sending is the approval |
| Give a small store credit, which can be cancelled | Automatic under a limit, then checks on a sample |
| Pay money to an outside account | Approval before each payment |
| Delete customer records | Approval before the action |
| Refuse a loan or a job application | A person decides, with the file at hand |

OWASP recommends the same gradation: low-consequence or easily reversible actions can be approved automatically, and high-consequence or irreversible ones go to a person.

One combination calls for particular care: an agent that reads content from outside, has access to sensitive data, **and** can act or send something out. An injected instruction could use the three together. Such an agent needs approval for each action that acts or sends, or the loss of one of the three abilities.

> **Exam tip.** In a list of options, look for the irreversible action. It is usually where the approval belongs, even if another step looks more complex or more technical.

<!-- section: five-patterns | objectives: 6.4.1 -->
## Five ways to involve a person

| Pattern | When the person acts | Example |
| --- | --- | --- |
| Plan review | Before the start | The agent lists the 12 switches it will update; the engineer removes two |
| Approval gate | Before a precise action | The agent pauses before it applies the change |
| Clarification | When information is missing or contradictory | "Two customers have this name. Which one?" |
| Escalation | When a rule says the case is beyond the agent | Threat of legal action, amount above the limit, third failed attempt |
| Review afterwards | After the action, on all cases or a sample | 5 % of the automatic replies are reread each week |

Choose from the constraint in the case. If an error can't be repaired, a review afterwards comes too late, and the gate is needed. If the effects are small and there are thousands of cases a day, a gate on each blocks the service, and a sample is better. If the agent has to guess who the customer is, a clarification is cheaper than an approval of a wrong guess.

An escalation must transmit the file: what the customer asked, what the agent tried, and why it stopped. Otherwise the person starts again from zero.

Escalation rules should rest on facts that can be measured: an amount, a type of request, a missing document, a number of failures, a failed check. "Escalate when the model says it isn't sure" is weak on its own, because a model can state a false answer with confidence (chapter 25).

<!-- section: approval-fatigue | objectives: 6.4.1 -->
## Approval fatigue, with figures

Asking for approval at every step looks careful. In practice, OWASP warns of **approval fatigue**: at volume, the judgment of the reviewers declines. The twentieth identical window gets a click, not a reading.

An online shop's agent handles 400 refund requests a day. A serious check takes 1.5 minutes.

```text
Type of refund                         Requests/day   Can be undone?
Store credit, up to 50 euros                    320   yes
Bank transfer, any amount                        80   no

Option A: approve every request        400 x 1.5 min = 600 min (10 h)
Option B: approve bank transfers only   80 x 1.5 min = 120 min (2 h)
          + check 5 % of store credits  16 x 1.5 min =  24 min
          Total of option B                          = 144 min (2 h 24)
```

The shop has one employee for this work, three hours a day. Option A needs ten hours: the employee would have to approve without reading, and the bank transfers would get no more attention than the store credits. Option B fits in the three hours and puts the attention on what can't be undone.

Ways to reduce the number of approvals without losing control:

- raise no window for reading or for actions that can be cancelled;
- approve a plan once instead of each small step, as long as the agent stays inside the plan;
- group similar low-risk requests, with the exceptions shown apart;
- take the dangerous tool away if the task doesn't need it (chapter 62). An action that isn't possible needs no approval.

> **Exam trap.** "Add a confirmation at every step" is a tempting answer to an incident. If the case mentions volume, hurried reviewers, or approvals given in two seconds, the right correction is fewer and better-placed approvals.

<!-- section: useful-approval | objectives: 6.4.1 -->
## What makes an approval real

Compare two requests sent to the same engineer.

```text
Request 1
  The agent wants to continue. Approve?   [Yes] [No]

Request 2
  Action:    delete 214 user accounts, directory "Contractors"
  Reason:    no sign-in for 180 days (rule HR-7)
  Exact list: attached (214 names), 3 accounts marked "on long leave"
  Undo:      not possible after 30 days
  [Approve] [Edit the list] [Refuse]
```

Only the second allows a decision. A useful approval has these parts:

- **The exact action**, with its real values, not a summary written by the model. A summary can be wrong, or influenced by an injected text.
- **The evidence**: the rule applied, the source, the doubtful cases.
- **The consequence**: what changes, for whom, and whether it can be undone.
- **More than yes or no**: the person can correct or refuse, and the agent takes the answer into account.
- **The right person**: someone with the knowledge, the time and the authority to say no. A trainee who can't refuse is no control.

Beware of **automation bias**, the tendency to rely too much on the output of a system. A reviewer who sees "Recommended: approve" first tends to follow. For serious decisions, show the facts before the recommendation, and look at the figures: 100 % of approvals in two seconds each means that nobody is reading.

The person who approves is accountable for the decision, and the organization remains accountable for the system (chapter 31). A log should keep who approved what, when, and what was displayed.

<!-- section: enforce-and-default | objectives: 6.4.1 -->
## Enforcing the pause, and what happens without an answer

Where the rule is written matters as much as the rule. A sentence in the system prompt, "always ask before you pay", is a request to the model. The model can miss it, and an injection can push it aside. The pause must be in the code around the model: the payment tool itself refuses to run without a recorded approval. This approval is valid only for the exact action or plan that was shown, once, and for a limited time. The same goes for the limits: the 50 euros are checked by the program, not by the model.

Three cases to plan from the start:

| Situation | Safe behavior | Dangerous behavior |
| --- | --- | --- |
| Nobody answers | The action stays pending, a deputy is alerted, then the request expires | Silence counts as a yes |
| The person refuses | The agent stops or proposes something else, and the refusal is recorded | The agent rephrases the same request until someone accepts |
| The situation changed since the approval | The new values need a new approval | The old approval covers any later action |

Waiting has a price. If an outage costs more every minute, the plan may allow the agent to do one reversible action alone, such as isolating a workstation, and to wait for the rest.

People's corrections are also a source of improvement. If reviewers change the category of 30 % of the tickets, the instructions, the data or the model need work (chapter 53). When the records show that a type of action is almost never corrected, and its errors are harmless, the team can move it from approval to supervision. Autonomy grows by type of action, on evidence, and it can be taken back.

<!-- section: key-points -->
## Key points

- In the loop: the person takes part before the action. On the loop: the person supervises and can step in. Look at what the person does and when.
- Place approval on irreversible, serious, external or privileged actions. Let reversible, low-risk ones run, with a log and a sample check.
- Five patterns: plan review, approval gate, clarification, escalation, review afterwards. A review afterwards can't protect against an irreversible error.
- Approval at every step creates fatigue. Fewer, better-placed approvals protect more.
- Show the exact action, the evidence and the consequence to a competent person who may refuse.
- Enforce the pause in the tool or the program, not only in the prompt. No answer means no action, and an approval covers only what was shown, for a limited time.
- Base escalation on measurable facts, not only on the confidence the model expresses.
- HITL reduces risk; it doesn't remove it. Least privilege and checks in code stay necessary.
