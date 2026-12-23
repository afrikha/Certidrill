Software is built in phases: agree on the need, try an idea, write the code, test it, put it into service. A generative AI assistant can help in every phase, but not with the same work, and not with the same risk. This chapter follows one project from the first interview to the release. In each phase, what does the assistant produce, what does a person still decide, and what proves the result? Chapter 52 looks closer at generated code and prototypes, chapter 55 at debugging, error handling and documentation.

<!-- section: lifecycle-map | objectives: 5.1.1, 5.1.2, 5.1.3 -->
## The five phases at a glance

The **software development lifecycle** takes software from an idea to production, the environment where real users work. The exam topic names five phases.

| Phase | What the assistant produces | What a person decides | What proves the result |
| --- | --- | --- | --- |
| Requirements | A summary of interviews, draft user stories, a list of open questions | Which need is real, which comes first, who accepts it | The business owner confirms each requirement |
| Prototyping | A first screen, a simple working version, sample data | Which idea to keep or drop | Users try it and react |
| Implementation | Code, a translation from one language to another, an explanation of old code | The design, the security rules, what is merged | Code review, automated checks |
| Testing | Test cases, test data, a list of unusual inputs | The expected result of each test | Tests derived from the requirements pass |
| Deployment | Draft release notes, a checklist, a draft of the pipeline, a summary of the logs | Whether to release, when to go back | The checks after the release, the behavior in production |

In every line, the assistant prepares, a person decides, and **evidence from outside the assistant** settles the matter. An assistant that says its own work is correct isn't evidence.

Our example is a parcel company. Its shops want a small application that quotes a delivery price at the counter.

<!-- section: requirements | objectives: 5.1.1 -->
## Requirements: turn talk into statements that can be checked

The analyst has six interview transcripts, forty support tickets and an old procedure (chapter 32 says which tools may receive them). An assistant is good at condensing, grouping and rewriting such text. Useful requests:

- **Summarize and group**: "List the needs mentioned in these interviews. For each one, name the interview it comes from."
- **Find gaps and contradictions**: "Which statements conflict? Which cases does nobody mention?"
- **Draft user stories**: short statements of who needs what, and why.
- **Draft acceptance criteria**: the conditions that tell everybody the story is done.
- **Read the old system**: when nobody remembers the old rules, the assistant can describe what the existing code does, and an expert checks the description.

Here is an answer, before the analyst reads it.

```text
Need: free delivery for large orders            Source: interviews 2 and 5
Draft requirement: "Delivery is free for orders above 100 euros."
Acceptance criteria: order of 150 -> free; order of 40 -> 5.90
Open question: none
```

The draft reads well, but it hides a question. Interview 2 says "from 100 euros", interview 5 says "above 100 euros". What happens at exactly 100? The assistant chose one version and reported no open question. Only the business owner can answer. After a call, the requirement becomes: "Delivery is free for orders of 100 euros or more. Below that, it costs 5.90 euros."

Two limits matter here:

- **The assistant knows only what it is given.** It can't know a need that no document mentions. It may fill the gap with a plausible rule. Ask it to list its assumptions, and still talk to the users.
- **Long isn't complete.** An assistant writes ten pages as easily as one. A Cisco team that rebuilt an internal tool with AI reports that its first user stories grew to tens of pages and drifted into design. It went back to a simple shape: the business need, who it is for, and how to know it is done.

> **Exam trap.** A polished requirement isn't a validated requirement. When a stem says that the stakeholders haven't confirmed the generated stories, the next step is to have them confirmed, not to generate the code.

<!-- section: prototyping-phase | objectives: 5.1.1 -->
## Prototyping: answer a question early

A **prototype** is a simple version built to learn something. The parcel company doesn't know if the shop staff would rather type the parcel's dimensions or choose a standard size. The assistant builds both screens in a morning. Eight employees try them, seven prefer the standard sizes, and the other screen is dropped.

The value isn't the code. It is the **answer obtained before the expensive work starts**. This also changes the order of work: the team can show a screen during the requirements phase, and the reactions correct the requirements. The phases form a loop, not a line.

Two rules keep the loop healthy: write the question before building the prototype, and use invented data rather than real customer records. Chapter 52 covers what separates a prototype from a product.

<!-- section: implementation-phase | objectives: 5.1.2 -->
## Implementation: the author changes, the rules don't

The assistant completes lines, writes functions, translates code to another language and explains unfamiliar files. The developer types less, and describes, reads and checks more.

What must stay the same is the **gate** before the code joins the product. The NIST profile on secure development for generative AI (SP 800-218A) says that its practices don't distinguish between human-written and AI-generated source code, because all source code should be evaluated for vulnerabilities and other issues before use.

| Control | Why it matters with generated code |
| --- | --- |
| Small changes | DORA, a research program on software delivery, notes that large generated changes are hard to review, test and integrate safely |
| Version control | Each change is recorded, and a bad one can be undone. The prompts and the assistant's configuration can be stored there too |
| Review by a person | Someone who understands the change accepts it and answers for it |
| Automated analysis | Tools look for known weaknesses, secrets left in the code and unsafe dependencies |

A second assistant can review the first one's code and point to real defects. It doesn't replace the person who approves, because the same misunderstanding of the need can escape both.

**Speed moves the bottleneck.** Suppose a team produced 10 changes a week and could review 12. With an assistant it produces 25, and still reviews 12. After one week, 13 changes wait. The team must make the changes smaller, automate the simple checks or give review more time. Approving without reading isn't a solution. DORA's research links the adoption of AI with more instability in software delivery, and presents small batches as a countermeasure.

> **Exam tip.** When a stem says that code now arrives faster than people can review it, look for the option that relieves the review step (smaller changes, automated checks) and keeps a human approval.

<!-- section: testing-phase | objectives: 5.1.2 -->
## Testing: where does the expected result come from

An assistant is a strong helper for tests. It proposes unusual inputs that people forget (empty field, negative weight, very long name), writes repetitive test code, invents realistic test data and turns acceptance criteria into test cases.

One trap decides many questions: **a test generated from the code can repeat the error of the code**. Our requirement says "100 euros or more". The generated function says something else.

```python
def delivery_fee(total):
    if total > 100:
        return 0
    return 5.90
```

The developer gives this function to the assistant and asks: "Write tests for this code."

```python
assert delivery_fee(150) == 0
assert delivery_fee(100) == 5.90
assert delivery_fee(40) == 5.90
```

All three tests pass. The second one is wrong: an order of exactly 100 euros must be delivered free. The test describes the **behavior** of the code, not the **need**.

The remedy: give the assistant the requirement, or have a person set the expected results.

| Order total | Expected by the requirement | Returned by the function | Verdict |
| --- | --- | --- | --- |
| 150 | 0 | 0 | Pass |
| 100 | 0 | 5.90 | Fail: `>` should be `>=` |
| 99.99 | 5.90 | 5.90 | Pass |

Values just around a limit (99.99 and 100 here) are the ones that reveal this kind of error.

Tests written from existing code still have a use before a rewrite: they record what the old program does, so that the team notices any difference. They show that nothing changed, not that it was right.

Two more false signals:

- **Coverage** is the share of the code that runs during the tests. The three tests above run every line of the function, so coverage is 100 percent, and the defect is still there.
- **A test changed to pass.** If a test fails and the assistant "fixes" it by changing the expected value, ask which one is wrong, the code or the test. The requirement decides.

> **Exam trap.** "All the generated tests pass" proves little when the same assistant wrote the code and the tests from the same reading. Compare the expected values with the requirement.

<!-- section: deployment-phase | objectives: 5.1.3 -->
## Deployment: prepare with AI, release under control

**Deployment** installs a version in an environment, up to production. An automated chain of steps, the **pipeline**, usually builds, tests and installs it. The assistant can:

- draft the release notes from the list of changes;
- draft or explain a pipeline file or an installation script;
- list the differences between the test and production settings;
- prepare a checklist and a plan to go back to the previous version (**rollback**);
- summarize the logs after the release and point to unusual messages.

A mistake in this phase reaches real users, so the controls are stricter:

| Risk | Control |
| --- | --- |
| A generated script deletes or overwrites something | Read it, run it first in a test environment |
| Generated code goes straight to production, with its weaknesses | Keep testing and human review before the release |
| Passwords or keys pasted into a prompt | Keep them in a secret store, use a placeholder in the prompt |
| The assistant has production rights "to go faster" | Give it read access, let the pipeline install after an approval |
| The new version fails | Have a rollback that was tried before, and a person who may trigger it |

Look at the release evening of the parcel application. The assistant's summary says: "The deployment succeeded, no anomaly." The log shows that the installation finished, but also 40 failed price requests out of 200 in ten minutes, against 1 in 200 before the release. "Installed" and "works" are different facts. The team goes back to the previous version, then looks for the cause.

When the software itself **contains** a model, there is more to deploy than code. Prompt templates, tool definitions and the version of the model also change the behavior. Cisco's description of the [AI stack](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html) puts the templates and definitions under version control, with the same rollback path as the application code. A one-line change in a prompt is therefore a release: test it, record it, and be able to undo it (chapter 53).

> **Exam trap.** Faster code generation is no reason to remove the approval before production. The person who approves remains accountable, even if an assistant wrote the code, the tests and the release notes.

<!-- section: key-points -->
## Key points

- The assistant prepares, a person decides, and evidence from outside the assistant proves the result.
- Requirements: summaries, stories, gaps and contradictions. The business owner confirms them. An assistant can't know a need that nobody gave it.
- Prototyping: build quickly to answer a question, then correct the requirements.
- Implementation: generated code passes the same review and the same checks as any other code. Small changes and version control limit the damage.
- If review becomes the bottleneck, relieve it, don't skip it.
- Testing: the expected result comes from the requirement. Tests generated from the code can confirm its error, even with full coverage.
- Deployment: AI drafts notes, scripts, checklists and rollback plans. The release keeps its tests, its approval and its way back.
- With a model inside the product, prompts, tool definitions and model versions are released, tested and rolled back like code.
