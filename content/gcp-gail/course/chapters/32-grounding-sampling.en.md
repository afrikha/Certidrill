Grounding connects a model's output to verifiable sources, and retrieval-augmented generation (RAG) is the most common way to do it with your own data. Sampling parameters then control how the model picks its words: how creative, how long, how safe. The exam asks you to pick the right data source for grounding, the right Google Cloud offering for RAG and the right parameter for a described behavior.

<!-- section: grounding-concept | objectives: 3.3.1 -->
## Grounding and its data sources

**Grounding** is the ability to connect model output to verifiable sources of information. Its benefits, as Google Cloud documents them:

- it **reduces hallucinations**, content that isn't factual;
- it **anchors responses** to specific data sources (yours or the web);
- it provides **auditability**: grounded responses come with links to the sources that support them, so users can check.

Grounding sources fall into three families:

| Source | What it is | Example need | Typical Google Cloud option |
| --- | --- | --- | --- |
| **First-party enterprise data** | The organization's own data: documents, intranet, product catalog, tickets, databases | An HR assistant that answers from the company's own policies | Agent Search data stores, RAG Engine, your own search API or Elasticsearch index |
| **Third-party data** | Data owned by another organization and accessed under a license or a partnership: market data, industry databases, partner content | A financial analyst assistant that must use a licensed market data feed | The provider's data connected as an additional source (for example through a search API or data connector) |
| **World data** | Public knowledge on the web, including recent events | A marketing assistant that must mention this week's industry news | Grounding with Google Search |

> **Exam trap.** Grounding with Google Search gives **public, current** facts; it never gives access to the company's **private** documents. A question about "answers based on our internal policies" points to enterprise data (Agent Search or RAG), not Google Search.

<!-- section: rag-effects | objectives: 3.3.2 -->
## How RAG affects the generated output

RAG adds a retrieval step before generation. The pipeline, as RAG Engine documents it:

1. **Data ingestion**: collect data from its sources (files, Cloud Storage, Google Drive…).
2. **Data transformation**: prepare the data, for example split documents into chunks.
3. **Embedding**: convert text into numerical vectors that capture its meaning.
4. **Data indexing**: build a searchable index (a corpus).
5. **Retrieval**: at query time, find the chunks most relevant to the user's question.
6. **Generation**: add the retrieved chunks to the prompt so the model answers from them.

Effects on the output:

| Effect | Why |
| --- | --- |
| More **accurate and factual** answers, fewer hallucinations | The model answers from retrieved text instead of its memory |
| **Up-to-date and private** knowledge without retraining | Updating the index updates the answers; the model weights never change |
| **Citations** to the source passages | The system knows which chunks it used |
| Quality **depends on retrieval** | Irrelevant, outdated or badly chunked documents produce wrong answers ("garbage in, garbage out") |
| Access control matters | The model can reveal anything it retrieves, so retrieval must respect who may see what |
| Some extra latency and cost | A retrieval call and a longer prompt per request |

> **Exam tip.** RAG vs fine-tuning: choose **RAG** when the knowledge changes, must stay private in your own store, or must be cited; choose **fine-tuning** when the model must learn a behavior or style. They can be combined.

<!-- section: grounding-offerings | objectives: 3.3.3 -->
## Google Cloud grounding offerings

| Offering | What it is | Choose it when |
| --- | --- | --- |
| **Pre-built RAG with Agent Search** | **Agent Search** (formerly Vertex AI Search) on Gemini Enterprise Agent Platform is an out-of-the-box search and RAG system. It handles extraction, OCR, chunking, embedding, indexing, retrieval and summarization, over websites, structured data and unstructured documents, with connectors to applications such as Jira, Confluence and Salesforce; answers include citations | You want Google-quality search and grounded answers over enterprise data with the **least effort and no RAG pipeline to build** |
| **RAG APIs** | Building blocks for a do-it-yourself RAG system: Document AI Layout Parser (parse and chunk documents), Embeddings API, Vector Search, Ranking API (rerank results by relevance), **check grounding API** (scores how well a text is supported by reference texts and returns citations); the older grounded generation API is deprecated. **RAG Engine** is the managed framework that orchestrates a RAG pipeline on Agent Platform (GA in a few regions only) | You need **control** over parsing, chunking, retrieval or ranking, or you integrate an existing vector store |
| **Grounding with Google Search** | Connects Gemini responses to public web data from Google Search for world knowledge and up-to-date information. The response includes grounding metadata: the search queries, the source web pages and the passages each source supports, plus Search Suggestions that must be displayed as provided | Answers need **current public information** beyond the model's knowledge cutoff |

Other grounding sources exist on Agent Platform, for example Google Maps (geospatial context), Elasticsearch indexes and your own search API. Grounding with Google Search keeps some query data for up to three days; for zero data retention, Google points regulated customers to **Web Grounding for Enterprise**.

> **Exam trap.** Agent Search = **pre-built** RAG (least effort). RAG APIs and RAG Engine = **build your own** RAG (most control). Google Search = **world** data. Read the scenario for "minimal effort", "full control" or "latest public information".

<!-- section: sampling-parameters | objectives: 3.3.4 -->
## Sampling parameters and settings

A model generates text one **token** at a time; a token is about four characters, so 100 tokens are roughly 60 to 80 words. At each step it computes a probability for every possible next token, and the sampling parameters decide how it picks one.

| Parameter | What it controls | Lower value | Higher value |
| --- | --- | --- | --- |
| **Temperature** | Randomness of token selection | More predictable, focused answers; at 0 the most probable token is almost always chosen (mostly deterministic) | More varied, creative answers |
| **Top-p** (nucleus sampling) | Picks from the smallest set of most probable tokens whose probabilities add up to p | Fewer candidate tokens, less random | More candidate tokens, more diverse |
| **Top-k** | Picks from the k most probable tokens (k = 1 is greedy decoding) | Less random | More random |
| **Maximum output tokens** (output length) | The maximum number of tokens in the response | Shorter, cheaper responses; risk of cut-off answers | Longer responses allowed |
| **Stop sequences** | Strings that make the model stop generating when they appear | Not a scale | Not a scale |
| **Safety settings** | Block thresholds per harm category: hate speech, harassment, sexually explicit, dangerous content | Stricter: blocks more content (for example "block low and above") | More permissive (for example "block only high", or no blocking) |

Token count matters beyond length: models have a **context window** (the maximum number of input and output tokens they can handle), and pricing is per token, so long prompts and long outputs cost more.

Matching a need to a setting:

| Need | Setting |
| --- | --- |
| Factual answers, classification, data extraction, consistent results | Low temperature (and lower top-p) |
| Brainstorming, marketing slogans, story ideas | Higher temperature |
| Responses must fit in an SMS or a tweet, or cost must be capped | Lower maximum output tokens |
| A children's education app must block harmful content strictly | Stricter safety settings |

Safety filters also include non-configurable protections (for example against child sexual abuse material and some personally identifiable information). When a response is blocked, the model returns no content and the reason is reported as safety.

> **Exam tip.** The exam tests what each parameter does, not model defaults. Newer models restrict these settings: Google recommends 1.0 as the starting temperature, and Gemini 3.6 Flash and later models ignore custom temperature, top-p and top-k values. On such models, use the prompt and grounding to control the output.

> **Exam trap.** **Temperature** and **top-p** change *how random* the words are; they do not make an answer shorter. To control *length* or cost, set **maximum output tokens** (or ask for a length in the prompt). And no sampling setting gives the model knowledge it lacks: that is grounding.

<!-- section: key-points -->
## Key points

- Grounding connects output to verifiable sources: fewer hallucinations, anchored answers, citations.
- First-party enterprise data (your documents), third-party data (licensed or partner data), world data (Google Search).
- RAG: ingest, chunk, embed, index, retrieve, generate. Better, fresher, citable answers; quality depends on retrieval.
- Agent Search = pre-built RAG with least effort. RAG APIs and RAG Engine = custom RAG. Grounding with Google Search = current public information.
- Temperature and top-p = randomness; max output tokens = length; safety settings = harm-category block thresholds.
