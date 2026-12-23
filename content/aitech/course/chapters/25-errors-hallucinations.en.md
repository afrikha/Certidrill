A technician asks an assistant how long the warranty of a switch lasts. The answer comes at once: "Five years, as stated in section 4.2 of the contract." The contract has no section 4.2, and the warranty is three years. Nothing in the tone of the answer shows a problem. This chapter explains where such errors come from, how to detect them, and which mitigation fits which cause. None of them brings the risk to zero.

<!-- section: why-errors | objectives: 2.4.2 -->
## Why a model states false things with confidence

A **hallucination** is false content presented with confidence. NIST uses the word *confabulation* for the same phenomenon. It includes invented facts, and also answers that contradict the text supplied or an earlier part of the same answer.

It isn't a rare breakdown. A language model produces a **likely** continuation of the text (chapter 11). A likely sentence is often true, but the model has no built-in step that compares it with reality. Research adds a second reason: training and evaluation methods often reward a guess more than "I don't know".

The risk is higher when:

- the question is about a rare, local or recent subject: your contract, yesterday's change, a small supplier;
- the prompt demands an answer: "Give me five court decisions on this point", when there may be only two;
- the question contains a false assumption: "Why did version 7 remove this command?", when it didn't;
- the answer is long and open, in a field that requires expert knowledge;
- the context is incomplete, old or contradictory.

A hallucination is not a lie: the model has no intention to deceive. The person who uses or publishes the answer remains responsible for it (chapter 31).

<!-- section: types-of-errors | objectives: 2.4.2 -->
## Name the error before you correct it

Not every wrong answer is a hallucination, and the remedy depends on the cause.

| What you see | Name of the error | Probable cause |
| --- | --- | --- |
| A law, a person, a software package or a contract section that doesn't exist | Invented fact or source | No information, and no permission to say so |
| "Three years" in the document, "five years" in the answer | Contradiction with the source | The model didn't follow the text supplied |
| A price that was right last year | Outdated information | Knowledge cutoff, or old document retrieved |
| A summary that forgets "except on public holidays" | Omission | Length limit too short, exceptions not requested |
| A wrong total, a wrong number of days | Calculation error | Text generation used in place of a calculation |
| An answer about the wrong product | Ambiguous question | Two products with a similar name, none specified |
| A recommendation that nobody asked for, copied from a web page | Injected instruction | Attack (chapter 23), not a hallucination |

**Omissions** are the hardest to see, because every sentence of the answer is true. To find one, you must read the source, or ask for a list with mandatory fields: dates, amounts, conditions, exceptions.

<!-- section: false-reassurance | objectives: 2.4.2 -->
## What does not prove that an answer is right

Many teams check the wrong thing.

| Reassuring sign | Why it isn't a proof |
| --- | --- |
| The tone is sure, the text is well written | Style and truth are independent |
| The answer gives a reference | The reference can be invented, or can exist and say something else |
| The answer shows its reasoning | Correct-looking steps can lead to a false result, and can be written for a false result |
| The model says "yes, I am sure" | It is another generated sentence |
| The answer is the same the second time | The same mistake can be repeated |
| The temperature is 0 | Low temperature gives steadier answers, not truer ones (chapter 13) |
| The JSON is valid | The format is right, the values may be false |

Asking the model to check itself deserves a detail. Research on reasoning tasks showed that models have difficulty correcting themselves **without outside information**. Sometimes they replace a right answer with a wrong one. The result is different when the check brings something new: the source text, the result of a test, a calculation.

> **Exam trap.** "Ask the assistant whether its answer is correct" is the classic wrong option. The verification must come from **outside** the answer: the document, the system, a calculation, a competent person.

<!-- section: prompt-mitigations | objectives: 2.4.2 -->
## Reduce errors in the prompt

The cheapest measures are in the request itself.

```text
Before   How long is the warranty on our switches?

After    Use only the CONTRACT below.
         Question: how long is the warranty on switches?
         Answer with: 1) the duration, 2) the exact sentence
         of the contract that proves it.
         If the contract doesn't say it, answer "Not found in
         the contract".
         [CONTRACT] ... [END]
```

Four techniques are combined here:

- **Supply the source.** The model no longer has to rely on what it retained from training.
- **Allow it to not know.** "Not found" becomes an acceptable answer, so a guess isn't the only way to respond.
- **Ask for the exact passage.** A person or a program can search for this sentence in the contract. If it isn't there, the answer is rejected.
- **Ask one precise question.** Product, date and country are named, and nothing false is assumed.

For a long task, split it (chapter 22), and check the extracted facts before the drafting starts.

These measures reduce errors, they don't remove them. The model can still misread the contract, or quote the right sentence and draw a wrong conclusion. It can also say "Not found" when the information is there. That is why the quotation must be **checked**, not only requested.

<!-- section: grounding | objectives: 2.4.2 -->
## Ground the answer in documents, and know the limits

Linking an answer to a reliable source is called **grounding**. When there are too many documents to paste, Retrieval Augmented Generation finds the useful passages and puts them in the prompt (chapter 15). The model isn't retrained: it receives better material.

RAG helps when the errors come from missing, recent or internal information. It leaves other causes in place:

| What happens with RAG | Where the fault is | What to correct |
| --- | --- | --- |
| The passages found don't contain the answer | Retrieval | Search, splitting of the documents (chapter 16) |
| The right passage is found, but it is out of date | Content | Update or remove the document |
| The right passage is there, and the answer contradicts it | Generation | Instructions, exact quotation, consistency check |
| Nothing is found, and the model answers anyway | Instructions | A "not found" rule, checked by the application |

To diagnose, read the **retrieved passages** first, then the answer.

```text
Question   Can I return an opened product?
Retrieved  "Returns are accepted within 30 days if the product is
           unopened. Opened products can be exchanged only."
Answer     Yes, you can return an opened product within 30 days.
```

The search did its work: the passage contains the rule. The answer contradicts it. Adding documents to the knowledge base would change nothing. A consistency check, which compares each statement of the answer with the passage before it is shown, addresses this fault.

> **Exam trap.** "We use RAG with our own documents, so the answers are true and no longer need checking" is false. RAG reduces hallucinations. It doesn't make the model truthful, and it doesn't correct a wrong document.

<!-- section: verification | objectives: 2.4.2 -->
## Verify according to the risk

Checking everything by hand takes back the time saved. Checking nothing lets errors through. The amount of verification depends on the **harm** that an error would cause, and on whether it can be undone.

| Use | Reasonable verification |
| --- | --- |
| Ideas for the title of an internal event | Reading by the author |
| Summary of a meeting for the participants | Comparison with the notes: decisions, dates, names |
| Public answer on a refund rule | Consistency check with the rule, "not found" sent to a person, samples reviewed each week |
| Commands for a production router | Official documentation, test environment, approval by an engineer |
| Medical or legal information | Validation by a qualified person before any use |

Choose the check that suits the content:

- **Facts and references:** open the source. Check that it exists **and** that it says what the answer claims.
- **Figures:** let a spreadsheet or a program calculate, with the inputs checked by a person.
- **Code and commands:** compare with the documentation, run in a test environment. Check that a suggested package exists and comes from the expected publisher: attackers register names that models invent (chapter 52).
- **States:** "the backup is finished" is a claim. Read the log of the backup system.

One method uses the model several times. **Self-consistency** asks the same question several times, lets the answers vary, and keeps the most frequent result. It improved results on calculation and common-sense tests, at the price of several calls. Disagreement is a good alarm. Agreement is only a clue: if a wrong document is in the prompt, all the answers can be wrong together.

Separate the claim from the action: the model proposes, a check confirms, and only then does the system act. If a wording must never change, such as a legal notice, let the model choose the number of an approved text, and let the application display that text. When a person reviews, show the source next to the answer. A reviewer who sees only a fluent text tends to accept it.

<!-- section: choose-and-measure | objectives: 2.4.2 -->
## Choose the mitigation, then measure it

| Cause found | First mitigation | What wouldn't solve it |
| --- | --- | --- |
| The model doesn't know an internal rule | Put the rule in the prompt, or use RAG | Lower the temperature |
| The rule changes every week | RAG with documents kept up to date | Few-shot examples with last month's rule |
| Invented references | Exact quotation, then an automatic search in the source | Ask for a more serious tone |
| Wrong totals | Calculation by a program | Add documents |
| Forgotten exceptions | Mandatory "Exceptions" field, compared with the source | A shorter summary |

Then measure. A team has a person review the answers to the same 80 questions:

```text
Of 80 answers                     before     with source and
                                             "not found" rule
false or unsupported              16  20%    4   5%
"not found", but it was there      0   0%    6   7.5%
correct                           64  80%    70  87.5%
```

False answers fall from 16 to 4, but 4 remain, and 6 customers don't get an answer that was in the document. For a refund rule, this exchange is good: a "not found" goes to a person, a false promise costs money. The next work is on the 6 and on the 4, with the passages in hand. Keep the test set, and run it again when the prompt, the documents or the model change (chapter 53).

> **Exam tip.** Look for the cause in the exhibit first: missing information, passage ignored, calculation, omission. The right answer acts on that cause and keeps a check. A bigger model or a longer context, with no link to the cause, is a distractor.

<!-- section: key-points -->
## Key points

- A hallucination is false content stated with confidence. It comes from the way a model generates likely text.
- Tone, references, visible reasoning, repeated answers and low temperature don't prove that an answer is true.
- Give the source, allow "not found", ask for the exact passage, and check that passage.
- RAG supplies missing or recent facts. It doesn't correct a bad document, and the model can still contradict the passage.
- Let a program calculate, open the references, test the code, read the system logs.
- Match the verification with the harm, and require a qualified person when it is high.
- Measure before and after, false answers and useless "not found" answers alike.
