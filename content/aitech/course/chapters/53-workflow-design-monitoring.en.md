A prompt that works once in a chat window is a success for one person. A **workflow** must work a thousand times a week, with nobody watching each answer. This chapter explains how to design an AI workflow (steps, checks, failures, limits), then how to know that it still works after the launch: test set, baseline, traces, drift and alerts. The number of tokens and their cost are in chapter 54, the place of human approval in chapter 65, and the coordination of several agents in chapter 63.

<!-- section: what-is-a-workflow | objectives: 5.3.1 -->
## What an AI workflow is

An **AI workflow** is a series of steps, fixed in advance with their conditions, in which at least one step calls a model. The other steps are ordinary software: read a file, query a database, apply a rule, send a message. This is different from an agent, which chooses its own next step (chapter 61).

Our example is an insurance company that receives 1,000 claim emails a week. One long prompt could say: "Read this email, find the contract, decide the category, check the cover and write the reply." When the reply is wrong, nobody knows which part failed. The team builds a workflow instead:

```text
1. Classify the email (car, home, health, other)          model
2. Extract the contract number, date and amount           model
3. Check that the contract exists and the date is valid   ordinary code
4. Find the relevant clauses of the contract              search
5. Draft the reply from the clauses                       model
6. Approve and send                                       claims handler
```

For each step, ask whether a model is needed at all. "Does this contract number exist?" has one exact answer in a database. A model is useful where the input is free text, or where the output must be written.

| Work | Better choice | Reason |
| --- | --- | --- |
| Understand an email written freely | Model | The wording always changes |
| Add amounts, compare dates, apply a fixed threshold | Ordinary code | The rule is exact and must be repeatable |
| Write a reply in plain language | Model | Many answers are good |
| Look up a contract | Database query | The answer exists already |

> **Exam trap.** The option with the most AI isn't the best design. If the stem describes an exact, stable rule, a coded rule is the right step, and the model handles only the free text around it.

<!-- section: design-principles | objectives: 5.3.1 -->
## Design principles

**One task per step.** A step with one job can be tested, corrected or replaced alone. If the classification is weak, the team changes step 1 and leaves the rest untouched.

**A clear contract between steps.** Each step states what it receives and what it returns: which fields, in which format. Step 3 can't work if step 2 writes "early March" where a date is expected. Chapter 66 covers types, units and formats.

**A check after each step that matters.** An error that isn't stopped travels. A wrong contract number brings the wrong clauses, and the reply is well written and false. Errors also add up. Suppose that each of four steps is right 95 times out of 100, and that the errors are independent. All four are right in 0.95 × 0.95 × 0.95 × 0.95 = 0.81 of the cases: almost one claim in five has an error somewhere.

**A planned route for failure.** Decide it before the launch:

| Situation | Reasonable reaction |
| --- | --- |
| The service doesn't answer for a moment | Try again, a limited number of times, with a pause |
| The answer has the wrong format | Ask once more with the error, then send to a person |
| A field is missing in the email | Ask the customer or a person. Never invent a value |
| Unknown category | A queue for a person, not the "nearest" category |
| The main model is unavailable | A second model that was tested, or a manual procedure |

**Safe repetition.** A second attempt must not repeat an action. If the payment was sent but its confirmation was lost, trying again pays twice. The step first checks whether the action was already done.

**Limits.** Maximum number of attempts, maximum time, spending cap. Cisco's page on the [AI stack](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html) names step limits, timeouts and a hard stop on repeated failures, so that a stuck loop doesn't burn the budget for hours.

**Only the access that is needed.** Step 1 reads an email. It has no reason to reach the payment system.

**Everything under version control.** Prompts, tool definitions, settings and test cases are recorded with their versions, like code. Otherwise nobody can say what changed last Tuesday, or go back.

Steps that don't need each other's results can run at the same time, which shortens the wait. A step that uses the result of another must wait for it.

<!-- section: evaluate-before-change | objectives: 5.3.1, 5.3.2 -->
## A test set and a baseline before any change

Trying five emails and finding the replies "nice" isn't a measure. Two tools are needed.

A **test set** is a collection of real examples with the known right answer. It must resemble the real work: common cases, rare but serious ones, badly written emails. Remove or mask personal data (chapter 43).

A **baseline** is the result of the current version on this test set, recorded before the change. Without it, nobody knows if "92 percent" is better or worse than before.

The team wants to replace the classification prompt. It runs both versions on the same 200 emails.

```text
Correct classifications       current prompt     new prompt
All emails (200)              184  (92 %)        188  (94 %)
  Ordinary claims (180)       165  (92 %)        174  (97 %)
  Urgent claims (20)           19  (95 %)         14  (70 %)
```

The total improves by two points. Yet the new prompt misses six urgent claims out of twenty instead of one, and an urgent claim is a family without a home. The average hid a loss in a small, important group. The defensible decision is to keep the current prompt, study the six errors, and test a corrected version.

Good habits:

- **Change one thing at a time.** If the prompt and the model change together, nobody knows which one caused the result.
- **Use the same test set** for both versions.
- **Read the results by group**, not only the average.
- **Measure quality, latency and cost together.**
- **Add the failures met in production** to the test set. The same error will be caught next time.
- **Run the test set again after each change**: prompt, model, documents, settings. A new version that breaks something that worked before is a **regression**.

Because a model's answers can vary, run important cases several times. Who judges the answers? A category or an amount can be compared by code. A written reply needs criteria (correct, complete, polite) applied by a person, or by a second model whose judgments are regularly compared with a person's.

> **Exam tip.** "The team changed the model and thinks the answers are worse": without a baseline measured on the same test set, there is only an impression.

<!-- section: what-to-monitor | objectives: 5.3.2 -->
## What to monitor in production

**Monitoring** follows the workflow in real use. Classic measures aren't enough, because a model can be available, fast and wrong. In Cisco's words, "an AI system can show perfect uptime and still be wrong, because quality can drift without an error message".

| Family | Measures | Question answered |
| --- | --- | --- |
| Technical | Availability, error rate, latency | Does it answer? |
| Quality | Share of drafts sent without correction, wrong categories, replies with no source | Is it right? |
| Use | Volume, abandoned requests, transfers to a person | Does it help? |
| Safety | Blocked outputs, personal data found in replies, unusual requests | Is it safe? |
| Cost | Cost per completed claim, attempts per claim | Is it worth it? (chapter 54) |

Quality is hard to measure, since the right answer isn't known in real time. Teams combine several signals: the handler's corrections, a random sample checked by a person, complaints, and automatic checks (does every amount in the reply appear in the contract?).

A thumbs-up button alone is weak evidence: a satisfied customer may have received a false answer.

An **alert** needs a threshold and an owner. "Tell the claims team when the share of drafts sent without correction falls below 80 percent over a week" is useful. An alert on every small variation is soon ignored.

<!-- section: drift | objectives: 5.3.2 -->
## Drift: nothing changed, yet it got worse

**Drift** is a gradual change in the data or in the results after the launch. Here are four weeks of the claims workflow.

| Week | Drafts | Sent without correction | Technical errors | Median latency |
| --- | --- | --- | --- | --- |
| 1 | 1,000 | 870 (87 %) | 2 | 6 s |
| 2 | 1,000 | 860 (86 %) | 3 | 6 s |
| 3 | 1,000 | 790 (79 %) | 2 | 6 s |
| 4 | 1,000 | 710 (71 %) | 3 | 6 s |

The technical columns are calm. Quality isn't. Nobody touched the prompt, so the team looks outside it:

- **The inputs changed**: a new product, a new form, another language.
- **The documents changed**, or didn't when they should have: the index still holds last year's conditions (chapter 15).
- **The model changed**: the provider of a hosted model replaced the version behind the same name.
- **The expectations changed**: a new rule makes yesterday's good reply insufficient.

In this case, the sample shows that the corrected drafts almost all concern a travel insurance launched in week 3. The search holds no document about it. The remedy is to add the documents and new test cases. A more powerful model would lack the same documents.

> **Exam trap.** No error message doesn't mean no problem. If the technical measures are stable while people correct more and more answers, look at quality, inputs and documents, not at the servers.

<!-- section: traces | objectives: 5.3.2 -->
## Traces: find the step that failed

A **trace** is the record of one request through all the steps: what each step received, what it returned, how long it took, with which version of the prompt and the model. Cisco lists what it should show: the documents retrieved, the prompt sent, the tools that ran and what they returned.

```text
request 4182   prompt v7
1 classify   -> home                                    0.6 s
2 extract    -> contract H-2071, date 2026-12-03        0.9 s
3 check      -> contract found, date valid              0.1 s
4 search     -> "Water damage, conditions of 2023"      0.4 s
5 draft      -> "The excess is 150 euros"               3.1 s
Handler's correction: the excess has been 200 euros since 2025
```

The draft is faithful to the document it received. The document is old. The fault is in step 4, so rewriting the prompt of step 5 would change nothing. Read a trace from the first step, and stop at the first wrong output.

Traces contain what customers write. Limit who reads them, mask personal data and set a retention period (chapter 32).

<!-- section: react-improve | objectives: 5.3.2 -->
## React and improve

When a measure crosses its threshold, first limit the damage: go back to the previous version, switch off the faulty step or send its cases to people. Then find the cause with the traces, correct it, run the whole test set, and release again, to a small share of the traffic first. The NIST AI Risk Management Framework asks for the same foundations: monitoring in production, and planned mechanisms, with responsibilities assigned, to disengage a system that no longer behaves as intended.

<!-- section: key-points -->
## Key points

- A workflow has steps fixed in advance. Use ordinary code for exact rules and a model for free text.
- Give each step one task, a clear input and output, a check, a planned route for failure and limits.
- A repeated attempt must not repeat a payment or a message.
- Record a baseline on a test set before changing anything. Change one thing at a time, and read the results by group.
- Monitor quality, use, safety and cost, not only availability and speed.
- Drift comes from new inputs, stale documents, a changed model or new expectations.
- A trace shows the first step that went wrong. Correct that one.
- First limit the damage, then correct, test everything and release gradually.
