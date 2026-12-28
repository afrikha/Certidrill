Copilot predicts plausible code; it doesn't know whether that code is right for you. This domain asks you to recognize what can go wrong, to connect it with a principle and a measure, and to choose the check that would reveal the mistake. The person who accepts the code remains responsible for it.

<!-- section: risks | objectives: 1.1.1 -->
## What can go wrong with generated output

A large language model produces a likely continuation of its input. It doesn't look the answer up and doesn't prove it. The risks follow from that:

| Risk | What it looks like in code | Why it happens |
| --- | --- | --- |
| Hallucination | A method, parameter or package that doesn't exist, described with confidence | The model generates what is probable, not what is verified |
| Incorrect logic | Code that compiles but handles a boundary badly or ignores a constraint | The intent was ambiguous, or the model missed it |
| Bias | Names, defaults, sample data or rules that favor one group; a preference for popular languages and styles | The training data contains biases and errors |
| Dated knowledge | A deprecated function or an old version of a library | The model learned from past data and may not know recent changes |
| Insecure code | SQL built by concatenation, a hard-coded password, missing input validation | Public code contains such patterns, and your own files may too |
| Poor quality | Duplicated, hard to read or far from the project's architecture | The model sees only a part of the codebase |
| Match with public code | A suggestion close to existing code, perhaps under a license | Rare, but possible |
| Uneven quality | Good results in JavaScript, weaker ones in a rare language | Quality depends on the volume and diversity of training data for each language |

Two effects make these risks worse:

- **Context repeats itself.** Inline suggestions imitate the surrounding code. If the open file contains a vulnerable query, the next suggestion may contain one too.
- **Fluent answers persuade.** An error in a well-written answer is hard to see. Accepting output without the means to detect its mistakes is called **overreliance**.

> **Exam trap.** The same prompt can give different answers. That variability is normal for a probabilistic model. Getting the same answer twice doesn't prove that it's correct, and asking the model "are you sure?" isn't a test.

<!-- section: principles | objectives: 1.1.2 -->
## The six principles in everyday work

GitHub follows Microsoft's six principles of responsible AI. The exam gives a situation and asks which principle is concerned, so learn each one with a concrete case:

| Principle | Question to ask | In daily work with Copilot |
| --- | --- | --- |
| Fairness | Does the result treat comparable people alike? | Review generated eligibility rules and test data for groups that are missing or treated differently |
| Reliability and safety | Does it behave as intended, also in unexpected conditions? | Test edge cases and failures before you merge |
| Privacy and security | Is data protected and limited to what is needed? | Keep secrets and personal data out of prompts; exclude sensitive files |
| Inclusiveness | Can everyone use it? | Check that a generated interface works with a keyboard and a screen reader |
| Transparency | Can people understand how it works and what its limits are? | Say where AI was used, explain the code, document known limits |
| Accountability | Who answers for the result? | A named person reviews, approves and maintains the change |

Three pairs cause mistakes:

- **Transparency or accountability?** Informing people that an assistant generated a part of the code is transparency. Deciding who answers for it is accountability.
- **Fairness or inclusiveness?** A loan rule that rejects similar applicants differently is a fairness problem. A form that a blind person can't complete is an inclusiveness problem.
- **Reliability or privacy?** A wrong calculation is a reliability problem. A right calculation that exposes a customer's address is a privacy problem.

Extra care is needed for **consequential decisions**: employment, credit, housing, health care, education, legal matters. The people concerned must be able to understand how a decision was made, to contest it and to correct the data it uses. Legal and regulatory duties are also the customer's to evaluate; using Copilot doesn't transfer them to GitHub.

<!-- section: mitigations | objectives: 1.1.3 -->
## Matching a harm with a measure

A good measure acts on the cause of the harm. When several answers sound positive, choose the one that would have prevented this specific problem:

| Possible harm | Measure that reduces it |
| --- | --- |
| Vulnerable code reaches production | Code scanning, secret scanning and a security-minded review before the merge |
| A suggested package is fake or malicious | Verify that it exists, who maintains it and how active it is, before installing it |
| Code with an incompatible license is reused | Set suggestions matching public code to block, or allow them with references and check the license |
| Confidential files are used as context | Content exclusion on a plan that offers it, and file permissions |
| Personal data appears in prompts or tests | Use synthetic data; remove identifiers before you ask |
| Biased rules or sample data | Diverse test cases, reviewed by people who know the domain |
| Developers accept code that they don't understand | Require the author to explain the change; training; small pull requests |
| An agent runs a destructive command | Limited permissions, approval prompts, a sandbox |
| Output drifts from team standards | Custom instructions, linters and checks in continuous integration |

> **Exam trap.** Built-in filters reduce harmful content, some insecure patterns and matches with public code. They don't validate your business logic. "The content filter is on, so no review is needed" is always a wrong answer.

A single measure is rarely enough. A robust process combines prevention (exclusions, instructions, permissions), detection (tests, scanning, review) and reaction (a way to report, roll back and learn).

<!-- section: human-accountability | objectives: 1.2.1 -->
## Why a person stays accountable

GitHub's documentation is explicit: users assume the risks of generated code, including vulnerabilities, bugs and intellectual property infringement. Copilot has no knowledge of your contracts, your users or last month's incident. A person does, and only a person can decide that a change is acceptable.

Plausible output still needs checking for these reasons:

- **Compiling isn't correctness.** A compiler checks syntax and types, not intent. A function that sorts in the wrong order compiles.
- **Passing tests isn't correctness either** if the same assistant wrote the code and the tests from the same misunderstanding. The tests then confirm the mistake.
- **The model fills gaps silently.** If the request doesn't say how to round an amount, the code still rounds it somehow.
- **An agent can take a shortcut.** Deleting or skipping a failing test makes a build green without fixing anything.

The rule for a team: treat generated code like a contribution from a colleague you don't know well. It's welcome, it goes through the same pull request, and the author who submits it can explain every line.

> **Exam trap.** Accountability doesn't move to GitHub, to the model provider or to the automated reviewer. The answer that names the developer and the team is the right one.

<!-- section: choosing-checks | objectives: 1.2.2 -->
## Choosing the right check

Each check answers a different question. Exam questions describe a doubt and ask for the check that removes it:

| Doubt | Best check | What it doesn't show |
| --- | --- | --- |
| Does this API exist with these parameters? | Compile or run it, and read the official documentation | Whether the logic is right |
| Does the function do what the requirement says? | Unit tests derived from the requirement, including edge cases | Whether the requirement is right |
| Do the components still work together? | Integration tests | Rare cases that nobody wrote |
| Does it contain a known vulnerability pattern? | Static analysis such as CodeQL code scanning | Flaws in the business logic |
| Is a secret about to be published? | Secret scanning and push protection | Other vulnerabilities |
| Is this new dependency safe and allowed? | Check its existence, maintainers and license; Dependabot for known vulnerabilities and updates | Whether you need it at all |
| Does it follow our architecture and conventions? | Human review, supported by linters | Run-time behavior |
| Is it really faster? | Measure before and after with the same data | Correctness |

A sensible order is cheap and automatic first, then human:

1. Read the suggestion before you accept it, and make sure that you understand it.
2. Compile, lint and run the existing tests. Look for new warnings.
3. Add tests for the behavior you asked for, including empty, extreme and invalid input.
4. Run static analysis and dependency checks, ideally in continuous integration so that nobody can forget them.
5. Ask a teammate to review, with more attention for authentication, payments, personal data and concurrency.

Pay attention to the traces that are typical of generated code: invented APIs, ignored constraints, tests that were removed, and dependencies with names close to a popular package. An attacker can publish a package under a name that assistants tend to invent; this attack is called **slopsquatting**. Check that a package is the one you want **before** the install command, because installing can already run its scripts.

> **Exam tip.** Copilot can help with the review: ask it for missing edge cases, for the assumptions it made, or for a Copilot code review of the pull request. This supplements the human review and the scanners. It never replaces them.

<!-- section: operating-responsibly | objectives: 1.2.3 -->
## Operating Copilot responsibly

**Choose suitable tasks.** Copilot is strong on repetitive code, tests, explanations, comments, syntax errors and regular expressions. It isn't designed for questions unrelated to software, and it doesn't replace expertise. The cost of an error and the ease of checking decide how much you delegate:

| Task | Approach |
| --- | --- |
| Boilerplate, unit tests, documentation of existing code | Good candidate; check it quickly |
| A refactoring that existing tests cover | Good candidate; run the tests after each step |
| Authentication, cryptography, payments | Assistance only, with an expert review |
| An irreversible action: production data, deletion, deployment | A person decides and executes, or approves each step |

**Limit permissions.** An agent can do what its permissions allow, whatever your prompt says. Give it only the tools, folders and data that the task needs. Keep approval prompts for commands that change something, and use a sandbox or a disposable environment before you allow everything.

**Keep a human approval.** Inline suggestions change nothing until you accept them. Agents act by themselves between two controls, so place the controls deliberately: approve the plan, approve sensitive commands, review the diff, then approve the pull request. Branch protection and required reviews still apply to code written with Copilot.

**Agree on team rules.** Write down which tools are allowed, what must never go into a prompt, how AI assistance is mentioned in a pull request, and which checks are required. A `CONTRIBUTING.md` file is a natural place for the expectations; custom instructions make Copilot apply the conventions.

**Give feedback.** Use the thumbs up and thumbs down on chat answers, and `/feedback` in Copilot CLI. Inside the team, share prompts that worked and mistakes that were found late.

Worked example. A team wants an agent to update a library in twelve services. Risky version: one session with every permission on a developer's laptop, merged because the build is green. Responsible version: a plan reviewed first, one service as a trial, permission limited to file changes and the test command, one pull request per service, and a reviewer who checks that no test was removed.

<!-- section: key-points -->
## Key points

- Output is probable, not verified: expect invented APIs, wrong logic, bias, dated or insecure code.
- Six principles: fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability.
- Choose the measure that acts on the cause: scanning for vulnerabilities, exclusion for confidential files, synthetic data for privacy, permissions for agents.
- Compiling proves syntax, tests prove what they test, scanners find known patterns, people judge intent.
- Tests generated together with the code can share its misunderstanding.
- The developer and the team stay accountable, whatever the filters or the automated review say.
