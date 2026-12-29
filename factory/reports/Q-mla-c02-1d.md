# Q-mla-c02-1d — QUESTIONS MLA-C02, domain `data`, objectives 1.3.2 to 1.3.7 (2026-12-28)

## Result
- 42 files `content/mla-c02/questions/data/mlac02-1d-*.yaml`, English only, `status: draft`: 7 per objective.
- 35 single, 7 multi (6 with 2 correct of 5, 1 with 3 correct of 6). Difficulty: 11 easy, 22 medium, 9 hard. Correct option of the singles: a 9, b 9, c 9, d 8.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-1d-`: 42 files, 0 problem(s).

## Sources
- AWS documentation pages read with `curl` (Markdown copies) on 2026-12-28. Every cited page was fetched, and its title was compared with the page. No site refused access; some guessed addresses returned 404 and were not used. No practice assessment, sample question or third-party question site was opened.

## Closed services
- SageMaker Clarify, Model Monitor and Ground Truth appear only as wrong options, with the reason. The Clarify metric pages and the Ground Truth pages are cited for the formulas and the labeling principles (consolidation, active learning, instructions); they carry the closure notice.
- `label-custom-labels`: no closure notice for Rekognition Custom Labels was found on its pages or on the Rekognition availability page (which lists streaming video and bulk image analysis).

## Not verified on an AWS page (general ML knowledge)
- Reading of Cohen's kappa; control items and weighting of annotators by accuracy (AWS only describes consolidation that estimates parameters per worker).
- Proxy variables; shuffling between epochs; SMOTE on pixels or token IDs; paraphrases for a rare text class.
- Embedding similarity to find reworded duplicates; masking of outliers by the z-score (checked by calculation: 10 equal extreme values out of 200 give a z-score of about 4.4).
- `integrity-truncated-responses`: the `stopReason` value `max_tokens` is documented; the effect on the fine-tuned model is a deduction.
- `integrity-conversation-format`: the role order is documented for Amazon Nova; the rejection of an empty response is a quality rule, not a documented validation error. The explanation says so.

## Doubts
- `label-augmented-manifest` does not mention the input mode, because AWS pages disagree on File mode.
- `integrity-judge-pairs` uses 900 pairs: the page gives a maximum of 1,000 prompts per job. Update it if the limit changes.

## Deviations
- 11 easy questions (26 %) instead of 30 %, 9 hard (21 %).
- The code samples and hyperparameter settings were not run.
