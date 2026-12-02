# C-gcp-gail-3 — COURSE gcp-gail (2026-11-30)

Chapters written (English only): 31-limitations-prompting (1,850 words, 6 objectives), 32-grounding-sampling (1,448), 41-implementation-strategy (1,443), 42-secure-ai (1,314). check-cert and content:validate: 0 problems, 57/57 objectives covered.

## Length
Above the 600–1,200 fundamentals range, in line with the gcp-cdl foundational chapters (1,200–1,600 words); 31 merges two subsections (6 objectives).

## Facts verified (WebFetch, 2026-11-30)
- Prompting intro page (Agent Platform): prompt design vs prompt engineering (iterative), components (task, system instructions, few-shot examples, context), recommended strategies. Zero-/one-shot, role prompting, chaining, CoT not defined there; ReAct from the Google Research blog.
- Grounding overview: definition, benefits (fewer hallucinations, anchoring, auditability), sources (Google Search, Google Maps, Agent Search, RAG Engine, Elasticsearch, your search API, Web Grounding for Enterprise, Parallel/Exa web search). Grounding with Google Search: metadata, Search Suggestions display requirement.
- Agent Search page: "formerly known as Vertex AI Search", GA, out-of-the-box RAG, connectors (Jira, Confluence, Salesforce). Builder APIs page: Layout Parser, Embeddings, Vector Search, Ranking, grounded generation, check grounding. RAG Engine overview: six steps.
- Content generation parameters: temperature 0 "mostly deterministic", top-p, top-k (1 = greedy), max output tokens, token ≈ 4 characters / 100 tokens ≈ 60–80 words. Safety filters: four harm categories, thresholds, non-configurable CSAM/PII filters.
- Model versions page (GA models have retirement dates, migration guides); Feature Store (BigQuery-based, feature monitoring/drift; Optimized online serving deprecated, sunset 2027-02-17 — not mentioned in the course); Gen AI evaluation service name.
- KPI articles (cloud.google.com/transform): model quality, system quality, business operational, adoption, business value. AI Adoption Framework blog: 4 pillars, 6 themes, 3 phases.
- SAIF: six core elements (safety.google), 15 risks (saif.google), CoSAI. IAM roles overview (basic roles Admin/Writer/Reader, legacy Owner/Editor/Viewer; avoid basic roles in production). SCC AI Protection, Model Armor, infrastructure security design (Titan, encryption at rest by default).

## Doubts
- **Third-party data grounding (3.3.1)**: current docs list no dedicated third-party data provider grounding (the 2024 Moody's / MSCI / Thomson Reuters / ZoomInfo announcement is not in today's grounding overview). Described conceptually (licensed/partner data connected as an additional source); no provider named.
- **"Automatic model upgrades" (3.1.3)**: the model versions page no longer documents auto-updated aliases; the course describes automatic upgrades generically (convenience vs behavior change) without naming an alias mechanism.
- **Sampling parameters on newest models**: the parameters page says that for Gemini 3.6 Flash and later custom temperature/top-p/top-k are ignored, and the safety threshold default is OFF for gemini-3.5-flash and later. The course keeps the conceptual exam-level description; question writers should not test defaults.
- **Gemini Code Assist** Standard/Enterprise: its overview says new subscriptions are no longer available (sunset page). Removed from chapter 41; note that `21-google-cloud-strengths.en.md` (another task) still lists it.
- 4.1.4 integration steps: no single Google page gives a numbered sequence; the course sequence is a synthesis of the AI Adoption Framework, the "scaling AI" Transform article (focused portfolio of high-impact use cases, data strategy) and the KPI articles.
- Agent Studio confirmed as an Agent Platform name (Grounding with Google Search page says it can be enabled in Agent Studio); not verified that it is the former Vertex AI Studio.
