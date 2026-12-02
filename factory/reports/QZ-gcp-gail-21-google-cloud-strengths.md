# QZ-gcp-gail-21-google-cloud-strengths — report

File: `content/gcp-gail/quizzes/21-google-cloud-strengths.yaml` (10 questions, 8 single + 2 multi, all 7 objectives covered). Check: 0 problem(s), 0 warning(s).

## Facts verified (WebFetch, 2026-12-01)
- AI Hypercomputer layers, TPU/GPU/CPU guidance incl. "ultra-large embeddings" (AI Hypercomputer overview, Introduction to Cloud TPU).
- Gemma open weight, Gemini first-party (Model Garden page, Use Gemma open models).
- Google Cloud Marketplace: validated AI agents incl. for Gemini Enterprise; qualifying purchases draw down commitments.
- Safety page: system instructions guide behavior (brand voice, topics to avoid); content filters cover harm categories, responses only.
- Agent Studio: compare instructions and models side by side. ADK: MCP tools via McpToolset (adk.dev); ADK uses Gemini or any Model Garden model (Build page).
- RAG Engine = "configurable managed RAG service" (Grounding overview). Natural Language API sentiment analysis (Basics page); NL API listed as pre-trained API in Model Garden.

## Doubts / chapter issues
- Chapter 2.1.2 cites "SynthID watermarking"; the current Safety (Responsible AI) page does not mention SynthID and instead lists Content Credentials (C2PA) for Gemini 3 Pro Image images. The old verify-watermark page (Imagen on Vertex AI) still exists but its title and stage could not be read. Not used in the quiz; the chapter row may need updating.
- Chapter says ADK is available in Python, Java, Go, TypeScript; the ADK MCP page also lists Kotlin.
- Chapter 2.1.6 "Governed agents" (Agent Identity, Agent Registry, Agent Gateway): the Govern page shows no launch stage for them (cross-cloud Agent Gateway is Limited Preview; token management policies "coming soon"). Not used as an answer.
- Chapter attributes Gemini, Imagen, Veo to Google DeepMind; the Google models page fetched doesn't name DeepMind (bank cites deepmind.google). Quiz avoided the claim.
- The Build page doesn't name Cloud Run or GKE as ADK deployment targets (bank question gcpgail-2a-adk-deployment-choice relies on it; worth rechecking).
- Q10: Customer Experience Insights as a distractor rests on it being designed for contact-center conversations, not website reviews.
