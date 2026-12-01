# C-gcp-gail-1 — COURSE gcp-gail chapters 00, 11, 12, 13 (2026-11-30)

## Result
- Written (English only): `00-getting-started`, `11-genai-concepts`, `12-data-types`, `13-genai-landscape`.
- `npx tsx factory/check-cert.ts gcp-gail 00-getting-started 11-genai-concepts 12-data-types 13-genai-landscape`: 0 problems for these chapters (53 in all chapters = the chapters not yet written).
- `npm run content:validate -- --cert gcp-gail --course --chapters ...`: 0 problem(s).
- Length (wc, tables included): 1,366 / 1,590 / 1,012 / 1,576 words. 11 and 13 exceed the 1,200-word fundamentals guide because they cover 5 objectives each; most of the words are in tables.

## Verified (WebFetch, 2026-11-30)
- Agent Platform release notes (2026-04-22): Vertex AI -> Gemini Enterprise Agent Platform, Vertex AI Studio -> Agent Studio, Vertex AI Agent Engine -> Agent Runtime, Vertex AI Search -> Agent Search (confirms the profile's "probably").
- Agent Platform overview: Build (ADK, Agent Studio, Agent Garden, Model Garden, RAG Engine, Vector Search), Scale (Agent Runtime, Sessions, Memory Bank), Govern, Optimize.
- Agent Platform docs: managed datasets, AutoML, custom training, online/batch inference, endpoints, Model Registry, Pipelines, Feature Store, Model Monitoring.
- Coursera "Gen AI: Navigate the Landscape" (Google Cloud): five layers infrastructure, models, platforms, agents, applications.
- cloud.google.com/solutions/contact-center: visible name "Gemini for customer experience" / "Gemini for CX"; metadata "Gemini Enterprise for Customer Experience"; components Customer Experience Agent Studio, Customer Experience Insights, Agent Assist.

## Doubts
- **Gemini Enterprise branding**: cloud.google.com/gemini-enterprise now headlines "Gemini for Business: The Universal Work Agent"; "Gemini Enterprise" appears only in the URL and the trial FAQ (edition "Gemini Enterprise Plus"). Kept "Gemini Enterprise" (exam guide name); check before chapter 22.
- **Lifecycle tool mapping (1.1.3)**: no Google page maps tools to the five guide stages; mapping built from product docs (Pub/Sub, Cloud Storage, BigQuery, Dataflow / BigQuery, managed datasets / AutoML, custom training, BigQuery ML / endpoints, batch inference / Model Registry, Model Monitoring, Pipelines, Feature Store). Data labeling deliberately left out (Vertex AI data labeling service believed discontinued, not verified).
- **Context window figures and model versions** left out: the model list shows many versions (Gemini 3.x/4 names) without stated limits in the fetched part.
- **Prompt tuning** described as a concept (soft prompt, frozen weights); not verified that Agent Platform still offers it as a tuning method.
- 00: "NotebookLM Enterprise -> Gemini Notebook" and "Gemini Advanced -> Google AI Pro / Ultra" taken from the profile, not re-fetched. Certification facts (validity 3 years, renewal) from the architect report.
