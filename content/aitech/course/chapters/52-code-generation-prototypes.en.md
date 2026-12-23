A language model that has read a large amount of code can write code. Ask for "a function that checks a postal code" and you get one in seconds. This changes what a small team can try in a day. It doesn't change what must be true before customers use the result. This chapter explains what code generation does well, the information it needs, the defects to look for, and how to use a rapid prototype without mistaking it for a product. Chapter 51 places these activities in the whole lifecycle, chapter 55 covers debugging, error handling and documentation.

<!-- section: generation-capabilities | objectives: 5.2.1 -->
## What code generation can do

A model writes code the way it writes sentences: token by token, choosing a likely continuation (chapter 11). Code has strict patterns and many public examples, so the result is often good for common tasks.

| Capability | Example at work |
| --- | --- |
| Complete | The developer types the start of a line, the assistant proposes the rest |
| Generate from a description | "Write a function that adds working days to a date" |
| Translate | Turn an old script into the language that the team uses today |
| Explain | Say in plain words what a 300-line file does |
| Restructure | Split a long function without changing its behavior |
| Write a query | Turn "sales per region last month" into a database query |
| Produce repetitive code | Forms, format conversions, configuration skeletons |

The assistant may work at different scales: a line in the editor, a function in a chat, or a whole feature when an agent reads the files, edits them and runs the tests (domain 6 covers agents). The larger the scale, the more there is to check at once.

Some tasks suit generation better than others.

| Good fit | Needs much more care |
| --- | --- |
| Common problem, seen in many projects | Rule known only inside the company |
| Result easy to verify (a test, a visible screen) | Error hard to see (rounding, rights, dates across time zones) |
| Small, isolated piece | Change that touches many files or services |
| Popular, stable library | Very new, rare or internal library |

The last line has a simple cause: the model learned from data collected up to a date. It can know an older version of a library, or nothing at all about an internal one, and still answer with confidence.

<!-- section: context-for-code | objectives: 5.2.1 -->
## Give the generator what it can't guess

Take a clinic that wants to import appointments from a file. The first request is short: "Write code to import appointments." The answer runs, but it assumes that dates are written month first, that the file is always complete, and that a wrong line should stop everything. Nobody asked for that. The request was silent, so the model filled the gaps.

A better request states them:

```text
Task: a function that reads the appointment file and returns two lists,
      accepted lines and rejected lines with the reason.
Environment: Python 3.12, standard library only.
Input: CSV file, separator ";", columns patient_code;date;start_time
       date is day/month/year, for example 05/03/2027 is 5 March 2027
Rules: a line without a patient code is rejected, the import continues.
Existing code to follow: (the function that imports the list of doctors)
Before the code: list your assumptions and any missing information.
```

Each line removes one guess:

- **the environment and versions**, so that the code runs where it must run;
- **a sample of the input and the expected output**, more precise than a description;
- **the rules of the business**, including the unusual cases;
- **an example of the project's style**, which acts as a few-shot example (chapter 22);
- **a request for assumptions**, which makes some hidden choices visible.

Use an invented sample, never real patients. Connecting an assistant to the documentation and code of the company helps too: DORA describes it as moving from a generic assistant to a specialized expert. Check first that the tool is approved for that code (chapter 32).

Then iterate. Ask for a small piece, run it, return the exact error or the missing case, and ask for a correction. Three small verified steps are easier to control than one answer of 800 lines.

> **Exam tip.** If the code is valid but follows the wrong date format, library version or company rule, the first thing to improve is the information in the request. A more powerful model can't know an internal rule that nobody gave it.

<!-- section: generated-code-defects | objectives: 5.2.1 -->
## Defects to look for in generated code

Generated code usually looks clean: good names, comments, tidy layout. Appearance says nothing about correctness. The defects below are the ones to recognize.

| Defect | What you see | How to find it |
| --- | --- | --- |
| Invented package or function | A plausible name that doesn't exist, or isn't the intended one | Official documentation, approved package source |
| Outdated usage | A function removed or replaced in the version you use | Run it in the real version, read its documentation |
| Silent assumption | A format, a currency or a time zone that nobody specified | Compare with the requirement |
| Missing case | Works with the example, fails with an empty or duplicate value | Tests with unusual inputs |
| Unsafe handling of input | User text placed directly inside a database query | Security review, code analysis tool |
| Secret in the code | A password written in the file | Secret scan, secret store |

**Invented packages deserve special attention.** A package is a ready-made component that code installs from a public or internal source. Here is an answer from a coding assistant:

```text
User:      How can I read appointment files from the clinic software?
Assistant: Install the package "clinic-appointments-reader", then call
           read_file("appointments.dat"). It is the standard solution.
```

The name sounds right, and the assistant is sure of itself. Yet it may never have existed. Worse, researchers and OWASP describe attackers who register names that models tend to invent, and put malicious code behind them. A developer who trusts the suggestion then installs the attacker's code.

So two checks are needed, not one:

1. Does the package exist?
2. Is it the package you want: known publisher, documentation, history, link from the official project, approved by your company?

A successful installation answers only the first question. Asking the assistant "Are you sure?" answers neither, because the reply is generated in the same way as the first one.

**Unsafe input** is the other classic. An assistant builds a search query by joining the text typed by the user to the database command. It works in the demonstration. A malicious user types a piece of command instead of a name, and the database executes it. OWASP's advice is to use parameterized queries, where the value travels separately from the command. A model's answer that goes straight into a database or a system command is untrusted input too.

> **Exam trap.** "The code runs" and "the code is right" are two statements. Code that uses the wrong date format runs without an error message and books the wrong day.

<!-- section: accept-generated-code | objectives: 5.2.1 -->
## From suggestion to accepted code

A short routine catches most of these defects:

1. **Read it.** If nobody on the team can explain what it does, it isn't ready.
2. **Compare it with the need**, not with the assistant's description of it.
3. **Check every external name**: packages, functions, options.
4. **Run it with normal, limit and wrong inputs**, away from production data.
5. **Pass the usual gate**: automated analysis, human review, version control.

Keep each change small. DORA warns that reviewing machine-generated code can demand more attention per line than reviewing human-written code, and that large generated changes are harder to test and integrate.

Asking the assistant to explain its code helps understanding, but proves nothing: the explanation can describe what the code should do, not what it does.

<!-- section: rapid-prototyping | objectives: 5.2.2 -->
## Rapid prototyping: learn before you build

A **rapid prototype** is a quick, partial version made to answer a question. AI shortens the path from an idea to something that people can touch. From a paragraph of text, an assistant can produce a clickable screen, a small working application, a set of invented records, or three variants of the same page. A person who doesn't write code can show an idea instead of describing it.

The method has five steps:

1. **Write the question.** "Will reception staff find a free slot in under a minute with a calendar view?"
2. **Keep only what answers it.** No login, no reports, no real connection to other systems.
3. **Generate a first version** with invented data.
4. **Show it to real users**, note what they do, change it, show it again.
5. **Decide**: continue, change direction or stop.

Stopping is a good result. If the clinic learns in two days that reception staff prefer a list to a calendar, it has saved weeks of work.

Choose the form that fits the question:

| Question | Suitable prototype |
| --- | --- |
| Do users understand the screen? | Clickable screens with invented data, no logic behind |
| Can the two systems exchange data? | A small script without a screen, on test systems |
| Can a model sort our requests well enough? | One prompt tried on real examples, cleaned of personal data, with known answers |
| Which layout do users prefer? | Two or three variants shown to the same people |

An AI feature can thus be prototyped with a prompt alone, before any software exists. But three successful examples in a demonstration don't show that it works: a test set does (chapter 53).

> **Exam trap.** More features don't make a better prototype. If the stem gives one open question and a short deadline, choose the smallest version that answers it.

<!-- section: prototype-to-product | objectives: 5.2.2 -->
## A prototype isn't a product

The clinic's director sees the demonstration and says: "It works. Put it online on Monday." The mistake is easy to make, because an AI-generated version looks finished very early.

A Cisco design team describes the same gap in its [account of an internal project](https://blogs.cisco.com/cisco-devnet/design-to-code-ai-handoff-workflow). The generated interface worked from end to end, but "working" didn't mean "finished": some components weren't intuitive, and several flows needed cleaning.

| Subject | Prototype | Product |
| --- | --- | --- |
| Data | Invented, a few records | Real, protected, saved |
| Users | A few invited people | Everyone, with accounts and rights |
| Errors | The person restarts it | Handled, recorded, explained to the user |
| Security | Isolated from real systems | Reviewed and tested |
| Load | One user at a time | Measured with the expected number of users |
| Maintenance | None planned | An owner, documentation, tests |

Two paths are possible after a successful prototype:

- **Throw it away and rebuild.** Keep the lesson, the screens and the requirements, and write the product properly. This suits code that was written fast, with no tests and shortcuts everywhere.
- **Let it evolve.** Keep the code and add what is missing, one checked step at a time. This suits a prototype built from the start with the team's standards.

Either way, the missing items above are work to plan before the first real appointment.

> **Exam tip.** When a manager wants to publish a generated prototype that handles real customer data, the defensible answer names the missing controls. It neither refuses AI-generated code on principle nor trusts it because the demonstration went well.

<!-- section: key-points -->
## Key points

- Code generation is strong on common, small and easily verified tasks. It is weaker on internal rules, rare or recent libraries and changes across many files.
- State the environment, versions, input sample, rules and style. Ask for the assumptions.
- Clean code can hold an invented package, an outdated function, a silent assumption or an unsafe query.
- For a suggested package, check that it exists **and** that it is the intended one. An installation that succeeds proves only the first point.
- Asking the assistant to confirm its answer isn't a verification.
- A rapid prototype answers one question with the smallest possible version and invented data. Stopping early is a valid result.
- A demonstration that works lacks accounts, error handling, security, tests and an owner. Plan them before real users arrive.
