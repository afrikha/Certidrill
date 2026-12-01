# FIX-gcp-gail-course — correction pass, course chapters (2026-12-01)

English only (no `.fr.md` exists). 13 chapters edited, plus `factory/profiles/gcp-gail.md` (last bullet) and 9 bank questions. Ids, objectives, types, difficulty, section markers and `status: draft` kept.

Checks: `npm run -s content:validate -- --cert gcp-gail` → 629 files, 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts gcp-gail` → 0 (57/57 objectives); `npx tsx factory/check-quiz.ts gcp-gail` → 0 problem(s), 0 warning(s).

## Verified with WebFetch (2026-12-01)
- Model versions and lifecycle: gemini-2.5-pro / 2.5-flash / 2.5-flash-lite retired 2026-10-20; all Imagen models retired 2026-06-30 (upgrade gemini-2.5-flash-image); Veo 3.1 GA, Veo 2/3.0 retired. Gemini 3.1 Pro page: `gemini-3.1-pro-preview`, Public preview. Google models page: Gemini 4 (Argon, Carbon = "frontier model… deep work in complex, real-world tasks") GA; Flash = workhorse; Flash-Lite = most cost-efficient; Gemini Omni 1.2 Flash GA (video generation).
- Gemini 3.5 Flash: text/image/audio/video in, text out; 1,048,576 tokens; GA. Content generation parameters: Gemini 3.6 Flash+ ignore custom temperature/topP/topK; 1.0 recommended start; ~4 characters per token.
- Image generation page (Gemini image models: text-to-image, interleaved image and text, editing guide; no Imagen). Content Credentials page: C2PA added automatically and signed for Gemini image, Veo, Lyria models. DeepMind Veo page: SynthID, native audio, 1080p/4K, Gemini app, Flow, Google Vids, Gemini API, AI Studio.
- Name changes from Vertex AI (58 rows): Gen AI evaluation service → Gemini Enterprise Agent Platform Evals; Vertex AI Search for Commerce → AI Commerce Search on Gemini Enterprise for CX; Media Studio → Agent Media Studio; Vector Search 2.0 → Agent Retrieval.
- Agent Garden page: Preview. Agent Gateway overview: Limited Preview on Cloud Run and cross-cloud. RAG Engine regions: GA in us-central1/us-east4 (allowlist), europe-west3/4; Preview elsewhere. Grounded Generation API: deprecated.
- About apps and data stores (Agent Search): healthcare search / FHIR data stores deprecated, unavailable after 2027-05-15.
- Vertex AI deprecations page: Feature Store (Legacy), Explainable AI, AutoML Text and Video (shut down), data labeling service.
- KPI deep-dive (Transform): adoption KPIs = adoption rate, frequency of use, session length / queries per session, query length, thumbs up/down (no abandonment rate); consistently low adoption = lack of awareness, high then dropping = lack of performance.
- Zero data retention page: no training or fine-tuning on customer data without prior permission or instruction; prompts may be logged for abuse monitoring; Grounding with Google Search stores query data up to 3 days, Web Grounding for Enterprise for zero data retention.
- Workspace admin "transition to skills": skills rolled out from 2026-10-13; Business/Enterprise no sooner than 2027-03-01; converted skills keep names, instructions, files, sharing.
- Gemini Notebook docs: "Gemini Notebook Enterprise is renamed to Gemini Notebook for business". Gemini Enterprise overview: editions Business, Standard, Plus, Pay-as-you-go, Frontline. A2A agent registration page: Preview.
- saif.google: SAIF map = four component areas (Data, Infrastructure, Model, Application) plus a separate agents diagram. Model Armor overview: standalone or part of Security Command Center. ai.google/principles: "substantially outweigh".
- Unstructured data page: IoT sensor streams and raw event logs unstructured; JSON/XML semi-structured; CSV structured or semi-structured; 70–90 %.
- DeepMind Gemini Diffusion page (diffusion = refining noise step by step). ML glossary: prompt tuning = learned prefix / soft prompt.
- What are AI agents: components model, tools, memory, persona; bot vs assistant vs agent.
- ADK deploy page: Agent Runtime, Cloud Run, GKE, other container platforms.
- Gemini Cloud Assist overview: Preview. Gemini for Google Cloud feature deprecations: no new Gemini Code Assist Standard/Enterprise subscriptions after 2026-10-09. Gemini for Google Cloud overview: Gemini in BigQuery, Looker, Data Studio, Colab Enterprise.

## Chapter changes
- 00: product-name table (Gemini Notebook for business, Gems → skills, Evals, Imagen → Gemini image models); "never correct" list extended; image/video keyword and pair updated.
- 11: diffusion definition without the Imagen/Veo claim; prompt tuning = learned prefix; Model Monitoring v1 GA / v2 Preview; Feature Store = new BigQuery-based one, not Legacy; modality and cost rows without Imagen / Pro.
- 12: sensors and logs moved per Google's unstructured-data page; CSV nuance; 70–90 % share.
- 13: Imagen row → Gemini image models (Imagen retired); agent elements = model, tools, memory, persona plus plan/act/observe loop and bot/assistant/agent; Agent Garden marked Preview; Gems → skills.
- 14: Gemini tiers rewritten (no GA Pro model, Exam trap); Imagen section → retired family + Gemini image models + Content Credentials; Veo: SynthID (DeepMind) + Content Credentials, Agent Media Studio; choosing table and key points; Gemma deployment without unverified Cloud Run.
- 21: DeepMind attribution without Imagen; SynthID → Content Credentials; Gemini in BigQuery/Looker/Data Studio/Colab; Code Assist (no new subscriptions) and Cloud Assist (Preview) stated; Model Garden list; ADK languages incl. Kotlin; Agent Gateway stage; drag-and-drop claim removed.
- 22: Gems/skills timeline; Gemini Notebook for business, API Preview; A2A registration Preview (Dialogflow registration dropped, stage unverified); pay-as-you-go edition; Agent Search app types (healthcare deprecated, custom recommendations Preview); AI Commerce Search placement; Web Grounding for Enterprise reason; CX table without unverified items (drag-and-drop, live translation, AI Coach/Trainer, email/social channels, CRM list); CCAI Platform name.
- 23: Agent Garden / agent design Preview; Agent Gateway Limited Preview; Evals name; RAG Engine regional stage; grounded generation removed from building blocks (check grounding instead); ADK on Cloud Run/GKE; name table +2 rows; Model Garden list.
- 31: Evals name; retirement dates "extended, never moved earlier"; automatic-upgrade row generic.
- 32: grounded generation API deprecated; RAG Engine stage; Web Grounding for Enterprise / 3-day retention; safety "no blocking"; Exam tip on sampling restrictions (Gemini 3.6 Flash+).
- 41: image solution → Gemini image models; adoption KPIs fixed (no abandonment rate); adoption-trend Exam tip (needed by quiz Q10 and gcpgail-4a-measure-adoption-drop-pattern).
- 42: SAIF map four areas + agents diagram; Model Armor purchase options.
- 43: "substantially outweigh"; data-use wording (permission or instruction, abuse logging); provenance = Content Credentials + SynthID (Veo); explainability sentence reworded.

## Bank questions changed
- offerings/gcpgail-2c-search-healthcare-fhir — rewritten: custom search over website + unstructured documents is correct; healthcare search distractor explained as deprecated (2027-05-15).
- fundamentals/gcpgail-1c-gemini-pro-reasoning, gcpgail-1a-performance-deep-reasoning-pro — correct option "frontier Gemini model" instead of Pro; explanation states no GA Pro model; reference to model versions page.
- fundamentals/gcpgail-1c-gemini-flash-lite, gcpgail-1a-cost-high-volume-flash-lite, gcpgail-1a-balanced-choice-retail-chat — Pro distractors → frontier model.
- fundamentals/gcpgail-1c-gemini-multimodal-input — retired 2.5 Flash reference → 3.5 Flash; Imagen distractor marked retired.
- offerings/gcpgail-2a-adk-deployment-choice — reference → ADK "Deploying Your Agent" page (states Agent Runtime, Cloud Run, GKE).
- offerings/gcpgail-2a-gemini-cloud-assist — rewritten (Cloud Assist is Preview: launch-stage statement question).
- offerings/gcpgail-2a-gemini-code-assist — rewritten (new Standard/Enterprise subscriptions not sold since 2026-10-09: lifecycle statement question).

## Not fixed / doubts
- Lengths unchanged in practice (1,052–1,871 words, 19,982 total), above the 600–1,200 fundamentals target; tables carry most words. Not tightened: removing table rows would drop exam points.
- Quiz `14-google-models` still uses "Gemini Pro" in two distractors (quiz files out of scope); a later quiz pass could rename it "the most capable tier".
- Veo 3.1 docs page could not be fetched (client_error twice); Veo facts rely on the DeepMind page, model versions page and Content Credentials page.
- Gemini 4 Neon/Hydrogen/Carbon: GA on the Google models page but "shorter availability" on the model versions page; the course says "frontier Gemini 4 models" without a version.
- Dialogflow agent registration stage in Gemini Enterprise not checked; removed from the chapter.
- Bank questions on Gemini in Looker / Data Studio / Colab Enterprise left as is (no Preview label on the overview page).
