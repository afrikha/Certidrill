An employee types "my badge no longer opens the door", but the procedure is titled "Renewing an access card". The two share almost no word, yet they deal with the same problem. Embeddings make this link: they turn texts into numbers that can be compared by meaning. This chapter explains embeddings, similarity search, the role of a vector database, the choice of chunks, and the cases where an exact word search does better. Chapter 15 describes the complete RAG chain.

<!-- section: embeddings | objectives: 1.5.2 -->
## What an embedding is

An **embedding** is a list of numbers, called a **vector**, that represents the meaning of a content: a word, a sentence, a passage, an image. An **embedding model** computes it. Two contents close in meaning get vectors that are close to each other.

Picture a map: "invoice" and "bill" are neighbors, "holiday" is in another district. A real embedding uses hundreds or thousands of dimensions instead of two, but the idea is the same: distance stands for difference of meaning.

| | Embedding model | Generative language model |
| --- | --- | --- |
| Input | A text (or an image, depending on the model) | A prompt |
| Output | A vector, whose length doesn't depend on that of the text | Text |
| Role in RAG | Makes the search possible | Writes the answer |
| Can it answer a question? | No | Yes |

> **Exam trap.** The embedding model and the model that writes the answer are two components, often two different models. Replacing the second doesn't affect the index. Replacing the first does.

Embeddings have several uses besides RAG:

| Work need | What the embeddings do |
| --- | --- |
| Find similar past incidents | Search for the closest descriptions |
| Group 10,000 customer comments by topic | Bring close comments together (clustering) |
| Spot tickets that say the same thing | Detect near-duplicates |
| Suggest related articles | Recommend the nearest neighbors |
| Find a photo from a description | Compare text and image, if one model represents both in the same space |

<!-- section: similarity | objectives: 1.5.2 -->
## Similarity search

To search, the system computes the embedding of the question, then compares it with the stored vectors. A common measure is **cosine similarity**, which compares the direction of two vectors: 1 means the same direction, 0 means that the directions have nothing in common. The results are sorted, and the system keeps the first ones: this number is called **top-k**.

Here is a reduced example with three dimensions. All these vectors have a length of 1, so the similarity is the sum of the products, position by position.

```text
Question "my badge no longer opens the door"   (0.8, 0.6, 0.0)

Passage                          Vector            Similarity
A  Renewing an access card       (0.6, 0.8, 0.0)   0.48 + 0.48 + 0    = 0.96
B  Opening hours of the car park (0.0, 0.6, 0.8)   0    + 0.36 + 0    = 0.36
C  Booking annual leave          (0.0, 0.0, 1.0)   0    + 0    + 0    = 0.00
```

With top-k = 1, only A is sent to the model. With top-k = 3, B and C go too, although they add nothing.

Three points on reading a score:

- **A score measures closeness, not truth.** The closest passage may be outdated, false, or on the right subject without containing the answer.
- **There is always a "closest" passage.** If the base holds nothing on the question, the search still returns its first k results. A minimum score, or an instruction that lets the model say "not found", avoids using them.
- **Scores of two embedding models aren't comparable.** A 0.80 from one doesn't equal a 0.80 from the other, so a minimum score is set by testing.

Choosing k is a compromise. Too small, the useful passage may be left out. Too large, the prompt fills with unrelated text, costs more, and the useful passage gets lost among the others.

<!-- section: vector-database | objectives: 1.5.2 -->
## The role of a vector database

A **vector database** stores vectors and quickly finds those closest to a given vector. For each chunk it keeps the vector, the text or a link to it, and the metadata.

Comparing the question with each vector one by one is possible for a few thousand passages, but becomes slow for millions. A specialized index therefore uses an **approximate nearest neighbor** search: it examines only part of the vectors. It is much faster, at the price of sometimes missing a neighbor.

| | Relational database | Vector database |
| --- | --- | --- |
| Typical question | "Orders of customer 4512 in June" | "Passages that talk about this problem" |
| Search | Exact conditions, sums, counts | Closeness of meaning |
| Result | The rows that meet the condition | The k nearest, sorted by score |
| Suited to | Structured data, calculations | Texts, images and sounds represented by vectors |

The two are complementary, and some products do both. The need decides, not the label: a total over all the orders isn't a similarity problem.

**Metadata filters** combine the two: "the passages closest to this question, *among* the documents in force, for Germany, that this user may read". The filter excludes what must not appear; similarity sorts the rest. A date, a country or a right is an exact condition: don't expect similarity to respect it.

What a vector database doesn't do: it doesn't write the answer, doesn't check whether a passage is right, and doesn't update itself when a source file changes.

> **Exam trap.** RAG doesn't strictly require a vector database. The retrieval step may use a word search or another system. A vector database is the usual choice when the search must work by meaning on many passages.

<!-- section: chunking | objectives: 1.5.2 -->
## Splitting documents into chunks

A whole manual summed up in one vector mixes all its subjects: the search can no longer point to the right page. The text is therefore split into **chunks**, each with its own vector.

| Chunks | Symptom | Remedy |
| --- | --- | --- |
| Too small | The passage gives the amount, but not the condition written in the next sentence; the answer is incomplete | Larger chunks, or an overlap |
| Too large | The passage covers ten subjects; the search is imprecise and the prompt fills up | Smaller chunks |
| Cut in the wrong place | A table is separated from its header, a step from its warning | Split by section, paragraph or table |

An **overlap** repeats the end of one chunk at the start of the next, so that an idea that falls on the border stays whole in at least one of them. It increases the number of chunks to store.

```text
Fixed cut, no overlap
  Chunk 12: "...The guarantee lasts 24 months. It does not apply"
  Chunk 13: "to batteries, which are covered for 6 months. Returns..."

Question: "Is the battery guaranteed for 24 months?"
Retrieved: chunk 12 only.   Answer: "Yes, 24 months."
```

The answer is false because the exception is in chunk 13. The remedy is to split at the end of the sentence or paragraph, or to add an overlap. A more powerful generative model would receive the same truncated passage.

No size suits everything. Studies find small chunks better for short factual answers, and larger ones better when a wider context is needed; the result also depends on the embedding model. So test several sizes on real questions. Adding the title of the document and of the section to each chunk also helps: "Section 4.2: exceptions" gives meaning to an isolated paragraph.

<!-- section: exact-terms | objectives: 1.5.2 -->
## Meaning or exact words

Search by meaning handles synonyms and rephrasing. It can be weak on **exact identifiers** and rare names: part number, error code, contract number, surname. For the user, "E-4071" and "E-4017" are two different faults; for the search, they may be two very close texts.

```text
Question : What does error E-4071 mean?
Retrieved: 1. "E-4017: paper tray empty..."      score 0.93
           2. "E-4070: toner low..."             score 0.92
Not in the results: the sheet "E-4071: fuser overheating",
present in the index.
```

The right sheet exists, but the closest texts are not the right ones. Three families of search are possible:

| Search | Strength | Weakness |
| --- | --- | --- |
| By words (keyword) | Codes, numbers, proper names, exact terms | Misses a synonym or a rephrasing |
| By meaning (embeddings) | Free questions, varied vocabulary | May confuse neighboring identifiers |
| **Hybrid** | Combines the two lists of results | Two searches to run, and their weights to adjust |

If technicians type error codes *and* describe symptoms in their own words, hybrid search meets both needs. If they only ever type an exact code, a word search, or a simple lookup in a table of codes, is enough.

A second stage may be added: **re-ranking**. A more precise model re-examines the first results, 50 for example, and puts the best at the top before the k passages are kept. It improves the order, but adds computation and time. It can't recover a passage that the first search didn't return.

> **Exam trap.** Read the failure before choosing the remedy. Right passage ranked 14th with top-k = 5: re-ranking can help. Neighboring code returned instead of the right one: word or hybrid search. Exception cut off: chunking. Old version returned: update or filter.

<!-- section: maintenance | objectives: 1.5.2 -->
## Keeping the index right and protected

**One embedding model per index.** The question and the documents must be represented by the same model. Vectors from two models don't share the same map: their distances mean nothing together. Changing the embedding model therefore requires **recomputing the vectors of all the documents**. Changing only the model that writes the answers doesn't.

**Follow the sources.** When a document changes, its chunks are recomputed. When it is deleted, its vectors are deleted too. When a new language is added, check that the embedding model handles it.

**Vectors are sensitive data.** A list of numbers looks unreadable, but research has shown that part of the original text, sometimes the whole of a short one, can be reconstructed from its embedding. A copy of the vector database therefore deserves the same protection as the documents: access control, encryption, controlled backups. "Only the embeddings leaked" isn't a reassuring sentence.

**Rights apply to the search.** If several departments or customers share an index, the filter on rights must be part of the search itself, enforced by the server, and not a check left to the model afterwards (chapter 32). Removing the forbidden passages after the search is weaker: they may have taken the first places, and the number of results or the response time can reveal that they exist.

| Event | Action on the index |
| --- | --- |
| A procedure is revised | Recompute its chunks and withdraw the old ones |
| A document is withdrawn | Delete its chunks and vectors |
| Only the reading rights change | Update the metadata; the text and its vectors stay |
| The generative model is replaced | None; test the answers again |
| The embedding model is replaced | Recompute everything |
| The chunk size is changed | Split and compute again |

A practical case: a legal department changes its embedding model for one that handles more languages. To save time, it computes the new documents with the new model and leaves the 20,000 old ones as they are. Results become incoherent: the old documents are compared on another map. The search settings aren't at fault; the old documents must be recomputed.

<!-- section: key-points -->
## Key points

- An embedding is a vector that represents meaning; close contents have close vectors. The embedding model doesn't write answers.
- Similarity search returns the k nearest passages. Near doesn't mean true, current or authorized.
- A vector database stores vectors, texts and metadata and finds neighbors quickly, often approximately. Filters handle dates, countries and rights.
- Chunks too small lose the condition; too large, they mix subjects. Test on real questions.
- Exact codes and names: word search, or hybrid search if free questions exist too.
- Same embedding model for questions and documents; if it changes, recompute the whole index.
- Protect vectors like the documents they come from.
