# Q-gcp-gail-1a — QUESTIONS gcp-gail, domain fundamentals, prefix gcpgail-1a- (2026-12-01)

## Result
- 57 questions in `content/gcp-gail/questions/fundamentals/`: 1.1.1 = 12, 1.1.2 = 12, 1.1.3 = 11, 1.1.4 = 11, 1.1.5 = 11.
- Types: single 54, multi 3 ("Choose two.", 5 options, no scoring NOTE because `multi` is all_or_nothing). Difficulty 23 / 26 / 8 (40 / 46 / 14 %). Correct single positions a 13, b 13, c 14, d 14.
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-1a-`: 57 files, 0 problem(s). `npm run content:validate -- --cert gcp-gail --prefix gcpgail-1a-`: 0 problem(s), 0 warning(s).
- No existing gcp-gail stems on 1.1.x when the batch started; the parallel `gcpgail-1d-*` batch (Imagen / Veo, 1.4) was checked, and this batch avoids Veo/Imagen product-choice scenarios.

## Verified (WebFetch, 2026-12-01)
- ML approaches: "What is Machine Learning?", "Supervised vs. unsupervised learning" (incl. semi-supervised pseudo-labels), "What is reinforcement learning (RL)?" (agent, reward, policy, cumulative reward).
- Concepts: "What is AI?", "What is NLP?", "LLMs with Google AI", "What are foundation models?" (self-supervised pre-training, fine-tuning, alignment with RLHF/DPO, Gemma open-weight), "Multimodal AI", "Prompt Engineering for AI Guide", Google for Developers generative AI glossary (prompt tuning / soft prompt, parameter-efficient tuning).
- Lifecycle tools: Pub/Sub, Dataflow, Choose a training method (AutoML codeless; custom training, Ray, BigQuery ML with SQL), Introduction to ML in BigQuery, Model Registry, Model Monitoring (v1 GA, v2 Preview — questions rely only on v1 skew/drift alerts on endpoints), Pipelines, inference overview.
- Model choice: Google models page (Pro / Flash / Flash-Lite positioning, 1M-token context on Pro, Gemma open), Model Garden overview, zero data retention page (no training on customer data without permission).

## Doubts
- **Imagen appears discontinued**: the Firebase AI Logic migration page says "All Imagen models shut down on August 17, 2026", the Agent Platform image page lists Imagen 3/4 endpoints as discontinued (replacement Gemini image models), and the Agent Platform model lists no longer mention Imagen. The exam guide (1.4.3) and the profile still treat Imagen as current; the parallel 1d batch uses Imagen as a correct answer. Imagen is never used in this batch. Worth checking before publishing the 1d batch and adding to the profile's last bullet.
- **Prompt tuning**: tested as a concept (glossary definition); Agent Platform's tuning page lists supervised fine-tuning, preference tuning and RL fine-tuning but not prompt tuning, so no question presents it as an Agent Platform feature.
- **Diffusion models**: no Google Cloud documentation page defining them was found (cloud.google.com/discover/what-are-diffusion-models is 404), so no question tests the diffusion definition.
- **Lifecycle stage → tool mapping** (1.1.3) built from product pages; Google publishes no single page mapping the guide's five stages.
- Batch inference "without an endpoint": standard behaviour, but the fetched overview page only showed it through navigation, not body text.
