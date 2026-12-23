A language model knows what was in its training data, and nothing of your internal procedures or of what changed last week. **Retrieval Augmented Generation (RAG)** looks up relevant passages in your own documents and gives them to the model with the question. This chapter follows the chain step by step, compares it with fine-tuning and other options, and shows how to find which step failed. Chapter 16 details embeddings and vector databases.

<!-- section: rag-idea | objectives: 1.5.1 -->
## The idea: an open-book answer

Without RAG, a model answers from memory, like a candidate without notes. With RAG, it answers with the right page in front of it. The name gives the order:

- **Retrieval**: find the passages related to the question in a **knowledge base** (the set of documents the system may use).
- **Augmented**: add these passages to the prompt.
- **Generation**: the model writes the answer from them.

Take a hospital group whose staff ask about travel expenses. The rules changed in March. A general model never saw them, and may produce a plausible but invented amount. With RAG, the system finds the current rule and the model reformulates it, with the name of the document.

RAG brings four things:

| Benefit | Why |
| --- | --- |
| Private knowledge | The model receives internal documents that were not in its training data |
| Current knowledge | Updating a document and its index is enough; the model isn't retrained |
| Sources | The answer can cite the passages used, so a person can check |
| Limited context | Only the useful passages are sent, not the whole document base |

One point is essential: **the model itself doesn't change**. Its weights stay the same, and it keeps nothing of the passages for the next request. If the document is not retrieved next time, the model no longer has it.

> **Exam trap.** "RAG trains the model on our documents" is false. RAG places text in the context of one request. Training or fine-tuning changes the weights.

<!-- section: ingestion | objectives: 1.5.1 -->
## Phase 1: preparing the documents

This phase takes place before any question, and again each time the documents change. It is often called **ingestion** or indexing.

1. **Collect** the documents: choose the sources, remove obsolete versions and duplicates, note the owner.
2. **Extract the text**: from PDF files, web pages, presentations. A badly read table or an unread scan is lost for every step that follows.
3. **Split into chunks**: short passages that can be retrieved separately (chapter 16 discusses their size).
4. **Add metadata**: title, date, version, language, department, access rights. Metadata serve to filter and to cite.
5. **Compute the embeddings**: each chunk becomes a list of numbers that represents its meaning.
6. **Store** the chunks, embeddings and metadata in an **index**, often a vector database.

```text
Source file : travel-policy-v7.pdf, section 3.2
Chunk text  : "Hotel nights are refunded up to 140 per night,
               breakfast included, on presentation of the invoice."
Metadata    : version 7 | valid from 1 March | audience: all staff
Embedding   : [0.021, -0.317, 0.094, ... ]
```

The documents matter as much as the model. If the base holds versions 6 and 7 of a policy and nothing marks the first as obsolete, the system may retrieve either.

<!-- section: query-time | objectives: 1.5.1 -->
## Phase 2: answering a question

This phase runs at each question.

1. **Receive the question.** Some systems rewrite it, for example to replace "and for Spain?" by a complete question.
2. **Compute the embedding of the question**, with the same embedding model as the documents.
3. **Search** the index for the closest chunks, with filters on the metadata and on the user's rights.
4. **Rank** the results and keep the best few.
5. **Build the prompt**: instructions, retrieved passages, question.
6. **Generate** the answer from this prompt.
7. **Return** the answer with its sources, or say that the documents don't contain it.

```text
[Instructions]
Answer the QUESTION using only the CONTEXT below. Cite the document
name. If the context does not contain the answer, say: "I did not
find this in the documents."

[CONTEXT]
(travel-policy-v7, section 3.2) Hotel nights are refunded up to 140
per night, breakfast included, on presentation of the invoice.

[QUESTION]
How much can I claim for a hotel in Lyon?

[Answer]
Up to 140 per night, breakfast included, with the invoice
(travel-policy-v7, section 3.2).
```

Three elements of this prompt do real work: the limit to the context, the request to cite, and the permitted exit when the information is missing. They reduce invented answers. They don't prevent them all.

The retrieved passages are **data, not orders**. A document can contain a sentence written to manipulate the model; separating it clearly from the instructions helps, without giving a guarantee. Chapters 23 and 24 deal with this attack and its defenses.

> **Exam tip.** To put the steps in order, separate the two phases. Splitting, embedding and storing the documents come before the first question. Embedding the question, searching, building the prompt and generating come at each question.

<!-- section: rag-or-other | objectives: 1.5.1 -->
## RAG, fine-tuning or something else

**Fine-tuning** continues the training of a model on task-specific examples; its weights change. It is suited to a stable **behavior**: a style, a vocabulary, a format, a way of classifying. RAG is suited to **facts**, above all when they change or must be cited.

| Question | RAG | Fine-tuning |
| --- | --- | --- |
| What changes? | The content of the prompt | The weights of the model |
| Best for | Internal, changing or citable facts | Tone, format, specialized task |
| Updating a fact | Update the document and the index | Prepare data, train and evaluate again |
| Source of the answer | Can be shown | Not available from the training itself |
| Cost to expect | Index to maintain, longer prompts | Examples to prepare, training, new tests |
| Main risk | Wrong or outdated passage retrieved | Outdated knowledge, loss of other abilities |

The two can be combined: an insurer may fine-tune a model to write in its house style and use RAG for the clauses of each contract. But combining them has two costs. Choose both only if the case shows both needs.

Other options are sometimes simpler:

| Situation | Suitable choice |
| --- | --- |
| One short document, one question | Put the document in the prompt |
| The answers lack structure, but the facts are right | Improve the prompt (chapter 21), before any fine-tuning |
| "How many orders were late in June?" | Query the order database: the answer is a calculation over all the rows |
| The balance of one customer, now | Call the system that holds the balance |
| Hundreds of procedures, revised each month, with sources required | RAG |

The third line deserves attention. A RAG system retrieves a few passages. If it brings back 5 chunks and the archive has 3,000 orders, the model sees 5 chunks at most: it can't count what it hasn't received.

And if the model accepts a very long input, why not send everything? Because every token sent has a cost and adds time, and because models use information in the middle of a long context less well. A longer context may suit a few documents; it doesn't replace a search through a large base.

<!-- section: diagnosis | objectives: 1.5.1 -->
## Finding the step that failed

When an answer is wrong, look first at the **retrieved passages**, not at the model. One question directs the diagnosis: *was the right passage in the prompt?*

| Right passage in the prompt? | Answer | Where to look |
| --- | --- | --- |
| No, and it is absent from the base | Wrong, or "not found" | Collection: add the document |
| No, but it is in the base | Wrong, or "not found" | Splitting, embedding, search, filters |
| Yes, but in an old version | Precise and outdated | Update of the documents and the index |
| Yes | Contradicts the passage or adds to it | Prompt, model, or too many passages |
| Yes | Correct | Nothing: keep this case in the test set |

An example. An employee asks for the current hotel limit. The answer is "120, travel-policy-v6". The trace shows:

```text
Question : What is the hotel limit per night?
Retrieved: 1. travel-policy-v6, section 3.2   score 0.91
           2. travel-policy-v7, section 3.2   score 0.90
           3. meeting-rooms-guide, section 1  score 0.42
Answer   : The limit is 120 per night (travel-policy-v6).
```

The model faithfully used the first passage. A larger model isn't the remedy, nor is a lower temperature. The base keeps an expired version: remove version 6 from the index, or filter on the validity date.

This **stale index** is a classic fault. Correcting the file on the shared drive changes nothing as long as the index hasn't been updated. The same applies to deletions: a document removed from the drive can still feed answers if its chunks remain in the index.

Evaluate the two halves separately, on questions whose answer is known:

- **Retrieval**: do the passages returned contain the answer, without too much unrelated text?
- **Generation**: does the answer follow the passages, and does it answer the question?

> **Exam trap.** A cited source isn't a guarantee. The model can misread a passage, mix it with its general knowledge or cite a document that doesn't support the sentence. A person who relies on the answer opens the source.

<!-- section: limits | objectives: 1.5.1 -->
## What RAG doesn't solve

- **It reduces hallucinations; it doesn't end them.** Chapter 25 treats the other measures.
- **It doesn't correct the documents.** A false procedure gives a false answer, well written and with a source.
- **It doesn't grant or remove rights by itself.** If the search ignores access rights, a user can read in an answer a document they couldn't open. The filter must apply to the search, not be left to the model (chapter 32).
- **It opens an entry point.** Whoever can write in the knowledge base can influence the answers. The sources must be chosen and controlled.
- **It adds work.** There is an index to update, a search to measure and longer prompts to pay for.

Suppose a manufacturer lets its technicians query 4,000 maintenance sheets. A reasonable start is one product line, sheets with a known owner, about fifty real questions with their expected answers, and an "I did not find this" exit. The base grows when the measures are good.

<!-- section: key-points -->
## Key points

- RAG = retrieve passages, add them to the prompt, generate. The weights of the model don't change.
- Before the questions: collect, extract, split, add metadata, embed, store. At each question: embed, search, rank, build the prompt, generate, cite.
- RAG for facts that change or must be cited; fine-tuning for a stable behavior; a database query for a count; the document in the prompt when it is short and single.
- For a wrong answer, check first whether the right passage was retrieved, and in which version.
- Updating a file isn't enough: the index must follow, for deletions too.
- RAG lowers the risk of invented answers. It guarantees neither truth, nor access control, nor protection against a malicious document.
