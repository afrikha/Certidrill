# QZ-gcp-pmle-12-ai-apis-foundation-models — notes

`content/gcp-pmle/quizzes/12-ai-apis-foundation-models.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.2.2 (q1, q3, q7), 1.2.1 (q2, q9), 1.2.4 (q4, q8), 1.2.3 (q5, q6, q10). Difficulty 1,1,2,2,2 then 3 ×5. Positions 6–10: single ×3, multi ×2 (q7, q9). Multi is all-or-nothing in the blueprint, so there is no scoring NOTE.

## Chapter vs current docs (fix in the chapter, not done here)

- **Tuning methods and models.** "Introduction to tuning" lists these models for supervised fine-tuning: Gemini 3.8 Flash, 3.5 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 2.5 Pro, 2.5 Flash and 2.5 Flash-Lite. Preference tuning is listed only for 2.5 Flash and 2.5 Flash-Lite. RLFT is listed for 3.5 Flash and 3.1 Flash-Lite. The chapter says SFT is on "several Gemini 2.5, 3.x Flash and Flash-Lite versions". Add 2.5 Pro. The page doesn't state the launch stage of preference tuning or RLFT, so the chapter should not present them as GA without checking. No quiz answer relies on them.
- **Dataset sizes.** The page recommends hundreds to thousands of examples for SFT and of preference pairs for preference tuning, and dozens to a few hundred prompts for RLFT. The chapter gives only the SFT figure.
- **Consumption options.** The page adds a **Deferred tier**: asynchronous execution on the Interactions API for agent loops, up to 24 hours, at a discounted rate. The chapter doesn't mention it. Flex PayGo appears not to support Gemini 4 models. The 1-year Provisioned Throughput commitment is priced 26 % below 1-month (the chapter only says "longer commitments cheaper").
- **Priority PayGo.** It is available on the `global`, `us` and `eu` endpoints, with the `X-Vertex-AI-LLM-Shared-Request-Type: priority` header. Organization baseline limits are 10M TPM for Pro and 50M TPM for Flash/Flash-Lite. Excess traffic is downgraded to Standard PayGo only when no priority capacity is left. The chapter could add the EU/US multi-region availability, which q8 relies on.
- **Self-deployed partner models.** "Overview of self-deployed models" says their weights can't be exported and only the shared public endpoint is supported. The chapter's table says self-deployment suits "private networking". That's true for open models, but not for self-deployed *partner* models. Qualify it. q9 uses this.
- **Video generation.** "Generate videos with Agent Platform" lists **Gemini Omni** alongside Veo for video generation. It names Veo 3.1 and gives no launch stage. The chapter mentions only Veo. q2 avoids offering Gemini Omni as an option.
- **Grounding sources.** The grounding navigation lists Google Search, Google Maps, Agent Search, your own search API, RAG, Elasticsearch, Parallel and Exa web search, and Web Grounding for Enterprise. The chapter's "RAG Engine, Vector Search, BigQuery vector search" is narrower. Check the current names (the page shows "Agent Search", not "Vertex AI Search").
- Confirmed as written: Document AI processors (Enterprise Document OCR with handwriting, 200+ languages and quality assessment; Form Parser; Layout Parser; Custom Extractor; pretrained parsers); Vision API features; Model Garden organization policy; Hugging Face scanning; exponential backoff and Provisioned Throughput plus PayGo against 429 errors; global endpoint capacity pool; parameter-efficient versus full fine-tuning.

## Doubts / not verified on a fetched page

- q5: embedding model tuning appears in the navigation of "Introduction to tuning" ("Tune text embeddings models"), but I didn't fetch its page. The need to re-embed the corpus after tuning is inferred, because the vector space changes.
- q6: "Gemini SFT accepts image examples" comes from the SFT sub-page list (image) on the tuning page. I didn't check whether every Flash version supports image tuning. The stem says only "a Gemini Flash model".
- q7: the claim that object localization "can't distinguish the chain's designs" relies on the features list ("general label and bounding box annotations"). The AutoML beginner's guide confirms that object detection is trained on images annotated with labels *and* bounding boxes, but the fetched excerpt doesn't say explicitly that the output is bounding boxes.
- q8: Priority PayGo "generally" supports the `eu` endpoint, and the page warns that some models may not support all endpoints. The stem says a Gemini Flash model, and the page lists Flash models as supported.
- q2: the fetched pages don't confirm that Gemma generates only text (the distractor explanation). This is standard knowledge.
- Imagen's retirement (chapter: June 30, 2026) was not re-verified. No question uses Imagen.

## Design notes

- I avoided the decisions of the 35 mock questions on 1.2.x. The new decisions are: Form Parser; Veo for text-to-video; Enterprise OCR quality assessment; a 1-year Provisioned Throughput term; embedding tuning for a retrieval problem; image SFT against Vision labels, preference tuning and grounding; text detection plus AutoML object detection for own classes; Priority PayGo on the EU endpoint (no commitment, residency); the limits of self-deployed partner models (no weight export, public endpoint only); and tuning for format combined with grounding for changing rules.
- No Preview or deprecated feature is a correct answer.
