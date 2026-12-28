A prompt is the request you make to Copilot: a question, a task, or a comment above an empty function. Exam questions show a weak prompt and a disappointing answer, then ask what to add, what to attach or how to split the work.

<!-- section: prompt-parts | objectives: 4.1.1 -->
## The parts of a prompt

| Part | Question it answers | Example |
| --- | --- | --- |
| **Goal** | What do you want? | "Write a function that validates a booking period" |
| **Context** | In what situation, with which code? | "It is called by the reservation form in `booking.ts`" |
| **Constraints** | Which rules and limits apply? | "No new dependency; dates in ISO 8601; 30 nights at most" |
| **Examples** | What does a good result look like? | "From 2027-03-01 to 2027-03-04 returns `{ valid: true, nights: 3 }`" |
| **Expected format** | In which form should the answer come? | "Return only the TypeScript function, with JSDoc comments" |

Put together:

```text
Write a TypeScript function that validates a booking period.

Context: it is called by the reservation form in booking.ts.
Requirements:
- take two ISO 8601 dates, start and end
- reject an end date that is not after the start date
- reject a stay of more than 30 nights
- do not add a dependency

Example: 2027-03-01 to 2027-03-04 returns { valid: true, nights: 3 }

Return only the function, with JSDoc comments.
```

The order matters. GitHub's advice is to start with the general goal, then list the specific requirements, the most important first: Copilot gives extra weight to what stands at the **beginning and the end** of a prompt. A requirement buried in the middle of a long paragraph is the one that gets lost.

Not every prompt needs the five parts. A simple, common task works with a goal alone. Add a part when its absence leaves a decision to chance:

| The answer... | Missing part |
| --- | --- |
| solves another problem | Goal |
| uses functions or types that don't exist in your project | Context |
| adds a library you can't use, or ignores a business rule | Constraints |
| handles the usual case, not your particular format | Examples |
| is correct but comes as a long essay when you wanted JSON | Expected format |

State requirements directly. "Return the result as JSON" works better than "Remember that you should always return JSON".

> **Exam tip.** In a question that compares prompts, count the decisions left open. The best one names the language, the inputs, the outputs and the limits. The longest isn't always the best.

For an inline suggestion, the same parts exist in another form: the comment gives the goal, the signature gives the format, the types and the imports give the constraints, the surrounding code gives the context.

```text
// Parse a semicolon-separated price list. Skip the header line.
// Prices use a comma as decimal separator: "12,50" becomes 12.5
// Throw an Error that contains the line number if a price is invalid.
function parsePriceList(csv: string): PriceLine[] {
```

<!-- section: context-sources | objectives: 4.1.2 -->
## Which context Copilot uses, and how to influence it

Copilot doesn't read everything. What it considers depends on where you work:

| Surface | Considered without a request | How to add or steer |
| --- | --- | --- |
| Inline suggestions | Code around the cursor, current file, open files | Open relevant files, close the others; write imports and comments first. In VS Code, custom instructions don't apply to these suggestions |
| Chat in the IDE | Open file or selection, conversation history, repository instructions | Select code; attach files or folders; `#` to reference an item |
| Copilot Chat on GitHub | The page, repository or conversation you are in | `@` to attach files, issues, pull requests, repositories |
| GitHub Copilot CLI | The working directory, instructions, session history | `@path` for a file, `#number` for an issue or a pull request |
| Copilot cloud agent | The repository, its base branch and instructions, the text of the task | Describe the objective, the acceptance criteria and the relevant files; add screenshots or mockups |

What to choose:

| Need | Best way |
| --- | --- |
| Ask about 15 lines of a long file | Select these lines before asking |
| Make generated code follow an existing service | Attach that service as a model |
| Complete code with the types of another file | Open that file in a tab |
| Refer to an error | Paste the message and the stack trace |
| Reproduce a layout | Attach an image, with a model that accepts images |
| Give the same rules to every request | Custom instructions, not a paragraph copied each time |
| Ask where something is handled in a large repository | Ask by meaning: the indexed code is searched for relevant sections |

Symbols vary. In the IDE, `#` generally designates **context** (`#file`, `#selection`), and `/` a **ready-made task** (`/explain`, `/fix`, `/tests`). `@` addresses a chat participant such as `@terminal` in VS Code, but attaches a file in the CLI and an item in Copilot Chat on GitHub. In VS Code, participants belong to an older way of running chat that is being withdrawn: learn what they do, but in new sessions describe the need or attach the item.

> **Exam trap.** Opening a file influences **inline suggestions**; it doesn't guarantee that chat or an agent will use it. When an answer must rely on a file, attach it explicitly. Conversely, an index helps to **find** code, but doesn't put the whole repository into each request.

Check what was used. In supported IDEs, a chat answer lists its **references**: if the file you had in mind isn't there, attach it and ask again rather than rewording the question.

More context isn't always better. Unrelated files dilute the request and take up room in the context window; five relevant files beat fifty. Files that generate noise (build output, logs) should be left out of searches with the exclusion settings of the editor. Data that must not be sent requires content exclusion, and a file with secrets should never be attached.

The quality of the existing code is context too. Descriptive names, small functions, comments and consistent patterns give Copilot something good to imitate.

<!-- section: zero-few-shot | objectives: 4.1.3 -->
## Zero-shot, one-shot and few-shot prompting

A *shot* is an example of the expected result, supplied in the prompt.

| Technique | Examples given | Suitable for | Drawback |
| --- | --- | --- | --- |
| **Zero-shot** | None | Common tasks the model has seen many times: convert a temperature, sort a list | You accept the usual form of the answer |
| **One-shot** | One | Imitating one pattern: a second function in the style of the first | One example may be copied too literally |
| **Few-shot** | Several | A particular format, business rules, classification, edge cases | Longer prompt; the examples have to be right |

Zero-shot:

```text
Write a Python function that converts Celsius to Fahrenheit.
```

Few-shot, for a rule that only your company knows:

```text
Write a Python function that builds a warehouse label from a product.

Examples:
("Oak table", 3, "north")   -> "N-OAKTAB-003"
("Lamp", 12, "south")       -> "S-LAM-012"
("Steel shelf", 140, None)  -> "X-STESHE-140"
```

The third line does the most work: it shows a missing region and a number that needs no zeros. Without it, Copilot would have had to guess.

Good examples are:

- **correct**: an error in an example is faithfully reproduced;
- **varied**: a usual case, a limit, an invalid or empty input;
- **consistent** in their format, so that the pattern is visible;
- **few**: stop when the pattern is clear, since each example uses context;
- **fictitious**: never real customer data.

Examples don't have to be written as pairs. Input data, an existing implementation or **unit tests** play the same role. You can first ask for the tests, check them, then ask for the function that satisfies them. An existing file attached as a model is an example too.

> **Exam trap.** Few-shot prompting doesn't train the model. The examples act only as long as they are in the context; in a new conversation, you must supply them again or store them in instructions or a prompt file. And the number of *examples* counts, not the number of requirements: a zero-shot prompt can contain ten precise rules.

To choose: try without an example when the task is common. If the logic is right but the *form* is wrong, add an example. If special cases are wrong, add an example for each.

<!-- section: improve-weak-prompts | objectives: 4.1.4 -->
## Improving a weak prompt

| Fault | Weak prompt | Better prompt |
| --- | --- | --- |
| Vague | "Fix this file." | "In `auth.ts`, return 401 when the token has expired. Keep the other error messages. Run the authentication tests." |
| Ambiguous word | "What does this do?" | "What does the `createUser` function do?" |
| Several tasks at once | "Create the shop with payment and tests." | One prompt for each step: data model, cart, payment, then tests |
| No criterion | "Make it better." | "Reduce the nesting of this function; keep its signature and its results." |
| Unspecified library | "Add a date picker." | "Add a date picker with the component library already imported at the top of this file." |

**Be specific.** Name the language, the framework, the inputs, the outputs and the error cases.

**Remove ambiguity.** *This*, *it*, *the code above* can designate the selection, the file or the last answer. Name the element. If a library is uncommon, say in one sentence what it does.

**Split the task.** A large request leaves many decisions to Copilot and gives a result that is hard to check. Ask for small functions, verify each one, then ask for the function that uses them. For a change over several files, ask for a plan first, correct it, then have it implemented.

**Iterate.** A first answer that misses the target is information:

1. Compare the answer with the need: what exactly is wrong?
2. Add the missing part (constraint, file, example) and ask again.
3. If an attempt pollutes the conversation, remove it or start again with the improved prompt.
4. After two or three corrections without progress, narrow the task, start a new conversation or write the core yourself.

With inline suggestions, delete the suggestion, enrich the comment and trigger it again, or look at the other suggestions offered. In chat, refer to the previous answer: "Keep this structure, but read the file line by line instead of loading it."

You can also reverse the roles: "Ask me the questions you need before you write the code" brings out the requirements you forgot.

> **Exam trap.** Sending the same prompt again can give a different answer, because generation is probabilistic, but it doesn't correct the cause. When the options include "submit the same prompt again" and "add the expected output and the constraint", choose the second.

A better prompt doesn't replace the review: the answer is still to be read, compiled and tested.

<!-- section: key-points -->
## Key points

- Goal, context, constraints, examples, expected format: add the part whose absence explains the bad answer.
- General goal first, then precise requirements, the most important at the beginning.
- Inline suggestions rely on open files; in chat, select or attach what must be used, then check the references.
- Zero-shot for common tasks, few-shot for particular formats, rules and edge cases. Examples guide; they don't train.
- Unit tests are excellent examples.
- Be specific, name things, split, iterate. Repeating an identical prompt isn't iterating.
