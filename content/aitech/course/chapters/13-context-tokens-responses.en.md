An assistant that worked well for ten minutes forgets the first instruction. Another stops in the middle of a table. A third gives a different answer each time. These are three different limits, with three different remedies: the context window, the output limit and the response settings. This chapter explains each of them and how to recognize the cause from the symptom.

<!-- section: context-window | objectives: 1.3.1 -->
## The context window: everything the model sees now

The **context window** is the largest quantity of text, [measured in tokens](https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work), that a model can consider at once. Each model has its own size.

The user's question is often the smallest part of it:

| Part of the window | Who puts it there |
| --- | --- |
| System prompt: role, rules, format | The application's author |
| Descriptions of the available tools | The application |
| Examples | The application's author or the user |
| History of the conversation | The application, which sends it again at each turn |
| Documents found by a search, files, tool results | The application (RAG, chapter 15; agents, chapter 62) |
| The question | The user |
| The answer being generated | The model |

Two lines surprise beginners. First, **the history**. Between two requests, the model itself remembers nothing: the application sends the earlier messages again, or a stored version of them, and this creates the impression of a memory. Second, **the answer**. In most language models, the generated text takes its place in the same window, because each new token is predicted from all the text before it.

The window isn't the knowledge of the model. The **training data** shaped the parameters long ago (chapter 11). The window holds what is supplied *now*, for this request.

| | Training data | Context window |
| --- | --- | --- |
| When | Before the model is released | At each request |
| Content | General patterns, until the cutoff | Your instructions, documents and messages |
| Lasts | Until another version of the model | As long as the application sends the content |
| To correct a fact | New training | Change the text supplied |

> **Exam trap.** "Choose a larger context window so that the model knows this year's events" confuses the two. A larger window only gives room. Somebody still has to put the information in it.

<!-- section: token-budget | objectives: 1.3.1 -->
## Counting: does it fit?

Two limits apply to a request:

- the **context window**, for the whole;
- the **output limit**, the largest number of tokens allowed for the answer. The application often sets it, and a model or a service can have its own maximum.

Take an assistant whose window is 16,000 tokens, input and output together:

```text
System prompt and rules          800
Conversation history           6,200
Three documents found          7,500
Question                         100
                              ------
Input                         14,600
Room left in the window        1,400   (16,000 - 14,600)
Output limit requested         2,000
Total needed                  16,600   -> 600 too many
```

The input alone fits. The request as a whole doesn't: there is room for an answer of 1,400 tokens, not 2,000. The team can lower the output limit, or remove at least 600 tokens from the input. Remove old history or a document that the question doesn't need, not the rules.

What happens when it doesn't fit depends on the system:

| Behavior | What you see |
| --- | --- |
| The service [refuses the request](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/) | An error, no answer |
| The application drops the oldest messages | An answer, but an early instruction is forgotten |
| The application summarizes the old messages | An answer, with some details lost |
| The output limit is lowered to the room left | An answer that can stop too early |

The silent cases are the dangerous ones. An error is visible. A forgotten rule isn't, until somebody notices that the assistant writes in the wrong language or offers a discount that it had been told to refuse.

> **Exam trap.** Raising the output limit doesn't help when the input already fills the window. It makes the request larger.

<!-- section: full-window | objectives: 1.3.1 -->
## Living with a limited window

When the content is too long, five techniques are available. The need decides:

| Technique | Good when | What you lose |
| --- | --- | --- |
| **Select** the useful passages (search, RAG) | The question concerns a few places in a large collection | An overview of everything |
| **Split** the document, treat each part, then combine | The whole text must be covered: summary of a long report | Links between distant parts |
| **Summarize** the older history | Long conversation, the main points are enough | Exact words and figures |
| **Keep only the last turns** | Each question is almost independent | Early facts and choices |
| **Choose a model with a larger window** | Everything must be compared in a single reading | Money and time; quality must be tested |

Put the permanent rules in a place that the application sends each time and never drops, normally the system prompt. Keep important facts, such as an order number, in a record outside the conversation, and insert them again when they are needed.

Here is a trace to read. The assistant keeps only the last six messages:

```text
Message 1  User: I am allergic to nuts. Remember it for all the menus.
Message 2  Assistant: Noted.
...
Message 9  User: Suggest a dessert for Friday.
Message 10 Assistant: A hazelnut cake with...
```

The model isn't ignoring the rule. For message 10, the application supplied messages 4 to 9, so the model never saw the allergy. Storing the allergy in a profile that accompanies each request solves the problem.

**A longer context isn't always better.** Researchers measured that models use information best [at the beginning or at the end](https://arxiv.org/abs/2307.03172) of a long input, and often less well in the middle. A clause hidden among 200 pages can be missed even though all the pages fit. More text also means more cost and time (chapter 54). Give only what the task needs.

> **Exam trap.** "The document fits in the window, so the model will take every line into account" is false. Fitting is a condition, not a guarantee.

<!-- section: cut-answers | objectives: 1.3.2 -->
## Response length: why an answer stops

**Response management** is used here for the choices that shape the answer: its length, its variation, its format, its display and its checks.

The generation stops for one of several reasons. Many services report it with the answer:

- **The model has finished.** It produced its end signal.
- **A stop sequence appeared.** The application defined a text that ends the generation.
- **The output limit is reached.** The answer is [cut at this point](https://docs.nvidia.com/nim/large-language-models/troubleshooting/requests), even in the middle of a word or a table.

```text
Request:  "List the 40 sites with their address and contact."   Output limit: 500 tokens
Answer:   1. Lyon, 12 rue des Forges, contact: ...
          ...
          17. Porto, Rua da
Tokens generated: 500        Stop reason: output limit
```

The beginning is good, the end is missing, and the number of tokens equals the limit. The cause isn't the size of the input. The remedies are a higher output limit, a shorter format, or several requests (sites 1 to 20, then 21 to 40).

The output limit is a **ceiling, not a target**. To get a short answer, ask for it: "three sentences", "at most five lines, one per risk". Then keep the limit a little above the need, as a protection against an endless answer.

Some models write reasoning steps before the visible answer. These steps are tokens too, and in some services they count in the same limit. An empty or very short answer can then mean that the reasoning used the whole allowance.

> **Exam tip.** Compare the end of the answer with the stop reason. Cut in mid-sentence: output limit. Complete but ignoring an early instruction: look at what was left in the context.

<!-- section: variation | objectives: 1.3.2 -->
## Temperature: steadier or more varied

At each step, the model has a list of probable tokens (chapter 11). **Temperature** changes how it chooses:

| Setting | Effect | Good for |
| --- | --- | --- |
| **Low** | The most probable tokens almost always win: steady, sometimes repetitive | Extraction, classification, answers from a document, code |
| **High** | Less probable tokens get a chance: varied, more surprising, sometimes incoherent | Ideas, slogans, variants of a text |

Another common setting, **top-p**, limits the choice to the smallest group of tokens whose probabilities add up to a given share, for example 90 %. Change one setting at a time, or you won't know which one produced the effect.

Two limits of these settings decide questions:

- **Low temperature isn't truth.** If the model has a wrong idea of the opening hours, it repeats the same wrong hours at each request.
- **Even the lowest setting doesn't promise identical texts.** A temperature of 0 is often [described as deterministic](https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work), but tests of models set that way [still found variations](https://arxiv.org/abs/2408.04667) from one run to another. A process that must give exactly the same result each time needs a fixed rule or a stored answer.

> **Exam trap.** A team sees invented references and lowers the temperature. The references become the same at each request, and they are still invented.

<!-- section: format-display-checks | objectives: 1.3.2 -->
## Format, display and checks

**Format.** If a person reads the answer, ask for headings, a table or a tone. If a program reads it, give the exact fields, their types and an example, and use the structured output function of the service if there is one. Then the program checks the result before it uses it:

```json
{ "invoice": "F-2041", "amount": 1250.00, "currency": "EUR", "due_date": "2027-02-31" }
```

This record has the right fields and the right syntax. The date doesn't exist. The amount could also be wrong while looking perfect. A **valid format isn't correct content**: check the syntax, then the plausible values, then compare with the source when the consequence is serious. An answer that was cut by the output limit is usually not even valid JSON, because the last brace is missing.

**Display.** With **streaming**, the text appears as it is generated. The reader sees the first words sooner; the total time stays about the same. There is a price: words already displayed can't be checked first. If each answer must pass a filter or a validation, wait for the complete text, or check it by blocks before showing it.

**When the answer isn't good.** Prepare the reaction in the application: ask again with the error explained, limit the number of attempts, then hand over to a person or give a clear message.

To finish, a diagnostic table:

| Symptom | Likely cause | First action |
| --- | --- | --- |
| Stops in the middle, stop reason "output limit" | Output limit too low | Raise it, shorten the format or split the request |
| Error before any answer, very long input | Context window exceeded | Reduce or select the input |
| Forgets a rule given long ago | Message dropped from the context | Put the rule in the system prompt |
| Misses one clause of a long file | Too much text around it | Supply the relevant passage only |
| Different category for the same ticket each time | High temperature or vague categories | Lower the temperature, define the categories |
| Same wrong fact every time | Missing or wrong information | Supply the source |
| The program can't read the answer | Format not defined, or answer cut | Give the schema, check the stop reason, validate |

<!-- section: key-points -->
## Key points

- The context window holds the instructions, history, documents and question, and in most language models the answer too.
- The window is what the model sees now; the training data is what shaped it before.
- Add the input and the requested output, then compare the total with the window.
- Too much content can cause an error, or silently remove an old instruction.
- Fitting in the window doesn't guarantee good use: the middle of a long input is often used less well.
- An answer cut in mid-sentence points to the output limit, which is a ceiling and not a target.
- Low temperature gives steadier answers, not truer ones, and not always identical ones.
- Validate the format and the content; a clean record can contain a false value.
