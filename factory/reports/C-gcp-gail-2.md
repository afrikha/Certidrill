# C-gcp-gail-2 — COURSE gcp-gail, chapters 14, 21, 22, 23 (English only, 2026-12-01)

## Output
- `content/gcp-gail/course/chapters/14-google-models.en.md` (1.4.1–1.4.4), `21-google-cloud-strengths.en.md` (2.1.1–2.1.7), `22-prebuilt-offerings.en.md` (2.2.1–2.2.3, 2.3.1, 2.3.2), `23-build-agents.en.md` (2.4.1–2.4.3, 2.5.1–2.5.3). No `.fr.md`, no code block, no link.
- `npx tsx factory/check-cert.ts gcp-gail 14-google-models 21-google-cloud-strengths 22-prebuilt-offerings 23-build-agents` → 0 problems for these chapters (4 remaining in the cert = other tasks' missing chapters). `content:validate` → 0 problem(s).
- Raw word counts (tables included): 1,275 / 1,465 / 1,349 / 1,737. Prose alone is near the fundamentals range; 21 and 23 are longer because they carry 7 and 6 objectives, mostly in decision tables.
- No question bank exists yet in `content/gcp-gail/questions/` (nothing to compare).

## Verified with WebFetch (2026-11-30 / 12-01)
- Google models page (Agent Platform): Gemini Pro / Flash / Flash-Lite, Gemini image (Nano Banana), Live, TTS, embeddings; Veo 3.1; Gemma 4 as managed model; Gemini 4 (Neon, Hydrogen, Carbon, Argon) listed. deepmind.google Gemini page: Gemini 4, latest Neon (Nov 2026).
- Imagen: generate, mask edit, upscale, customization; Imagen 4 GA; docs "recommend Gemini as a starting point for generating images"; many Imagen 3/4 endpoints discontinued (update before 2026-06-30); SynthID on deepmind Imagen page; available in Gemini app, Gemini API, AI Studio, Agent Platform.
- Veo (deepmind): native audio, 1080p and 4K, text/image to video, editing, SynthID; Agent Platform Media Studio; Flow, Vids, Gemini app.
- Gemma (deepmind + gemma.ai): lightweight open models from Gemini technology; devices, laptops, cloud; variants MedGemma, ShieldGemma 2, etc.
- AI Hypercomputer overview (three layers), Cloud TPU intro (ASIC, CPU/GPU/TPU guidance, TPU7x Ironwood newest).
- Agent Platform overview (Build/Scale/Govern/Optimize components; "an evolution of Vertex AI"), Model Garden overview (first-party, partner, open; MaaS vs self-deploy), ML intro page (AutoML image, tabular, forecasting), RAG Engine overview, Agent Search page (formerly Vertex AI Search), data governance page (no training without permission; Web Grounding for Enterprise).
- Gemini Enterprise overview and agents overview (Workflow Builder, Deep Research, ADK on Agent Runtime, A2A, Dialogflow; Gemini Notebook Enterprise; editions Business/Standard/Plus/Frontline/pay-as-you-go).
- Gemini app Gems help page; gemini.google subscriptions (Google AI Plus/Pro/Ultra, no "Gemini Advanced").
- workspace.google.com AI page (Gemini in Gmail, Docs, Sheets, Drive, Meet, Chat, Vids; data not used to train or for ads).
- Gemini Enterprise for CX docs (Customer Experience Agent Studio, Agent Assist, Customer Experience Insights, Commerce agents, AI Commerce Search); CCaaS solution page.
- ADK integrations page (function, MCP, OpenAPI, Google Cloud tools, plugins; Python/TS/Go/Java/Kotlin; A2A). Google AI Studio page; "Gemini Developer API vs. Gemini platform" page. Google AI Principles.

## Doubts
1. **Gems → skills**: the Gems help page says Gems will be removed from personal accounts "starting November 2026" and converted to skills. Chapter 22 teaches Gems (exam guide term) with a tip mentioning the change. Questions should not depend on Gems being available on personal accounts.
2. **"Gemini Notebook API"** (2.2.2): not found on a fetched page; the chapter only says the guide mentions its API. "Gemini Notebook (formerly NotebookLM Enterprise)" comes from the profile.
3. **Conversational Agents → Customer Experience Agent Studio** and **Conversational Insights → Customer Experience Insights**: no fetched page states the rename explicitly (CX docs list only current names; the CCaaS page still says "Conversational Agents" and "Customer Engagement Suite"). Mapping table follows the profile.
4. **Agent tool types (2.5.1)**: extensions / functions / data stores definitions follow Google's agents whitepaper (2024) from general knowledge; "plugins" is described generically (ADK has a Plugins feature). No current Google Cloud page defines the four as a set.
5. **Agent Studio = former Vertex AI Studio**: the "Name changes from Vertex AI" page failed to load (client_error); relied on the profile and the CDL report, which read it. Agent Studio is described with the overview's wording (low-code canvas for agents) plus prompt design.
6. Not re-fetched, general knowledge: Transformer (2017), "TPUs in production for about a decade", Gemini in BigQuery/Looker, Gemini Cloud Assist / Code Assist, Meet caption translation, Gemini Enterprise Google Workspace connector, Gemini Pro/Flash/Flash-Lite one-line positioning, ~1M-token context (AI Studio page says "1 million token context window"), Veo native audio "since Veo 3".
7. Cloud Video Intelligence API (2.5.2) listed with its deprecation (profile: deprecated 2026-09-14); Gemini suggested instead.
