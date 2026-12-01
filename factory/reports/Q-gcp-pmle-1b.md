# Q-gcp-pmle-1b — 35 questions, objectives 1.2.1–1.2.4 (2026-12-01)

Files: `content/gcp-pmle/questions/lowcode/gcppmle-1b-*.yaml` (English only).
Counts: 1.2.1 = 9, 1.2.2 = 9, 1.2.3 = 9, 1.2.4 = 8. Types: single 28, multi 7 (5 options, "Choose two.", no scoring NOTE because `multi` is all_or_nothing). Difficulty: 8 easy / 17 medium / 10 hard.
Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-1b-` -> 35 files, 0 problem(s); `content:validate --cert gcp-pmle` -> 0 problem(s), 0 warning(s).
Overlap: no existing 1.2.x questions (only `gcppmle-1a-*` on 1.1.x, written in parallel).

## Pages fetched (docs.cloud.google.com)
Overview of Model Garden; Overview of self-deployed models (open-models/use-open-models); Gen AI evaluation service overview; Document AI Processor list; Cloud Vision Features list; Google translation offerings (Translation editions); Introduction to tuning; Grounding overview; Generate videos with Agent Platform; Consumption options; Context caching overview; Batch inference with Gemini; Provisioned Throughput overview (body mostly truncated).

## Doubts
- Reference titles: pages under `vertex-ai/generative-ai/docs/...` now render as "... | Gemini Enterprise Agent Platform | Google Cloud Documentation"; for `open-models/use-open-models`, `grounding/overview`, `video/overview` and `models/evaluation-overview` only the H1 was visible, so the suffix is assumed. The use-open-models URL seems to land on "Overview of self-deployed models".
- Launch stages of Standard/Priority/Flex PayGo, preference tuning and RLFT are not stated on the fetched pages. Flex PayGo is a correct answer (gcppmle-1b-flex-paygo-annotation); preference tuning and RLFT are distractors only. A new "Deferred tier" consumption option (Interactions API, up to 24 h) exists; not used.
- Provisioned Throughput shortest term (1 week) and default spillover to Standard PayGo come from the Consumption options page; PT for partner models not verified (not used as correct).
- Cloud Translation: the editions page lists glossaries, document and batch translation under Advanced without explicitly saying Basic lacks them; the explanation of the Basic distractor is worded accordingly.
- Self-deployed partner models: license via Cloud Marketplace, run on Compute Engine reservations/CUDs, weights not exportable (fetched). Gemini tuned weights not exportable: from knowledge.
- Imagen (retired per the course chapter) is never used; Veo first-and-last-frames is used (capability listed on the video overview; launch stage per Veo version not checked). Gemini Omni video models now also exist.
- AutoML text classification used as a "shut down" distractor per the profile.
- Vision face detection: page states individual facial recognition is not supported (used in vision-face-blur).
