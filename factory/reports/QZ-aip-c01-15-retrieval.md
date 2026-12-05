# QZ-aip-c01-15-retrieval — notes

`content/aip-c01/quizzes/15-retrieval.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.5.1 (q1, q7), 1.5.2 (q2, q9), 1.5.3 (q3), 1.5.4 (q6, q10), 1.5.5 (q8), 1.5.6 (q4, q5). Positions 6–10: single ×2, multi ×3 (q7, q9, q10).

Pages fetched (2026-12-05): `kb-chunking.html`, `titan-embedding-models.html`, `API_agent-runtime_Retrieve.html`, `API_agent-runtime_VectorSearchBedrockRerankingConfiguration.html`, `kb-test-config.html`, AmazonS3 `s3-vectors.html`.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **Aurora prerequisites "Enable the RDS Data API"** (chapter section "Deploying vector search", step 2, and key points): the current prerequisites page (`knowledge-base-setup.html`) does not list the Data API as a prerequisite; it only mentions it in a note about iterative scans. The mock question `aipc01-1d-vs-aurora-kb-prereqs` makes "Enable the RDS Data API" a correct answer, and `aipc01-1d-vs-aurora-same-account` mentions it. Re-check on the Aurora side (`AuroraPostgreSQL.VectorDB.html`) before keeping it.
- **"pgvector 0.5.0 or later; Aurora PostgreSQL 16+, 15.4+, 14.9+ or 13.12+"**: not on the Bedrock prerequisites page, which only requires pgvector 0.8.0+ for iterative scans. Not verified.
- **Titan Text Embeddings V2 languages**: the model page now says "English (100+ languages in preview)". The chapter says "optimized for English with multilingual support" without the preview mention. Any question that relies on V2's non-English support relies on a preview capability.
- **Titan V2 `normalize` default and `embeddingTypes` (float/binary)**: not on the Titan models page (probably on the model parameters page); not re-verified.
- **Reranking**: the chapter does not mention `numberOfRerankedResults` (number of results returned after reranking, 1–100), which is the parameter that lets a team retrieve many candidates and keep only a few (q6). Worth adding to the reranking section.
- **Query decomposition**: documented only for `RetrieveAndGenerate` (`orchestrationConfiguration.queryTransformationConfiguration`); the `Retrieve` request has no such field. The chapter's table is consistent, but saying explicitly "not available on Retrieve" would help.
- **Prompt template placeholders**: the page now gives `$query$` as not required for newer Claude models (automatically included) and lists `$current_time$` as optional. The chapter only names `$search_results$` and `$output_format_instructions$` (correct).
- **Managed KB chunking**: `kb-chunking.html` has no note about managed knowledge bases; the chapter's "Managed Knowledge Base offers only built-in or fixed-size" matches `kb-build-managed.html`.
- Confirmed as written: default ~300 tokens with sentence boundaries; hierarchical returns fewer results; semantic buffer size and percentile threshold, FM cost; no chunking loses page numbers in citations and the page-number filter; S3 Vectors hierarchical warning (over 8,000 tokens); Titan V2 8,192 tokens / 50,000 characters, 1,024 (default) / 512 / 256; cross-language queries sub-optimal; hybrid only for RDS, OpenSearch Serverless and MongoDB with a filterable text field; numberOfResults default 5; RetrieveAndGenerateStream for streaming.

## Not verified on a fetched page

- q3: relative costs of OpenSearch Serverless, Aurora and managed clusters versus S3 Vectors are inferred from the S3 Vectors page ("cost-optimized", "ideal for workloads where queries are less frequent"); no price page was fetched.
- q4: that RetrieveAndGenerateStream returns citations is from the chapter ("the same, streamed"); the page only says "To stream responses, use the RetrieveAndGenerateStream API".
- q8: that RetrieveAndGenerate cannot generate with a SageMaker AI endpoint is inferred (its `modelArn` takes Amazon Bedrock models); not stated on a fetched page.
- q9: Titan Embeddings G1 - Text input limit is taken from the page note "Titan Text Embeddings V1 and V2 are able to accommodate up to 8,192 tokens" (G1 - Text = V1).

## Design notes

Mock-exam decisions were avoided (hierarchical for context, semantic for mixed topics, fixed-size control, overlap, NONE + POST_CHUNKING, embedding evaluation, dimension mismatch, throttling, binary, multilingual, private OSS, Neptune, Pinecone secret, Aurora prerequisites, reranker basics, HYBRID for codes alone, Rerank across sources, implicit filtering, payload limits, selective decomposition, HyDE, history rewriting, expansion, tool use, API Gateway, MCP...). New decisions: default chunking definition, Titan V2 sizes, S3 Vectors for a large rarely queried corpus, RetrieveAndGenerateStream, `$search_results$`, `numberOfResults` vs `numberOfRerankedResults`, consequences of no chunking, decomposition when generation stays on SageMaker AI, long inputs plus memory with Titan V2, and a two-symptom fix (HYBRID + hierarchical).
