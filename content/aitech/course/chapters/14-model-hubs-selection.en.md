A team that needs a generative model rarely trains one: it picks an existing model and, if needed, adapts it. This chapter explains where models are published, how to read their documentation, and how to choose the right one from the needs of the work: type of data, difficulty of the reasoning, quality, speed, cost and licence. Chapter 11 presents the model families; chapter 12 compares hosted and local models.

<!-- section: model-hubs | objectives: 1.4.1 -->
## What a model hub is

A **model hub** (or model repository) is a place where models are stored, described, searched and downloaded. Each model has its own space, which holds:

- the **model files**, mainly the **weights** (the numbers learned during training);
- a **model card**, the document that describes the model;
- a **version history**: each change is recorded, so a team can return to a precise version;
- **tags** used by the search filters: task, language, licence, training data sets.

A hub may be public, open to any publisher, or private, limited to the models that one organization has approved.

| What you find in a hub | What it is | When it interests you |
| --- | --- | --- |
| Base (foundation) model | Trained on broad data, a starting point for many tasks | You plan to adapt it |
| Fine-tuned model | A base model trained further on data of a task or a field | Your task is the one it was tuned for |
| Adapter | A small set of extra weights, used with its base model | You have the base model already |
| Quantized version | The same model stored with less precise numbers: smaller, with some possible loss of quality | Memory is limited |

> **Exam trap.** An adapter alone is not a complete model. If the page says "adapter for model X", you also need model X, and the licence of both.

Some models are **gated**: the files can be downloaded only after an access request, and sometimes after the publisher's approval. Allow for that delay in a project plan.

Being in a hub says nothing about quality. The number of downloads shows popularity: it doesn't show that the model is right for your task, safe, or allowed for your use.

<!-- section: model-card | objectives: 1.4.1 -->
## Reading a model card

The **model card** is the first thing to read, before any test. It should describe the model, its intended uses, its limits (including biases), how it was trained, on which data sets, and its evaluation results.

```text
Model: support-writer-8b                (fictional card, extract)
Task: text generation          Input: text      Output: text
Languages: English, German
Base model: general-8b         Relation: fine-tuned
Licence: research and non-commercial use only
Intended use: drafting replies to customer messages
Out of scope: medical, legal or financial advice
Limitations: not evaluated on messages longer than two pages
Evaluation: 91 % on a public English customer-service test
```

A reader who needs a tool to answer French-speaking customers of a shop learns three things here:

1. The **licence** excludes commercial use. This alone rules out the model, whatever its score.
2. The **languages** listed don't include French. The model might produce some French, but nothing on the card supports it.
3. The **evaluation** is in English, on a public test: it says little about the shop's own messages.

| Line of the card | Question it answers | Typical mistake |
| --- | --- | --- |
| Task, input, output | Does it accept and produce the data we have? | Choosing on the score, then finding that it can't read images |
| Intended use, out of scope | Did the authors plan for our use? | Ignoring an excluded use |
| Limitations, biases | Where should we test harder? | Reading "limitations" as a formality |
| Training data | What may be missing or over-represented? | Assuming that it knows our products |
| Licence | May we use, modify, sell or redistribute it? | Believing that "downloadable" means "free for any use" |
| Evaluation results | How well, on which test? | Comparing two scores obtained on two different tests |
| Base model | Where does it come from? | Forgetting the licence of the base model |

Three limits of the card itself:

- **It is written by the publisher.** It documents the model; it doesn't prove its origin or its behavior.
- **It can be incomplete.** A missing line, such as no licence, is a question to settle, not a permission.
- **It describes one model.** A fine-tuned or quantized version may behave differently from the original.

> **Exam trap.** "Open", "public" and "downloadable" don't mean "any use is allowed". The licence decides, and it may restrict commercial use, modification or redistribution.

<!-- section: safe-download | objectives: 1.4.1 -->
## Taking a model from a hub safely

A model is a component supplied by a third party. Treat it like any software you bring into the company.

| Risk | What to do |
| --- | --- |
| A lookalike account publishes under a name close to a known one | Check the publisher and follow the link from its official site |
| A file runs code when it is loaded: some formats, such as Python pickle, allow it | Prefer a format that stores only weights, and scan the files before use |
| The file was changed after it was published | Compare its hash or its signature |
| The name points to "the latest version", which changes without notice | Pin a precise version and record it |
| The publisher closes its account, and somebody else takes the free name and reuses the version label | Load the approved copy from a private hub, and check its recorded hash |
| The model was altered to behave badly in some cases | Test its behavior on your own cases before use |

None of these checks is enough alone. A scan looks for dangerous code; it can miss some, and it doesn't detect a model trained to give false answers. A signature proves who signed the file and that it hasn't changed, not that the model is safe. Many companies therefore keep a **private hub**, where the security team places approved, pinned versions and projects may use nothing else. Chapter 33 covers supply chain threats.

<!-- section: selection-method | objectives: 1.4.2 -->
## Choosing a model: from the need to the short list

Start from the work, never from a ranking. A sound order is: first the conditions that **exclude**, then the measures that **compare**.

1. **Describe the task**: what goes in, what must come out, for whom, with what consequence if it is wrong.
2. **Remove the models that break a hard constraint**: input or output type, language, licence, place where the data may be processed, input length, maximum response time.
3. **Test the remaining models on your own examples**, with the same prompts and the same scoring.
4. **Choose the least expensive model that meets the target**, and write down why.
5. **Check again** when the model, the data or the need changes.

| Need described in the case | What to look for |
| --- | --- |
| Summaries of long written reports | A text model whose context window holds the report and the answer |
| Questions about photos of damaged parts | A multimodal model that accepts images as input |
| Illustrations made from a description | A model made to generate images |
| Transcripts of recorded calls | A speech-to-text model |
| Search by meaning in a document base | An embedding model (chapter 16) |
| A diagnosis that combines many clues and rules | A reasoning model |
| Sorting thousands of short messages into five categories | A small, fast text model |

**Multimodality.** A **modality** is a type of data: text, image, sound, video. A **multimodal** model handles more than one. Read the direction carefully: a model that *accepts* images doesn't necessarily *produce* them. And if every document is plain text, image input brings nothing to the task.

> **Exam trap.** A case mentions "scanned forms". If a reliable text version of the forms already exists and the layout doesn't matter, a text model is enough. If the answer depends on a signature, a stamp or a diagram, the model must see the image.

<!-- section: reasoning-models | objectives: 1.4.2 -->
## When a reasoning model is worth it

A **reasoning model** is trained to work through intermediate steps before it gives its final answer. It suits problems where several facts and rules must be combined: planning a migration under constraints, finding the cause of an incident from many clues, checking a calculation in several steps.

This has a price. The intermediate steps are tokens too (chapter 11 explains tokens): the model generates many more of them, so the answer usually costs more and takes longer. Studies also show such models spending a lot of computation on very simple questions, for little benefit.

| Task | Reasoning model? | Reason |
| --- | --- | --- |
| Extract the invoice number from an e-mail | No | One direct step, large volume |
| Rewrite a paragraph in a friendlier tone | No | Style, not a chain of deductions |
| Propose a delivery plan with 12 linked constraints | Yes | Each choice affects the next ones |
| Answer in under one second on a phone line | Probably not | Time is the hard constraint: measure it |

Two warnings. A visible explanation isn't proof: a model can present convincing steps and a false conclusion. And a reasoning model doesn't know your recent or internal facts any better than another; missing facts are a matter for retrieval (chapter 15).

The reverse can also be true: on a difficult task, a stronger model may finish in fewer attempts and cost less **per solved case**. Compare the cost of the completed task, not only the price of a token (chapter 54).

<!-- section: evaluation | objectives: 1.4.2 -->
## Comparing on your own cases

A public **benchmark** is a standard test used to compare models. It helps to build a short list. It doesn't replace a test on your own data, because your vocabulary, your languages and your definition of a good answer differ from those of the test.

Take a support team that must sort 60,000 tickets a month. Requirements: at least 93 % sorted correctly, an answer in under 2 seconds, the lowest cost. The team tests three models on the same 200 past tickets, already sorted by people.

```text
Model              Correct (of 200)   Average time   Cost per 1,000 tickets
Small text         188 (94 %)         0.6 s          0.40
Large multimodal   190 (95 %)         1.9 s          4.00
Reasoning          192 (96 %)         9.0 s          11.00
```

Monthly cost: 60 × 0.40 = 24 for the small model, 60 × 4.00 = 240 for the large one, 60 × 11.00 = 660 for the reasoning one. The reasoning model breaks the time limit. The two others meet every requirement, so cost decides: the **small text model**.

Change one requirement and the choice changes. If tickets arrive with screenshots that must be read, the small text model is out. If the target becomes 95 %, only the large model passes within 2 seconds.

A few habits make such a test fair:

- use real, varied examples, including rare and difficult ones, without exposing personal data;
- keep the same prompts, settings and scoring for all the models;
- look at the errors, not only at the average: two models with the same score may fail on very different cases.

> **Exam tip.** Look for the stated constraint that eliminates: a licence, an image to read, a delay, a volume. "The largest", "the newest" and "the most downloaded" are never reasons in themselves.

<!-- section: key-points -->
## Key points

- A hub stores models with their files, versions, tags and model card. Being published there guarantees neither quality nor safety.
- The model card gives the intended uses, limits, training data, licence and evaluations. It is a statement by the publisher, not a proof.
- The licence decides what you may do. An adapter needs its base model.
- Check the publisher, prefer weight-only formats, scan the files, pin the version, record its hash, test the behavior.
- Eliminate on hard constraints first (modality, language, licence, data location, length, time), then compare on your own examples.
- Multimodal only if the task needs another type of data; reasoning only if the task has linked steps and the time allows it.
- Choose the least expensive model that meets the measured target.
