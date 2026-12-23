A support manager asks an assistant to summarize forty tickets, a designer asks for a picture, a developer asks for a function. Three requests, three kinds of model, and three different ways to be wrong. This chapter explains how a language model produces text, what it knows and doesn't know, which families of generative models exist, and what to check in the three use cases named by the exam.

<!-- section: next-token | objectives: 1.1.1 -->
## A language model predicts the next token

**Generative AI** creates new content: text, images, sound, code. A **large language model** (LLM) is a generative model for language. Its basic job is simple: given the text so far, [predict what comes next](https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work). After "The cat sat on the", the word "mat" is likely and "algorithm" isn't.

The model doesn't read words. The text is first cut into **tokens**: whole words, pieces of words, punctuation signs. Each token becomes numbers, and the model computes a probability for every possible next token. One is chosen and added to the text, and the model starts again:

```text
Text so far:  The meeting is moved to
Candidates:   Monday 31 %   Tuesday 22 %   next 14 %   the 9 %   ...
Chosen:       Monday
Text so far:  The meeting is moved to Monday
```

The figures are invented, but the loop is real. It has four consequences:

- **The answer is built piece by piece.** A longer answer takes more time.
- **Two runs can differ**, because the choice can include some chance (temperature, chapter 13).
- **Plausible isn't true.** The model above doesn't know when the meeting takes place. It gives a likely day. When a fact is missing, the most likely text can be a confident falsehood: a **hallucination** (chapter 25).
- **Text is counted in tokens**, not in words or pages. The same sentence can need more tokens in one language than in another, because the cutting depends on the **tokenizer** of the model. Never convert words to tokens with a fixed rule; use the figure given.

Most LLMs use an architecture called the [transformer](https://arxiv.org/abs/1706.03762). Its key mechanism, *attention*, lets the model weigh the relations between the tokens of the text: in "the router lost its link because it overheated", it relates "it" to "router". You don't need the mathematics for this exam.

> **Exam trap.** An LLM isn't a database and doesn't look up an answer by itself. If the answer must come from a current document, the application has to give this document to the model.

<!-- section: training-knowledge | objectives: 1.1.1 -->
## What the model learned, and when it stopped

A model has two lives.

**Training** comes first. The model reads a very large quantity of data and adjusts its **parameters**, billions of internal numbers, until its predictions become good. What it "knows" is a trace of patterns in these numbers, not a copy of the documents that you could search or update line by line.

**Use**, also called **inference**, comes next. The parameters are fixed. Your prompt influences the answer, but it doesn't change the model. Even examples placed in a prompt [change no parameter](https://blogs.cisco.com/ai/the-fundamentals-of-ai-what-every-curious-person-should-know-about-how-language-models-work): they only guide this answer.

The training data stops at a date, the **knowledge cutoff**. From this follow the classic situations:

| Situation | Explanation | What helps |
| --- | --- | --- |
| The model ignores a product launched last month | It appeared after the cutoff | Give the information in the prompt, or RAG (chapter 15) |
| It doesn't know your internal leave policy | The document was never in its training data | Same answer: the date isn't the problem here |
| It gave the right fact on Monday, and a colleague's new conversation ignores it | You had written the fact in your own conversation | Put the fact where every conversation finds it |
| It invents a policy instead of saying "I don't know" | It continues the text with something plausible | Provide the source, allow "not found", check |

A provider may keep conversations and use them later to train another version, if the contract allows it. This is a question of data protection (chapter 32), not a way to teach a fact to the model.

A **foundation model** is [trained on broad data and can be adapted to many tasks](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf). LLMs are the best-known example. Adapting it with more training on examples of your own task is **fine-tuning**. Creating a foundation model from nothing is a large and expensive project, so companies almost always start from an existing one.

> **Exam trap.** "Send the new price list once in a conversation, and the model will know it for all users" is wrong. A conversation is read for that conversation; it doesn't rewrite the parameters.

<!-- section: model-families | objectives: 1.1.1 -->
## The families of generative models

| Family | How it produces content | Typical input and output | Example at work |
| --- | --- | --- | --- |
| **Large language model** | Predicts tokens, one after another in most cases | Text to text, code included | Summaries, drafts, questions and answers, code |
| **Diffusion model** | Starts from noise and removes it step by step | Text, or a picture, to an image | Illustrations, mock-ups, retouching a part of a photo |
| **Multimodal model** | Processes and relates several kinds of content | Image and text to text, for example | Questions about a chart, a scanned form, a photo of a rack |
| **Speech models** | Transcribe or synthesize a voice | Audio to text, or text to audio | Meeting transcripts, voice messages |

NIST also names the **generative adversarial network** (GAN), an earlier family: two neural networks compete, and the generator learns to produce data that resembles the training set.

**How a diffusion model works.** During training, noise is added to pictures and the model learns to reverse the process. To create, it starts from noise and cleans it in several steps, guided by your description. The result is a new picture, not a photo found in a library. The same principle serves to [fill in a missing area or to increase the resolution](https://arxiv.org/abs/2112.10752) of an image.

**A modality** is a kind of content: text, image, audio, video. A **multimodal** model [relates information from several of them](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf). Look at the direction of the need. A model that *reads* images doesn't necessarily *create* them, and the reverse is true too. Before you choose, write two words: what goes in, what comes out.

| Need | In | Out | Family to look for |
| --- | --- | --- | --- |
| Describe the damage visible on photos sent by customers | Image | Text | Multimodal model that accepts images |
| Create a banner from a sentence | Text | Image | Image generator, often a diffusion model |
| Shorten a contract that is already in text form | Text | Text | LLM; a multimodal model adds nothing here |
| Turn a recorded meeting into minutes | Audio | Text | Transcription, then an LLM for the summary |

The last line shows that a solution can chain two models. The minutes then inherit the errors of the transcript: a name heard wrongly stays wrong in a perfect summary.

The families aren't sealed boxes. Research has shown [diffusion models that generate text](https://arxiv.org/abs/2502.09992), and some systems combine several types. In a question, rely on what the stem says the model was made for, not on "this family can never do that".

> **Exam tip.** Name the output first. "Image from a description" points to an image generator. "Text about an image" points to a multimodal model.

<!-- section: summarization-and-content | objectives: 1.1.2 -->
## Use cases: summarization and content creation

**Text summarization** makes a long text shorter for a given reader. It works well because the source is in the prompt: the model has the facts in front of it. It isn't risk-free. Studies of automatic summaries found [content that the source doesn't support](https://arxiv.org/abs/2005.00661). Three defects return:

| Defect | Example | Check |
| --- | --- | --- |
| **Omission** | The summary of an incident forgets that a backup failed | Give the list of points that must appear |
| **Distortion** | "May be delayed" becomes "is delayed" | Compare dates, figures, names and conditions with the source |
| **Addition** | A cause that the report never gave | Ask for the passage behind each statement, then read it |

A good summary request states the reader, the length, the purpose and the mandatory points. "Summarize this" leaves four decisions to chance.

**Content creation** produces something new: an email, a job advertisement, a product description, a training scenario, an image. Here the source is often missing, so the model fills the gaps. It is excellent for a first draft, for variants and for changing the tone. It is weak where the facts are yours: price, availability, legal commitment, customer reference. Give these facts, ask for a visible marker such as "[to confirm]" when one is missing, and have a person approve what is published.

The same model can also **rewrite, translate, classify and extract**. A frequent need is to turn free text, such as an email, into fields. Chapter 13 explains why the format and the content of the result must both be checked.

> **Exam trap.** A summary of a document isn't automatically faithful because the document was supplied. The source in the prompt reduces the invention of facts; it doesn't remove it.

<!-- section: code-and-limits | objectives: 1.1.2 -->
## Use case: code generation, and when to choose something else

**Code generation** treats a program as a text with strict rules. A model can write a function from a description, complete a line, explain an old script, translate from one programming language to another, or propose tests. The gain is real, and so is the limit: the model predicts likely code and doesn't know whether it meets your need. Code can compile and still compute the wrong total, or call a function that doesn't exist. Generated code is reviewed and tested like any other (chapters 51 and 52).

The three use cases compare as follows:

| Use case | Where the facts come from | Main risk | First control |
| --- | --- | --- | --- |
| Summarization | The text supplied | Omission, distortion, addition | Comparison with the source |
| Content creation | The prompt, then general patterns | Invented facts, wrong promise | Facts supplied, human approval |
| Code generation | The description and the visible code | Plausible but wrong or unsafe code | Tests and review |

Generative AI isn't the answer to every need. Some tasks ask for a label, a number or a certainty:

| Need | Better first choice | Reason |
| --- | --- | --- |
| Compute the invoice total | Ordinary program | A fixed rule gives the same exact result each time |
| Say whether a transaction looks fraudulent, from years of labeled cases | Classification model | It learns the boundary between categories; no text is needed |
| Find the ticket with number 48213 | Database query | An exact key exists |
| Explain to the customer, in clear words, why the invoice changed | LLM, with the computed figures supplied | The output is language |

The families can work together. In a billing assistant, a program computes the amount, and the LLM writes the sentence around it. Each does what it does well.

> **Exam trap.** "Use a larger LLM" isn't the remedy when the task is an exact calculation or a lookup. Change the type of tool, not the size of the model.

<!-- section: key-points -->
## Key points

- An LLM predicts the next token again and again; plausible text isn't verified text.
- Tokens are pieces of text; their number depends on the tokenizer and the language.
- Training sets the parameters; using the model doesn't change them. Facts after the knowledge cutoff, or internal to a company, must be supplied.
- LLMs work mainly with text and code, diffusion models mainly create images from noise, and multimodal models relate several kinds of content.
- Write down what goes in and what comes out; don't pay for a modality that the task doesn't use.
- Summaries can omit, distort or add; created content can invent facts; generated code can be plausible and wrong.
- For an exact calculation, a lookup or a simple label, another tool can be the better choice.
