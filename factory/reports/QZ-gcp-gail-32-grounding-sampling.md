# QZ-gcp-gail-32-grounding-sampling — report

Quiz: `content/gcp-gail/quizzes/32-grounding-sampling.yaml` (10 questions, English only; multi at positions 7 and 8, no scoring NOTE because gcp-gail scores multi all or nothing). Check: 0 problem(s), 0 warning(s).

## Chapter issues against current docs (2026-11-30)
- **Sampling parameters on the newest models.** "Content generation parameters" now says that for Gemini 3.6 Flash and later, custom `temperature`, `topP` and `topK` values are not supported and are ignored, presence/frequency penalties return an error, and for Gemini 3.5 Flash topK is fixed at 64. It also says 1.0 is the recommended starting temperature. The chapter's 3.3.4 section presents temperature/top-p/top-k as always tunable: add an Exam tip noting the exam tests the concepts, and that recent models may ignore custom sampling values. Quiz questions 5 and 8 name no model on purpose.
- **Safety defaults.** The safety filters page says `OFF` is the default threshold for gemini-3.5-flash and later (another section still lists `BLOCK_MEDIUM_AND_ABOVE` as the default; the page contradicts itself). The chapter gives no default, which is fine; there are also `OFF` and `BLOCK_NONE` thresholds the chapter doesn't list.
- **Grounding options.** The grounding overview now also lists Web Grounding for Enterprise (curated web index for regulated industries, no logging of customer data, VPC Service Controls), Parallel web search and Exa web search. Not in the chapter; consider a line. Launch stage of Web Grounding for Enterprise not stated on its page, so not used in the quiz.
- Grounding with Google Search stores some query data for up to three days (zero data retention page); not in the chapter.

## Doubts / unverified
- Q9 (grounding with Elasticsearch as the correct answer): its page shows no Preview / Pre-GA notice, so treated as GA; launch stage isn't explicitly stated.
- Q10 relies on Agent Search "data source access control" (seen as a documentation navigation entry; its page was not fetched). The question states the principle (permissions applied at retrieval), not a product setting.
- Q4: RAG Engine with Weaviate is based on the vector database options listed in the RAG Engine documentation navigation (RagManagedDb, Vector Search, Weaviate, Pinecone…); the Weaviate page itself was not fetched.
