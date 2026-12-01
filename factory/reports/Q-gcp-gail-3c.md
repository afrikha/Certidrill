# Q-gcp-gail-3c — QUESTIONS gcp-gail, domain techniques (2026-12-01)

24 standalone questions in `content/gcp-gail/questions/techniques/`, prefix `gcpgail-3c-`, English only:
3.3.3 = 12 (`gro-*`), 3.3.4 = 12 (`smp-*`).
Types: single 23, multi 1 ("Choose two.", 5 options, no scoring NOTE: multi is all_or_nothing).
Difficulty: 10 easy / 11 medium / 3 hard. Correct positions: a 6, b 6, c 5, d 6 (+ multi a,c).
`CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-3c-`: 0 problem(s).
`npm run content:validate -- --cert gcp-gail --prefix gcpgail-3c-`: 0 problem(s), 0 warning(s).

## Overlap check
Existing stems already test "Google Search grounding for current public news" (1c, 2d, 3a), "Agent Search for internal documents with citations" (3a, 2b), Web Grounding for Enterprise (2b) and Agent Studio + Agent Search (2d). This batch tests other decisions: pre-built (Agent Search) vs build-your-own (RAG APIs), each RAG API's role (Layout Parser, Embeddings API, Vector Search, Ranking API, check grounding API), Search Suggestions display rules, grounding metadata, why Google Search cannot reach private data, combining enterprise + world grounding. No sampling-parameter question existed before.

## Facts verified (WebFetch, 2026-12-01)
- Grounding with Google Search: public web data; metadata (search queries, web sources, grounding supports); Search Suggestions must be displayed as provided, unchanged appearance, visible with the grounded response; can be enabled in Agent Studio.
- Grounding with Agent Search: grounds Gemini in website or document data stores; grounding metadata (chunks, supports); can be combined with Grounding with Google Search; "Google-managed search engine" vs RAG Engine DIY.
- Builder APIs page: Layout Parser, Embeddings API, Vector Search (scales to billions; sparse/hybrid in Preview — only dense retrieval implied), Ranking API, grounded generation, check grounding (contradicting citations experimental — not used); Agent Search = out-of-the-box, RAG APIs = full control.
- Agent Search overview: formerly Vertex AI Search, accessible to developers with limited ML skills, public websites and proprietary data.
- Content generation parameters: max output tokens, ~4 characters per token, temperature 0 mostly deterministic with small variation, top-p, top-k 1 = greedy, stop sequences.
- Safety and content filters: four harm categories, per-category thresholds (BLOCK_LOW_AND_ABOVE … BLOCK_ONLY_HIGH, OFF), non-configurable CSAM/SPII filters, blocked response has finish reason SAFETY and no content.

## Doubts
- **Sampling parameters on newest models**: the parameters page says custom temperature/top-p/top-k are ignored for Gemini 3.6 Flash and later, and recommends temperature 1.0 as a starting point. Questions stay at the exam's conceptual level (low temperature for consistency, high for creativity) without naming a model.
- **Safety defaults**: OFF is the default for gemini-3.5-flash and later (REST section says BLOCK_MEDIUM_AND_ABOVE); no question tests a default.
- **Truncation at max output tokens** (`smp-cutoff-max-tokens`): the parameters page doesn't explicitly say generation stops mid-sentence when the limit is reached; it is the standard behavior, stated in the explanation.
- **Token pricing** (`smp-token-cost-growth`): per-token billing taken from the course chapter; no pricing page fetched (fetch quota hit once during the task).
- **Reference URL/title**: the grounding overview reference uses the `vertex-ai/generative-ai/...` URL (fetched, title "Grounding overview | Gemini Enterprise Agent Platform"); the "Grounding with Agent Search" title is assumed to follow the same "| Gemini Enterprise Agent Platform | Google Cloud Documentation" pattern (body heading confirmed, full title tag not read).
- "RAG APIs" are named under Agent Search documentation ("Vertex AI APIs for building search and RAG experiences"); questions use the exam-guide label "RAG APIs" and individual API names.
