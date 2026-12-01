# Q-gcp-gail-1c — QUESTIONS gcp-gail fundamentals 1.3.3–1.4.2 (2026-11-30)

## Result
- 55 questions `gcpgail-1c-*` in `content/gcp-gail/questions/fundamentals/`: 11 per objective (1.3.3, 1.3.4, 1.3.5, 1.4.1, 1.4.2).
- Types: single 52, multi 3 (no scoring NOTE: multi is all-or-nothing for Google Cloud). Difficulty 22 / 25 / 8.
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-1c-`: 55 files, 0 problem(s).
- Overlap check: `gcpgail-1b-inf-edge-offline` (mining company, offline tablets) was too close to a first Gemma draft; replaced by `gemma-own-gpu-servers` (cost/own hardware decision).

## Verified (WebFetch, 2026-11-30)
- Agent Platform overview (final URL `docs.cloud.google.com/gemini-enterprise-agent-platform/overview`): ADK (model-agnostic, code), Agent Garden (prebuilt agents and templates), Agent Runtime (scalable runtime, long-running agents), Agent Studio (low-code visual canvas), Sessions, Memory Bank, Agent Gateway, Agent Identity, evaluation, observability. No launch stages shown: Memory Bank, Agent Gateway, Agent Identity are not used as answers.
- Model Garden overview: Google, partner (Anthropic Claude, xAI, Mistral, Meta, OpenAI) and open models (Gemma, Llama…); managed open models (MaaS) vs self-deployed.
- ai.google.dev "Gemini Developer API vs. Gemini platform": most developers should use the Developer API unless they need enterprise controls; Google Cloud service-account auth on the platform; same Gen AI SDK.
- Google models page: Pro = complex reasoning and coding; Flash-Lite = most cost-efficient, low latency; Live = real-time bidirectional streaming; Veo (video), Lyria (music), Gemma 4 / Gemma 3n (low-resource devices).
- Gemini 2.5 Flash page: text/image/audio/video in, text out; ~1M-token context; grounding with Google Search, function calling, thinking, context caching, supervised tuning; data residency (US/EU multi-regions). Note: this model retires 2026-10-20 per the page; questions don't name the version except as an example of the context window in one explanation (`gemini-long-context`).
- "Use Gemma open models": run on own hardware/devices/hosted; open weights tunable; Agent Platform recommended for end-to-end MLOps without in-house expertise, GKE for existing Kubernetes investments, Dataflow pipelines, Colab; variants Gemma 4, 3n, 3, TranslateGemma, CodeGemma, PaliGemma 2, ShieldGemma 2, TxGemma, MedGemma, T5Gemma.
- "What are AI agents?" (cloud.google.com/discover): definition, agent vs assistant vs bot, surface vs background agents, single vs multi-agent, memory, tools.
- Gemini Enterprise docs: intranet search, assistant, agentic platform; permissions-aware; connectors (Confluence, Jira, SharePoint, ServiceNow); Gemini Notebook Enterprise.
- workspace.google.com/solutions/ai: Gemini in Gmail/Docs/Sheets/Slides/Meet/Drive/Vids; Gemini Notebook (audio overviews, mind maps); data not used for training or ads; retrieves only content the user can access.
- cloud.google.com/solutions/contact-center: Gemini for CX = Customer Experience Agent Studio, Agent Assist (in-the-moment coaching, next best action), Customer Experience Insights.

## Doubts
- **Gems are being retired** (gemini.google/overview/gems: migrated to "skills"; Workspace business editions end March 2027). Objective 2.2.1 cites Gems; no question here uses them. Flag for the 2.2 task and the course.
- **Gemini Enterprise branding**: marketing page headline is "Gemini for Business"; docs still say "Gemini Enterprise" — kept the exam guide name.
- **Gemini app reference**: gemini.google/overview still mentions "Gemini Advanced"; used only for the app's general capabilities.
- `gemini-eu-data-residency` relies on data residency stated on the Gemini 2.5 Flash page; residency for newer Gemini versions was not checked one by one.
- `gemma-tradeoffs` states Gemma 3 and 4 accept images (Gemma page: Gemma 4 text/image/audio, Gemma 3 multimodal).
- "Gemma is built from the same research as Gemini" is from the course chapter and common Google wording; not re-fetched on a docs page.
- Agent Runtime "formerly Vertex AI Agent Engine" from the C-gcp-gail-1 report (release notes), not re-fetched.
