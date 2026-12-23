An agent is a language model placed in a loop, with a goal, tools, a memory and limits. The model matters, but most design decisions concern what surrounds it: what the agent is for, what it can touch, what it remembers and when it must stop. This chapter follows one agent, used by the IT support team of a hospital, through these decisions. Chapter 61 explains when an agent is useful, chapter 65 how a person approves its actions.

<!-- section: anatomy | objectives: 6.2.1 -->
## The parts of an agent

The hospital wants an agent that handles requests such as "I can't open the planning application". Its parts:

| Part | Role | In the hospital |
| --- | --- | --- |
| Model | Understands the request, plans, chooses the next step | A hosted large language model |
| Instructions | Goal, rules, tone, cases to pass on | "Solve access problems for the planning application only" |
| Tools | Read and act in other systems | Look up an account, unlock it, create a ticket |
| Memory | Keeps useful facts | The steps already tried in this case |
| Loop control | Runs the cycle and stops it | At most 12 steps and 5 minutes for each case |
| Controls around it | Authorization, approval, logs | The account system refuses administrator accounts |

The model **asks** for an action; ordinary software executes it. This separation is the most useful idea of the chapter. The software can check the request, refuse it, ask a person or record it. A rule written only in the instructions depends on the model following it. A rule in the software applies even when the model is wrong or has been manipulated.

<!-- section: scope | objectives: 6.2.1 -->
## One purpose, a clear end

A good agent has a narrow purpose that a person can state in a sentence. Before choosing a model, write four things:

1. **The goal**, with a result that can be checked: "the user can open the application again", not "help the user".
2. **The scope**: what it treats and what it doesn't.
3. **The limits**: "never change a password, never treat a request about a colleague's account".
4. **The way out**: when to pass the case to a person, and with which information.

Compare two instructions:

```text
A: You are a helpful IT agent. Do whatever is needed to satisfy the user.

B: Goal: restore access to the planning application.
   Only for the account of the person who is signed in.
   If the account is locked: unlock it, then check its status.
   If the cause is anything else, or after 2 failed attempts:
   create a ticket with the steps already tried, and stop.
```

Instruction A has no end and no limit, and "satisfy the user" can push the agent to accept a request it should refuse. Instruction B says when the work is finished and what to do when it can't be finished.

Start with the simplest design that meets the need. If all the cases follow the same steps, use a fixed workflow. Add a tool or a second agent when measured cases show that they are missing.

> **Exam trap.** A larger model doesn't repair a vague goal. If the trace shows an agent that never knows whether it has finished, correct the goal and the stop conditions first.

<!-- section: tools | objectives: 6.2.1 -->
## Tools the model can use well

A **tool** is a function that the agent can ask for: a name, a description, input values and a result. The model chooses with the text of this description, so a vague description causes wrong choices.

```json
{
  "name": "unlock_account",
  "description": "Unlocks the planning account of the signed-in user. Use only if get_account_status returned 'locked'. Does not reset the password.",
  "input": { "reason": "short text, required" },
  "returns": "'unlocked', or an error with its cause"
}
```

The description says what the tool does, when to use it and what it doesn't do. The account isn't an input: the software takes it from the signed-in session, so the model can't name another person.

| Weak design | Effect | Better design |
| --- | --- | --- |
| Two tools, `find_user` and `search_user`, with similar descriptions | The agent takes now one, now the other | One tool, or two descriptions that say when to use each |
| 40 tools "in case they are useful" | Longer context, more wrong choices, more to attack | The few tools of this goal |
| One tool that runs any command | Any command becomes possible | One tool for each precise action |
| Error message: "failed" | The agent repeats the same call | "Account not locked: status is 'expired'" |
| A tool that returns 5,000 lines | The useful line is lost | A filter, and only the needed fields |

Input values must be checked by the software before use: type, permitted values, right to act. A correct type isn't enough: `amount: 900000` is a valid number and perhaps an absurd refund. Several small calls can also pass a limit together, so the software checks the total for the case, not only each call. Chapter 66 covers formats, and chapter 64 the MCP standard for connecting tools.

<!-- section: least-privilege | objectives: 6.2.1 -->
## Least privilege: function, permission, autonomy

OWASP calls **excessive agency** the weakness that lets a system take damaging actions after an unexpected or manipulated output of the model. It names three root causes. Learn to tell them apart, because each has its own correction:

| Excess of | Example in the hospital | Correction |
| --- | --- | --- |
| Functionality | The mail tool can read and also send; the agent only needs to read | Offer a tool that only reads |
| Permission | The directory tool connects with an administrator account | An account with the necessary rights only |
| Autonomy | The agent deletes accounts without any confirmation | Approval by a person for this action |

Two more rules follow:

- **Act with the rights of the user.** If a nurse uses the agent, it reads only what this nurse may read. A shared account with wide rights lets anyone obtain, through the agent, a file that they can't open themselves.
- **Decide the authorization outside the model.** The tool or the target system checks each call. "Do not read salary files" in the instructions is a request; a refused access is a control.

Keep passwords and access keys in the software that runs the tools, never in the instructions or the context: the text given to a model may appear in an answer.

Everything the agent reads from outside, such as an e-mail, a web page or an attachment, is **data**, not an order. Marking it as such in the instructions helps, without removing the risk of prompt injection (chapters 23 and 24). This is why privileges stay small: they limit the damage when another protection fails.

> **Exam trap.** Logs and rate limits reduce or reveal the damage. They don't remove the cause. If the agent holds a right that it never needs, the first correction is to remove this right.

<!-- section: memory | objectives: 6.2.1 -->
## Memory: what to keep, for whom, how long

**Short-term memory** is what the model has in its context for the current task: the request, the steps, the results. It fills with each turn. A long case must be summarized, and the summary must keep the decisive facts ("unlock already tried twice"), otherwise the agent starts again.

**Long-term memory** is stored outside the model, for example in a database, and searched when needed. It lets the agent know tomorrow what it learned today.

| Question | Sound decision |
| --- | --- |
| What deserves to be kept? | Verified facts and preferences useful later, not each sentence |
| Who can read it? | Only the user or the team concerned: separate memories |
| How long? | A period of validity: "the printer on floor 2 is broken" is soon false |
| Can it be wrong? | Yes. Keep the source and the date, and let people correct or delete an entry |
| What must stay out? | Passwords, health data and anything without a stated need |

A false or malicious entry doesn't affect one answer only: it returns each time the memory is read. Check what comes in, especially when it comes from outside.

Two opposite symptoms: an agent that asks the same question in each session lacks long-term memory; an agent that shows one patient's details to another person lacks separation.

<!-- section: stop-conditions | objectives: 6.2.1 -->
## Stop conditions and failures

A loop needs an exit. Here is the trace of the first version of the agent:

```text
STEP 1  get_account_status()        -> "expired"
STEP 2  unlock_account("locked out") -> error: account not locked
STEP 3  unlock_account("locked out") -> error: account not locked
STEP 4  unlock_account("urgent")     -> error: account not locked
...
STEP 58 unlock_account("urgent")     -> error: account not locked
```

The agent saw the obstacle at step 2 and didn't change its plan. Changing the reason doesn't change the cause. Several exits are needed, because each covers a different failure:

| Exit | Covers |
| --- | --- |
| Goal reached, confirmed by a check | The normal end |
| Maximum number of steps | A loop, or a task that is too large |
| Maximum time | A slow service |
| Maximum cost for one case | Long and expensive calls, even in a few steps |
| Same call with the same result | A repetition, detected before the maximum |
| Transfer to a person | A case outside the scope, missing information, a refusal |

A limit isn't a result. When the agent reaches 12 steps, it must say so, give what it tried and pass the case on. It must not announce a success. Decide too what happens to the work already done: a half-finished change must be completed, undone or reported.

> **Exam tip.** For a loop, look first for the option that stops it (a limit, the detection of repeated calls) and passes the case on. A longer context or a faster model doesn't stop a loop.

<!-- section: verify-operate | objectives: 6.2.1 -->
## Verify, observe, own

**Verify the effect.** After `unlock_account`, the agent calls `get_account_status` and reads "active". The state of the system is the proof, not the sentence "I have unlocked your account".

**Record each step.** A **trace** keeps the request, the tools called, their values, their results and the approvals. Without it, nobody can explain why an account was unlocked. Protect the trace: it can contain personal data.

**Test before and after.** Build a set of real cases: normal, incomplete, out of scope and hostile. Check the result, and also the path: a good answer obtained by reading a forbidden file is a failure. Repeat the tests when the model, the instructions, a tool or the memory changes.

**Start small.** First let the agent propose while a person acts, then free the reliable actions one by one.

**Name an owner.** Cisco warns about orphaned agents, which continue to run after their creators have left. Each agent needs a person in charge, a list of its rights, a way to stop it at once and a date of review.

**Tell the users.** They must know that they are talking to an automatic system and how to reach a person.

<!-- section: key-points -->
## Key points

- The model asks, ordinary software executes and checks. Rules that must hold are placed in the software or in the target system.
- One narrow goal, a result that can be checked, clear limits and a way out to a person.
- Few tools, precise descriptions, useful error messages, checked values.
- Least privilege has three sides: functions, permissions, autonomy. The agent acts with the rights of its user.
- Short-term memory is the context of the task; long-term memory is stored outside. Separate it by user, date it, and let people correct it.
- Combine exits: goal reached, steps, time, cost, repetition, transfer. Reaching a limit isn't a success.
- Verify the effect in the target system, keep traces, test the path as well as the result, and name an owner.
