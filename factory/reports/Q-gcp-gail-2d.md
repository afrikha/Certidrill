# Q-gcp-gail-2d — QUESTIONS gcp-gail, domain offerings, objectives 2.5.1–2.5.3 (English only, 2026-12-01)

## Output
- 36 files in `content/gcp-gail/questions/offerings/gcpgail-2d-*.yaml`: 12 × 2.5.1, 12 × 2.5.2, 12 × 2.5.3.
- Types: single 34, multi 2 (`tools-action-vs-knowledge`, `api-docai-translate-forms`; no scoring NOTE because gcp-gail scores multi all_or_nothing).
- Difficulty: 15 easy / 16 medium / 5 hard (42 / 44 / 14 %).
- Correct option positions (single): a 7, b 10, c 9, d 8.
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-2d-` → 36 files, 0 problem(s). `npm run content:validate -- --cert gcp-gail --prefix gcpgail-2d-` → 0 problem(s), 0 warning(s).
- At writing time no other question in `content/gcp-gail/questions/` targeted 2.5.x (grep), so nothing to dedupe against.

## Verified with WebFetch (2026-12-01)
- Agent Platform overview (components incl. Agent Studio "low-code visual canvas", Agent Registry for MCP servers, Code Execution, "evolution of Vertex AI").
- Agent Studio overview (models, system instructions, side-by-side comparison, grounding in Google Search/Maps, RAG Engine, Agent Search, Elasticsearch).
- Function calling intro (model outputs function + args, application executes; fetching data / taking action).
- Code execution (model runs Python in an isolated backend sandbox, no internet, single request, preferred over function calling when possible).
- Grounding overview; Agent Search "About apps and data stores" (Cloud Storage, BigQuery, Drive, websites; Vertex AI Search renamed Agent Search).
- ai.google.dev: Google AI Studio page; "Gemini Developer API vs. Gemini platform" (service accounts, same SDK, reuse project, AI Studio models must be retrained, "most developers should use the Gemini Developer API unless…enterprise controls").
- Translate documents (Document Translation, Advanced, keeps layout); Document AI overview; Vision features list; Natural Language basics; Speech-to-Text overview; Text-to-Speech basics; Compare Cloud Run functions; What is Cloud Run; Cloud APIs Getting started (API Library); Video Intelligence API docs (deprecated 2026-09-14, shutdown 2027-09-14, migrate to Gemini).
- ADK custom tools (reason/select/invoke/observe loop) and ADK plugins (global callbacks for logging, policy enforcement); A2A Protocol (A2A for agents, MCP for tools: complementary).

## Doubts
1. **Extensions (2.5.1, `tools-extension-direct`)**: the "agent calls the API directly / function = client-side execution" distinction comes from Google's 2024 agents whitepaper (general knowledge); no current Google Cloud page defines extensions (Vertex AI Extensions was a Preview product). The question tests the concept only, no product.
2. **Reference titles not confirmed from the HTML `<title>`**: ADK pages (`Plugins - Agent Development Kit (ADK)`, `Custom Tools for ADK - Agent Development Kit (ADK)`; WebFetch showed only the headings) and `A2A Protocol`. Speech-to-Text URL `.../speech-to-text-requests` returned the title "Cloud Speech-to-Text overview".
3. **References that cover the point only partly** (WebFetch hourly limit reached before Cloud SQL / Cloud Storage / CX pages could be fetched): `tooling-database-records` cites function calling; `tooling-cloud-storage-files` cites Agent Search data stores + Document AI; `studio-cx-trap` cites only Agent Studio overview (Customer Experience Agent Studio and its human handover are from the course/profile, not a fetched page).
4. **`studio-partner-models`**: "Google AI Studio offers only Google models (no Anthropic/Meta)" is general knowledge, not stated on the fetched AI Studio page.
5. **`studio-ai-studio-quick-try`**: says AI Studio needs no Google Cloud project setup; AI Studio may create a project behind the API key automatically, so the wording is "no setup", not "no project".
6. Agent Studio audience/enterprise controls (IAM, governance) are inferred from it being part of Agent Platform in a Google Cloud project; the Agent Studio page itself doesn't state its audience.
