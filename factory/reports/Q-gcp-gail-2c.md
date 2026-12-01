# Q-gcp-gail-2c — QUESTIONS gcp-gail, domain offerings (2.3.1, 2.3.2, 2.4.1, 2.4.2, 2.4.3)

## Output
- 60 files `content/gcp-gail/questions/offerings/gcpgail-2c-*.yaml`, English only, `status: draft`.
- 12 per objective; single 57, multi 3 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty 24 / 27 / 9 (40 / 45 / 15 %). Correct positions a 13, b 15, c 16, d 13 (+ ac, ad, bd).
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-2c-` → 60 files, 0 problem(s); `content:validate --cert gcp-gail` → 0 problems, 0 warnings.
- No other gcp-gail question touched these objectives when the batch was written (only `fundamentals/` existed).

## Pages fetched (2026-12-01) and used as references
Agent Search product page (cloud.google.com/enterprise-search) and docs introduction ("Vertex AI Search is being renamed to Agent Search"; app types custom / media / healthcare search, custom recommendations = Preview); builder APIs page (Layout Parser, Embeddings, Vector Search, ranking, grounded generation, check grounding); Grounding overview, Grounding with Google Search, Web Grounding for Enterprise; Gemini Enterprise for CX docs home; CX Agent Studio docs ("evolution of Dialogflow CX", partner CCaaS connections) and product page; Customer Experience Insights docs; CCAI Platform (CCaaS) solution page; Agent Platform overview; Model Garden overview; Choose a training method (AutoML vs custom training vs BigQuery ML); RAG Engine overview; ADK; Scale your agents (Agent Runtime: ADK, LangChain, LangGraph, AG2, LlamaIndex); Agent Studio overview; Gemini Enterprise agents overview (admins register ADK agents on Agent Runtime, A2A agents; Workflow Builder).

## Doubts
1. **Renamed CX products**: no fetched page says explicitly that Conversational Agents became Customer Experience Agent Studio or that Conversational Insights became Customer Experience Insights (CX Agent Studio docs say it is "the evolution of Dialogflow CX"; the Insights docs page does not mention the old name). Questions use the current names and cite the guide names in explanations, following the profile.
2. **Contact Center as a Service**: the solution page is titled "Contact Center AI (CCAI) Platform" and calls itself a CCaaS; it lists voice, chat, SMS, web/mobile SDKs, not email. Options say "Google Cloud Contact Center as a Service"; the question mentions voice, chat and SMS only.
3. **Agent Assist features** (suggested responses, knowledge assist, summarization, live translation, coaching): taken from the Gemini Enterprise for CX docs home and the Agent Assist navigation; the Agent Assist basics page and the product page could not be fetched (client error / 404).
4. **RAG Engine regions**: the overview marks most regions Preview and the GA regions (us-central1, us-east4) as allowlisted. RAG Engine is used as a correct answer (gcpgail-2c-rag-engine-control) as the exam guide's "RAG APIs" offering; worth re-checking its launch stage.
5. **Web Grounding for Enterprise**: launch stage not stated on its page, so it is never a correct answer (not used as an option).
6. **AutoML for text shut down**: stated from the profile, not re-fetched (training-method page lists AutoML image and tabular only).
7. **Grounding with Google Search** page does not claim hallucination reduction explicitly; questions only say it gives fresh public information with source links.
8. **Agent Garden / Agent Registry / Agent Gateway / Agent Identity / agent evaluation**: descriptions from the Agent Platform overview only (no Preview label shown there); not checked on each component's own page.
