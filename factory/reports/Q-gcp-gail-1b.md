# Q-gcp-gail-1b — QUESTIONS gcp-gail, fundamentals 1.2.1–1.3.2 (2026-12-01)

## Result
- 55 questions in `content/gcp-gail/questions/fundamentals/gcpgail-1b-*.yaml`, English only, `status: draft`.
- 11 per objective (1.2.1, 1.2.2, 1.2.3, 1.3.1, 1.3.2); single 52 / multi 3 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty 22 easy / 25 medium / 8 hard (40 / 45 / 15 %).
- `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-1b-` → 55 files, 0 problem(s).

## Sources fetched (2026-12-01)
- What is Unstructured Data? (cloud.google.com/discover/unstructured-data): definitions, semi-structured examples, storage, Gartner 70–90 % estimate.
- What is Supervised Learning? / Supervised vs. unsupervised learning (cloud.google.com/discover): features and labels, semi-supervised process, labeling effort.
- What are foundation models?: self-supervised pre-training without manual labels.
- Prompt Engineering for AI Guide: zero-shot, few-shot.
- Prepare supervised fine-tuning data for Gemini models (Agent Platform): prompt/response pairs, start at about 100 examples, quality over quantity.
- Preparing and curating your data for machine learning (Google Cloud Blog): relevance, completeness (systematic missing values cause bias), consistency.
- Auto data quality overview (Knowledge Catalog, formerly Dataplex Universal Catalog, renamed 2026-04-10): quality dimensions.
- What is a Data Lake?, Document AI overview.
- Introduction to Cloud TPU (CPU / GPU / TPU fit lists), AI Hypercomputer overview (hardware, open software, Flex-start / Spot / Reservations).
- Model Garden page (200+ models; first-party, open, third-party), Overview of models on Agent Platform (Gemini Flash / Flash-Lite, Gemini Embedding, Lyria, Veo, TTS models), Use Gemma open models (MedGemma etc., deployment targets), Agent Platform overview.

## Overlap with other batches
- The 1a, 1c and 1d batches were written at the same time in the same folder. After grepping their stems, 11 of my first drafts were replaced because they tested the same decision with the same answer (Gemma on own servers, MedGemma, Gemini multimodal input, Flash-Lite for volume, Model Garden against lock-in, layer of Veo/Gemini, self-supervised pre-training, semi-supervised learning, customer segmentation, exact calculation with SQL, tuning-data format).
- Close but kept: `gcpgail-1b-lu-few-shot-instead` (choose few-shot prompting when labels are scarce) vs `gcpgail-1a-prompt-engineering-no-training` (name the technique); `gcpgail-1b-inf-edge-offline` (run on the device because there is no network) vs `gcpgail-1c-gemma-3n-mobile` (pick a Gemma variant).

## Doubts
- **Launch stages not verified** for Lyria and Gemini text-to-speech models (they are listed on the Agent Platform model overview, but the fetched part showed no stage). `mod-lyria-music` and `mod-tts-narration` depend on these offerings being GA. The TTS question names only the model type, and the Text-to-Speech API is GA.
- **Imagen** does not appear on the fetched part of the Agent Platform model overview (image generation is listed as "Nano Banana"). The Model Garden page still lists Imagen. Imagen appears only as a distractor here.
- The **data accessibility characteristics** (availability, cost, format) follow the exam guide's wording. No fetched Google page groups them like this, so the references for those questions back the examples, not the grouping.
- The five-layer model and the "higher layer = faster value, less control" trade-off (`inf-control-tradeoff`, `inf-not-needed-workspace`) come from the course chapter (Coursera source). No fetched Google Cloud docs page states them, so the references point to AI Hypercomputer and the Agent Platform overview.
- **Gemini on-premises**: `mod-who-pretrains` and the Gemma distractors say Gemini weights cannot be downloaded. Gemini on Google Distributed Cloud exists, so no option says Gemini cannot run on-premises.
