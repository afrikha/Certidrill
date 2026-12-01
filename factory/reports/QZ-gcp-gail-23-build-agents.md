# QZ-gcp-gail-23-build-agents — report

File: `content/gcp-gail/quizzes/23-build-agents.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-gail 23-build-agents` → 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-01)
- Name changes page: Vertex AI Agent Engine → Agent Runtime; Pipelines, Model Registry, Feature Store, AutoML, Endpoints keep their place "on Gemini Enterprise Agent Platform" (Q1, Q3).
- Scale page: Agent Runtime supports ADK, A2A, LangChain, LangGraph, AG2, LlamaIndex; Sessions = conversation state, Memory Bank = long-term facts across sessions (Q7).
- Grounding with Agent Search: Gemini can be grounded in an existing data store (up to 10), returns grounding metadata (chunks, supports) usable as citations (Q5).
- Function calling: model returns function name + arguments, the application executes the call (Q8). Training methods: AutoML is codeless, no data science expertise (Q10). Builder APIs page: Agent Search = out-of-the-box engine for RAG; building blocks = full flexibility (Q10).
- Speech-to-Text (streaming for live audio), Text-to-Speech, Cloud Translation offerings (Q2, Q6). Google AI Studio = fastest way to start, API key (Q4).

## Doubts / unverified
- The Agent Studio overview page does not itself say "low-code" nor state the Google Cloud project requirement; the Agent Platform overview page calls Agent Studio "a visual, low-code tool". Q4/Q9 rely on Agent Studio running in a Google Cloud project with IAM (consistent with the chapter and the mock bank, not re-quoted from the Agent Studio page).
- Q7: no page states how long Sessions are retained after a conversation; the question only relies on Sessions not building cross-conversation memories (Memory Bank does).

## Chapter / bank remarks
- Chapter 23: accurate against the pages fetched. Minor: the name-changes page lists "Vertex AI Vector Search 2.0 → Agent Retrieval" and "Gen AI evaluation service → Gemini Enterprise Agent Platform Evals"; the chapter's "Agent evaluation" wording may want the official name.
- Mock bank (not edited): `gcpgail-2c-search-healthcare-fhir` makes "Healthcare search" (FHIR data store) the correct answer, but the "About apps and data stores" page marks Healthcare FHIR data stores as deprecated, unavailable after 15 May 2027.
- The 2.4.x / 2.5.x mock pool (72 questions) is saturated; quiz items test other decisions or combinations (Agent Engine rename, classic ML on Agent Platform, grounding in an existing data store, STT+Translation+TTS pipeline, Sessions vs Memory Bank under a privacy constraint, data store + function, AutoML + prebuilt RAG).
