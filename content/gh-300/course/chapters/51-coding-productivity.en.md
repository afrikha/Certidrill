Copilot saves the most time on work that is easy to describe and easy to check: repetitive code, restructuring, documentation, test data, translation of old code. Exam questions name such a task and ask for the best approach, which nearly always contains the same three elements: enough context, a small step, a check.

<!-- section: generate-refactor | objectives: 5.1.1 -->
## Generating new code and refactoring existing code

| Task | Suitable tool |
| --- | --- |
| Finish a line, a loop, a function whose signature exists | Inline suggestion |
| Update the rest of a file after a change of type or name | Next edit suggestions |
| Rewrite one function in place | Inline chat on the selection |
| Compare approaches, understand before changing | Chat (ask) |
| Create a feature or refactor over several files | Agent mode, with a plan first |
| Long, systematic, well-described cleanup | Copilot cloud agent, which proposes a pull request |
| Rename a symbol, extract one method | The refactoring command of the IDE: faster and deterministic |

**Generating.** Copilot is good at boilerplate: classes, REST endpoints, configuration, regular expressions, queries. Point it at an existing file of the same kind, so that the new code resembles the rest of the project:

```text
Create an endpoint GET /suppliers/{id}, following the structure
of the attached orders controller.
- same error format and logging
- 404 if the supplier does not exist
- no new dependency
Then add tests in the style of the existing controller tests.
```

**Refactoring** changes the structure of the code, not its behavior. That second half has to be stated and proved:

1. Run the tests **before** the change, to know the starting point.
2. If behavior isn't covered, add tests on the *current* code first, and commit them separately.
3. State what must not change: signature, results, errors, public exports.
4. Proceed in small steps, one kind of change at a time.
5. Run the same tests again and read the diff.

```text
Refactor calculateShipping to remove the nested conditions.
Keep the signature, all return values and the error messages.
Do not fix other problems; list them at the end.
```

Common requests: clearer names, guard clauses instead of nested conditions, a long method split into short ones, duplicated logic extracted, a design pattern introduced, data access separated from business rules.

> **Exam trap.** A test that Copilot modified to make it pass proves nothing. After a refactoring, the existing tests must pass **unchanged**. A weakened, skipped or deleted test is a warning sign, not a success. A test that failed before and passes afterwards also shows a change in behavior: find out why.

Another classic: merging two functions that look alike. One caller may rely on a different default value or error. Ask Copilot to list the callers and their differences before merging.

A bug discovered during a refactoring is corrected in a separate change. Otherwise nobody can tell a desired difference from an accidental one.

<!-- section: documentation | objectives: 5.1.2 -->
## Comments, API documentation and project documents

| Need | How to ask |
| --- | --- |
| Documentation comment for a function | Select it and ask for the convention of the language (JSDoc, docstring, XML comments). In Visual Studio and Xcode, `/doc` does this |
| Explanation of a difficult passage | `/explain`, then keep the useful part as a comment |
| API description | Attach the endpoints and ask for an OpenAPI document with parameters, responses and error codes |
| README | Give the repository as context; ask for purpose, prerequisites, installation, use |
| Release notes, architecture decision, migration guide | Attach the commits, the discussion or the design; set the headings |
| Diagram | Ask for text-based syntax such as Mermaid, which can be versioned |
| Commit message, pull request summary | The functions built into the IDE and GitHub |

```text
Write docstrings (Google style) for the public functions of this module.
Describe parameters, return value, exceptions raised and units.
Do not change the code. Mark with TODO anything you cannot
determine from the code.
```

The last two instructions are what makes this prompt good: no accidental change, and no invention where the code is silent.

Copilot describes what the code **does**. It can't know **why** a choice was made unless that is written somewhere: a comment, an issue, a design note. Provide the reason or add it yourself. A comment that repeats the code ("increment i by 1") has no value; ask for intent, assumptions and limits.

Documentation has to be checked like code. Try the README commands on a clean machine, validate the OpenAPI file, compare the documented errors with those that are raised. And when the code changes, the generated text doesn't follow by itself: update it in the same pull request. For a consistent style, put the convention in custom instructions; for a recurring document, use a prompt file.

> **Exam trap.** If the code contains a bug, documentation generated from it describes the bug as the intended behavior. Compare it with the requirement, not just with the code.

<!-- section: learning | objectives: 5.1.3 -->
## Learning faster and staying in the same tool

| You want to... | Prompt or method |
| --- | --- |
| Learn a language when you know another | "I know Java. Explain how Go handles errors, compared with exceptions, with a short example." |
| Discover a framework | Generate a small example, then ask for an explanation of each part |
| Understand a repository | "Describe the architecture, the entry points and how to run the tests. Cite the files." |
| Follow a feature | "Trace what happens when an order is cancelled, from the API to the database." |
| Understand an error | Paste the message and the stack trace; ask for the probable cause before the correction |
| Understand a change | Ask what a commit or a pull request does |

The question that recurs in the exam is **context switching**. Searching a website, reading a manual and coming back to the editor costs concentration. Copilot answers where you already are: suggestions with the right parameters in the editor, explanations in the chat view, commands in the terminal, questions about a repository on GitHub.

For a codebase that is new to you, go from general to particular: overview, then one component, then one function. Ask for **references to files**, so that each claim can be verified in the source. An index of the repository allows questions by meaning, even if you don't know the names used in the code. In VS Code, the Ask role can't modify files, which suits an exploration; telling an agent "don't edit" is only an instruction.

> **Exam trap.** Faster isn't the same as learned. If the goal is to *learn*, have Copilot explain, compare and ask questions, instead of accepting complete solutions. GitHub's guide for beginners goes as far as switching off inline suggestions for the project and adding instructions that make Copilot Chat a tutor.

Keep its limits in mind. For a very recent version of a framework, answers may be out of date: give the address or the text of the current documentation. For a rare or in-house language, expect less.

<!-- section: sample-data | objectives: 5.1.4 -->
## Realistic sample data without real data

Copilot can produce rows for a demonstration, fixtures for tests, seed scripts for a development database or JSON responses to simulate a service. The method is to describe the **structure**, never to paste real records:

```text
Generate a Python script that creates 200 fictitious customers as CSV.
Columns: id (UUID), full_name, email, country (ISO 3166-1 alpha-2),
signup_date (between 2024-01-01 and 2026-12-31), plan.
- e-mail addresses under example.com only
- names with accents, apostrophes and one very long value
- plan: 70 % free, 25 % pro, 5 % enterprise
- 5 % of the rows without a country
- fixed random seed, so that each run gives the same file (it doesn't cover the current date or a random identifier such as `uuid4()`: fix those too)
```

| Quality | How to obtain it |
| --- | --- |
| **Realistic** | Give types, value ranges, proportions, relations between tables |
| **Useful for tests** | Ask for limits, empty values, special characters, invalid rows |
| **Consistent** | State the rules: an order's date follows the customer's sign-up |
| **Reproducible** | Ask for a *script* with a fixed seed, not for a list of rows |
| **Large volume** | A script again: a chat answer is limited in size |
| **Harmless** | Reserved domain (`example.com`), no real person, card or address |

Why not paste an extract from production and ask Copilot to "anonymize" it? Because the data has already left at that moment: the prompt is sent to the service and to the model's host. Not training on the data (Business, Enterprise) doesn't change this. Supply the schema, the types or a made-up row. If production data really must be masked, do it with an approved tool, before any use of Copilot.

> **Exam trap.** Two bad reasons to use real rows: "our plan doesn't train models" and "the filter removes personal data". The first concerns the later use, the second is a safety net. Neither authorizes the disclosure.

Check the result: respect of the schema, uniqueness of keys, proportions, and absence of names or addresses that would match real people. Fictitious data is suited to development and tests; it isn't a basis for statistics or business decisions.

<!-- section: legacy-modernization | objectives: 5.1.5 -->
## Understanding, translating and modernizing legacy code

Legacy code often works, has few tests and lost its authors. The risk isn't the syntax but the forgotten rule in the middle of a procedure. Proceed in this order:

1. **Understand.** Have the code explained: purpose, inputs, outputs, dependencies, business rules. Verify with someone who knows the domain.
2. **Protect.** Write tests that record the *current* behavior, including its oddities (characterization tests).
3. **Plan.** List the pieces and their dependencies. Start with those that depend on nothing.
4. **Transform** one piece at a time, without adding a feature or a redesign.
5. **Compare.** Same inputs, same outputs, in the old and the new version.
6. **Review and merge**, then move on to the next piece.

```text
Translate this Perl script to Python 3.
The behavior and the output must stay exactly the same,
including the error messages and exit codes.
List every place where the two languages differ
(integer division, encoding, sorting, empty values).
```

That last request is valuable: errors in a translation rarely prevent the code from running. They hide in rounding, time zones, encodings, sort order, empty values and the handling of errors.

| Situation | Approach |
| --- | --- |
| One independent script | Direct translation in chat, then comparison of the output |
| Large application | Piece by piece; the old code calls the new one until the end |
| Outdated syntax, same language | Refactoring to modern features, covered by tests |
| Deprecated API or new major version | Attach the migration guide, treat one breaking change at a time |
| Many files, mechanical change | An issue with precise criteria assigned to Copilot cloud agent, then review of the pull request |
| Code without tests and without a specialist | Tests and explanation first; no rewriting yet |

> **Exam trap.** "Ask Copilot to rewrite the whole application in one prompt" is never the right answer: the context window can't hold it, nobody can review it, and nothing proves equivalence. The right answer mentions *small steps* and *tests*.

*Translate first, redesign later* is a good rule. An improvement mixed with a translation makes any difference in results impossible to interpret. Copilot speeds up the work, but the team remains responsible for the business rules it keeps or drops.

<!-- section: key-points -->
## Key points

- Choose the tool by size: inline suggestion, chat on a selection, agent with a plan, cloud agent. A simple rename belongs to the IDE.
- Refactoring keeps the behavior: tests before, unchanged tests after, bugs corrected separately.
- Generated documentation says what the code does; you add why, and you check it.
- Copilot reduces context switching; ask for file references, and for explanations when the aim is to learn.
- Sample data: describe the schema, ask for a script with a fixed seed, never paste real records.
- Legacy code: understand, protect with tests, transform in small pieces, compare the results.
