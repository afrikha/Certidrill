Good code can be repaired quickly, behaves correctly when something goes wrong, and can be understood by the next person. A coding assistant (a tool built on a language model that reads and writes code) helps with all three, but it works from the text it receives, not from the running system. Tests as a phase of a project belong to chapter 51, and the weaknesses of generated code to chapter 52.

<!-- section: debugging-inputs | objectives: 5.5.1 -->
## Debugging: what the assistant needs

**Debugging** means finding why a program does not do what it should, then correcting the cause. An assistant speeds up several parts of this work:

- it translates an error message into plain language;
- it reads a **stack trace** (the list of function calls that were active when the error occurred) and points to the line to look at;
- it lists several possible causes, with a check for each;
- it suggests a log message, or a small test that reproduces the fault.

The quality of the help depends on the evidence. "My report is wrong, fix it" leaves the model guessing. Compare:

| What to give | Why it helps |
| --- | --- |
| The exact error message and stack trace | They name the type of error and the line |
| The function concerned and the code that calls it | The fault is often in the data passed by the caller |
| An input that fails and one that works | The difference between them reduces the list of causes |
| Expected result and actual result | Without the expected result, "wrong" has no meaning |
| What changed recently, and the versions in use | A fault that appeared yesterday often follows a change |

Remove secrets and personal data first. A log can contain an access token, a password or a customer's name. Replace them with invented values that keep the same shape, and use only a tool that your company approves for this code (chapter 32).

> **Exam tip.** When a first answer is vague, the useful next step is to add the missing evidence (message, input, expected result), not to repeat the same question or to ask the model whether it is sure.

<!-- section: root-cause | objectives: 5.5.1 -->
## Symptom or cause

A parcel company computes an average delay for each depot. One morning the program stops.

```python
def average_delay(delays):
    total = 0
    for d in delays:
        total = total + d
    return total / len(delays)
```

```text
File "report.py", line 5, in average_delay
    return total / len(delays)
ZeroDivisionError: division by zero
```

The assistant answers: "The list is empty. Return 0 when there are no values." The explanation is right. The program no longer stops, but the report now says that the depot has an average delay of 0 minutes: a perfect depot. In reality, the import returned no row because a supplier had renamed a column in its file.

The proposal removed the **symptom** (the crash) and hid the **cause** (the import). The assistant could not know this: it saw one function, not the file. A sound method has five steps:

1. **Reproduce** the fault with a known input.
2. **Ask for several hypotheses**, each with a check that would confirm it or rule it out.
3. **Check** them against the real system: the data, the logs, the configuration.
4. **Correct** the confirmed cause with the smallest change that is enough.
5. **Verify**: the failing case now gives the expected result, and the existing tests still pass. Keep the failing case as a test, so that the fault cannot come back unseen.

> **Exam trap.** "The error message has disappeared" is not proof of a repair. Look for the option that confirms the cause and compares the result with the expected one.

<!-- section: debugging-limits | objectives: 5.5.1 -->
## When the assistant leads you the wrong way

An assistant can explain a wrong cause with full confidence:

| What you see | Risk | What to do |
| --- | --- | --- |
| A confident cause that no log supports | The explanation is plausible, not verified | Test the hypothesis before changing the code |
| The fix changes the test instead of the code | The test passes, the fault stays | Compare the test with the requirement |
| The fix rewrites 300 lines for a one-line fault | New faults, a review nobody can do well | Ask for the smallest change |
| The fix calls a function or a package that doesn't exist | The model invented it | Check the official documentation (chapter 52) |
| After five attempts, each fix breaks something else | The conversation is full of failed attempts | Return to the last working version and restart with the facts |
| The fault appears only in production, at busy hours | The code alone may not show the cause | Collect measurements first: load, timing, logs |

Some tools can run the code, read the result and try again. This gives the model real feedback. It doesn't replace the expected result: a program can run without an error and compute the wrong value. A person stays responsible for accepting the change.

<!-- section: error-handling-choices | objectives: 5.5.2 -->
## Error handling: decide what happens on failure

**Error handling** is the part of the program that decides what to do when a step fails: a file is missing, a service doesn't answer, a value is impossible. An assistant can list the failure cases of a function, suggest a test for each, and write the repetitive code.

It cannot decide the business consequence. Must an order without a postcode be refused, or kept for manual correction? The requirement says so, not the model. Without it, the assistant picks a behavior, and you may not notice.

The reaction depends on the kind of failure:

| Failure | Example | Sound reaction |
| --- | --- | --- |
| Temporary | A service is overloaded or the network is cut for a moment | Retry a limited number of times, with a wait between attempts |
| Permanent | Access denied, or the page doesn't exist | Don't retry: report it, because the next attempt will fail too |
| Invalid input | A date is "31/02" | Refuse the record, say which field is wrong, continue if the requirement allows it |
| Optional part missing | The product photo doesn't load | Continue in a reduced form and record it |
| Unexpected | An error that nobody planned for | Record the details, stop cleanly, alert someone |

**Retrying has a condition.** An operation is **idempotent** when doing it twice has the same effect as doing it once: reading a balance, or setting a status to "shipped". Creating a payment is usually not. If the payment service receives the request but its answer is lost, an automatic retry can charge the customer twice. Before retrying, the program must check whether the first request succeeded, or send an identifier that lets the service recognize a duplicate. Generated code often adds "retry three times" everywhere, so check what is repeated. Retry only the step that failed, not the payment made just before it.

When a service is overloaded or answers "too many requests", it may also say how long to wait. Retrying at once only adds to the load.

<!-- section: error-handling-review | objectives: 5.5.2 -->
## Reviewing generated error handling

Generated error handling often looks careful and does harm. Here is a typical extract from an import program:

```python
try:
    save_order(order)
except Exception:
    pass
```

The last two lines mean: on almost any error, do nothing. If the database is full, orders are lost, no message is written and the import seems to succeed. This is a **swallowed error**. The Python documentation advises handling exceptions that are as specific as possible, and letting unexpected ones propagate, that is, reach a level that can deal with them.

Read each block with four questions:

1. **Which error is caught?** Only the ones the program knows how to treat.
2. **Who learns about it?** A log entry with the time, the operation and a record identifier; an alert if someone must act.
3. **What does the user see?** A general message and a reference number. The stack trace, the database query and the names of internal servers go to the log on the server side only, because they help an attacker.
4. **What does the program return?** Not a value that looks real, such as 0 or an empty list, when the truth is "unknown".

Logs have their own rule: no password, no access token, no full card number, no health data. An assistant that adds "log the whole request" can create an exposure of personal data.

The same thinking applies to a program that **calls a language model**. The call can be too slow, be refused by a rate limit, or return text in a form the next step can't read. Plan a time limit, a limited number of attempts, a check of the answer and a fallback, for example passing the case to a person.

> **Exam trap.** An answer that reads correctly for the program (valid format) can still be false. A format check is error handling, not a check of the facts.

<!-- section: documentation | objectives: 5.5.3 -->
## Documentation that stays true

An assistant quickly drafts the documentation that teams postpone:

| Document | Reader | What the assistant does well |
| --- | --- | --- |
| Comments and function descriptions | The next developer | Describes parameters, results and errors from the code |
| README (the first page of a project) | A new team member | Drafts installation and usage steps |
| Change summary | The reviewer | Summarizes what differs between two versions |
| Incident procedure | The person on call at 3 a.m. | Turns raw notes into clear steps |
| Overview of an old system | The team that must replace it | Describes modules and flows nobody documented |

The last case is valuable when the authors have left: the assistant describes the old code, and people who know the business correct the text.

The limit is simple: the code shows **what** the program does, rarely **why**. A model that reads "wait 90 seconds" can't know that a partner requires it. If you ask for the reason, it may invent a credible one. The team must supply the reasons: the decision, the constraint, the option that was rejected.

Compare two generated comments on the same line:

```text
A: # Waits 90 seconds.
B: # Partner limit: one file every 90 seconds (contract, section 4). Do not reduce.
```

A repeats the code. B is useful, but only if a person gave the information or checked it.

<!-- section: documentation-control | objectives: 5.5.3 -->
## Checking and maintaining documentation

Wrong documentation can be worse than none, because people follow it. Four habits keep it reliable:

- **Verify by doing.** Someone who doesn't know the project follows the installation steps on a clean machine. Run each example.
- **Compare with the code, not with another generated text.** The parameter names, default values and error cases must match.
- **Update in the same change.** When a function changes, its description changes with it, and the reviewer sees both. An assistant can point out the pages that a change makes false.
- **Write for one reader.** Give the audience, the length and an example in the prompt. The procedure for the on-call team isn't the page for customers.

Keep internal addresses, passwords and customer examples out of public pages. Watch the volume: a 40-page text that repeats the code hides the facts that matter.

Accurate documentation is also useful context for the assistant. Outdated pages mislead it as they mislead people.

> **Exam trap.** A clear and well-written description is not evidence that it matches the program. The proof is the code, or a run of the example.

<!-- section: key-points -->
## Key points

- Debugging help depends on evidence: exact message, failing input, expected result, recent change. Remove secrets first.
- Ask for hypotheses and check them. Correct the cause, not the symptom, and keep the failing case as a test.
- An error that disappears, or a test that was changed to pass, proves nothing.
- Retry temporary failures only, a limited number of times, and never an operation such as a payment without protection against duplicates.
- Catch the errors you can treat. Never swallow the others, and never return a value that looks real for an unknown result.
- Details go to a protected log, without secrets; the user receives a general message.
- An assistant can document what the code does. People supply the reasons, check the text against the code and update both in the same review.
