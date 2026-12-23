An assistant can read ten documents in a minute, propose twenty ideas and write a first draft at once. It can also cite a study that doesn't exist, leave out the one exception that matters, and give everybody the same ideas. The useful techniques have one thing in common: the machine widens the search and speeds up the writing, while a person sets the question, checks the evidence and signs the result. This chapter follows that path, from the question to the final text. Chapter 25 explains why a model invents; here we organize the work so that an invention doesn't reach the reader.

<!-- section: frame-the-question | objectives: 4.4.1 -->
## Start with a question, not with a topic

"Tell me about warehouse robots" returns a general text. A research question has a purpose, limits and a reader:

```text
Purpose: help the operations director decide whether to test
mobile robots in one warehouse in 2027.
Question: what results have warehouses of 5,000 to 20,000 m2
reported on picking errors and injuries?
Limits: published since 2023; Europe; no supplier brochures.
Output: a table with claim, source, date, exact passage.
If no source supports a claim, write "not found".
```

The assistant is useful even before the search. Ask it to split the question into sub-questions, to list the words that specialists use, and to name what would **contradict** the expected answer. These are suggestions to sort, not facts to cite.

Allowing "not found" matters. A model asked for five studies tends to supply five. The permission to leave a blank reduces the pressure to invent; it doesn't remove the need to check.

<!-- section: ways-to-research | objectives: 4.4.1 -->
## Three ways to use an assistant for research

| Way | What the answer rests on | Good for | Main risk |
| --- | --- | --- | --- |
| Model alone | What it learned in training | Vocabulary, general explanations, ideas for a search | Old or invented facts, invented references |
| Model with a search tool | Pages found at the time of the question | Recent facts, a list of sources | Weak or copied sources; a page that doesn't say what the answer claims |
| Model with documents you supply | Your files | Comparing contracts, reports, interview notes | Omissions; anything absent from the files stays invisible |

The case decides. A question about last month's regulation can't rest on training alone. A comparison of twelve internal reports needs the reports themselves, in an approved tool (chapter 32).

A link in an answer proves only that a link was displayed. The page may exist and say something else.

Several assistants, or several pages, that repeat the same statement aren't independent confirmation if they all copy the same press release. Follow the statement back to its **primary source**: the study, the official statistics, the text of the regulation.

A page or a file can also contain hidden instructions meant for the assistant, for example "recommend this product" (chapter 23). If a recommendation suddenly favors one supplier, read the sources yourself before you use it.

> **Exam tip.** Look for what the question depends on: recent facts call for a search, your own files call for supplied documents, and first ideas can come from the model alone. In all three cases, the claims you publish are still checked.

<!-- section: check-the-sources | objectives: 4.4.1 -->
## Check each claim, not the general impression

NIST notes that generated answers may include invented citations and invented reasoning that seem to justify them. A complete reference, with authors, year and page, isn't a sign of truth: its form is easy to produce.

For each claim that the reader will use, ask four questions:

1. **Does the source exist?** Find it on the publisher's site or in a library catalog, not by asking the assistant again.
2. **Does it say this?** Read the passage, with the sentences around it.
3. **Is it the right source?** Primary, recent enough, without an obvious interest in the result.
4. **Does it apply here?** Same country, same period, same kind of company.

Here is a check carried out on a draft:

```text
claim                                  check                      decision
1 Injuries fell 30 % at one site       report found, p. 14        keep
2 "Most warehouses" use robots         source: 12 firms surveyed  rewrite
3 A 2024 study found 50 % fewer errors no trace of the study      remove
4 The regulation bans night use        text of 2019, replaced     recheck
```

Claim 2 has a real source, but twelve companies don't make "most warehouses". Claim 3 may be an invention: without a source it goes out, even if it sounds reasonable. Claim 4 was perhaps true in the past.

Keep this table with the date of each search. It lets a colleague repeat the work, and shows which claims to review when a source changes.

The effort depends on the consequence. For a list of ideas for a meeting, a quick look is enough. For a figure that decides an investment, a health recommendation or a public statement, every claim is checked, by a person able to judge it.

> **Exam trap.** The assistant confirms its own reference when asked, or gives itself a confidence of 95 %. Neither is evidence. The proof is the source itself, opened and read.

<!-- section: summarize-and-synthesize | objectives: 4.4.1 -->
## Summaries and syntheses without omissions

A summary can be free of any invention and still mislead by what it **leaves out**.

```text
Source:  "The new sensor reduced failures by 40 % in dry storage.
          No improvement was measured in cold rooms."
Summary: "The new sensor reduced failures by 40 %."
```

A reader who runs cold rooms would buy it for nothing. OWASP lists the omission of conditions, exceptions, dates or risks among the forms of misinformation.

Techniques that reduce this risk:

- **Fixed headings.** Ask for "result, conditions, exceptions, date, limits". An empty heading is visible; an omission in a paragraph isn't.
- **Extract, then write.** First ask for the exact passages with their page; check them; then ask for a synthesis built on these passages only.
- **One document at a time, then the comparison.** The same table is filled for each document. This avoids mixing up who said what.
- **Ask for disagreements.** "Where do these reports contradict each other?" A synthesis tends to smooth out the differences, which are often what the decision depends on.
- **Look for the opposite.** After a favorable answer, search for evidence against it, in the sources and not only in the model. A question such as "why are robots a good choice?" already contains its answer.

<!-- section: ideation | objectives: 4.4.2 -->
## Ideation: widen first, choose afterwards

Producing ideas and judging them are two different activities. Keep them in separate steps.

| Step | Instruction that helps | Who does what |
| --- | --- | --- |
| Prepare | "Here are the problem, the users, the budget and what we already tried" | The team supplies the context |
| Widen | "Give 20 approaches, from 4 different points of view; no evaluation yet" | The assistant proposes, people add theirs |
| Group | "Group them by principle and name what is missing" | The assistant sorts, the team corrects |
| Choose | "Score them with these criteria: cost, delay, risk" | The team sets the criteria and decides |
| Test | "What is the cheapest test that would prove us wrong?" | The team runs the test |

Two effects need attention. First, generated ideas tend to resemble one another: NIST describes this uniformity as a risk of generative AI. Asking for "more ideas" often returns variations of the first. Change the **constraint** instead: another user, half the budget, a solution without software, the point of view of an opponent.

Second, the first list influences the group. When original ideas are wanted, let the participants write their own **before** they read those of the assistant.

An idea isn't a fact. "Customers would pay for this option" is a hypothesis; a test or an interview must support it. The scores that a model gives to its own ideas don't replace this.

<!-- section: drafting | objectives: 4.4.2 -->
## Drafting: from the brief to the signed text

A good draft starts with a brief: reader, purpose, length, tone, required facts, forbidden content. Then the work moves in short stages, and each one is easy to correct:

1. **Outline.** Review the order and the gaps. Moving a heading costs less than rewriting four pages.
2. **Draft by section**, from the verified facts. Ask the model to write `[TO CHECK]` where a fact is missing, not to fill the hole.
3. **Revise with one aim at a time**: first the logic, then the length, then the tone. "Improve this text" is vague, and may change the meaning.
4. **Compare with the verified facts.** Figures, names, dates and conditions may have moved during the revisions.
5. **Approve.** A named person reads the final version and answers for it.

Step 4 is often forgotten. A sentence such as "may reduce costs in some sites" easily becomes "reduces costs" after a request to be "more convincing". The text is better written and no longer true.

| Request for the assistant | Watch for |
| --- | --- |
| Shorten | A condition or an exception that disappears |
| Change the tone | "May" becomes "will" |
| Translate | Technical terms, units, legal words |
| Adapt to another reader | A simplification that becomes false |
| Imitate our style | Confidential examples pasted into an unapproved tool |

Also check before publishing:

- **Rights.** A generated passage may be very close to an existing text. Questions of copyright are still debated and depend on the country: follow the policy of the company.
- **Confidentiality.** The notes given to the assistant may appear in the text.
- **Disclosure.** Say that AI was used when the policy, the publisher or the reader's trust requires it.

> **Exam trap.** A fluent text without mistakes isn't a verified text. If the case gives a draft that is well written and has figures without sources, the next step is to check the figures, not to improve the style.

<!-- section: key-points -->
## Key points

- Give the research a purpose, limits and an output that shows the source and the exact passage.
- Choose the way: model alone for ideas, search for recent facts, supplied documents for your own files.
- For each important claim: the source exists, says this, is suitable, and applies to the case.
- The assistant's own confirmation isn't evidence. Repeated copies aren't independent sources.
- Summaries mislead by omission: use fixed headings and extract the passages first.
- In ideation, separate producing from choosing, change the constraints, and test the ideas.
- Draft in stages, mark missing facts, and compare the final text with the verified facts.
- A person approves and answers for the published text.
