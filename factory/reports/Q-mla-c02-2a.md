# Q-mla-c02-2a — QUESTIONS MLA-C02, domain `modeling` (English only, 2026-12-28)

## Result
- 56 files `content/mla-c02/questions/modeling/mlac02-2a-*.yaml`: 2.1.1: 7, 2.1.2: 7, 2.1.3 to 2.1.8: 6 each, 2.2.1: 6.
- 46 single, 10 multi (5 options, choose two). Difficulty: 17 easy, 28 medium, 11 hard.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-2a-`: 0 problems. All reference URLs answered 200.

## Sources
- AWS documentation pages read with `curl` (Markdown copies). No site refused access. Some guessed addresses returned 404 and are not cited. No practice assessment, sample question or third-party question site opened.
- No question depends on the batch discount percentage.

## Not verified on an AWS page (general ML knowledge)
- XGBoost against an LLM for tabular churn; weak results of trees on raw pixels; more epochs or layers increase overfitting; CNNs much slower on CPUs.
- `ml-credit-explainable`: the page supports the coefficient x value attribution of linear regression; its use for logistic regression (on the log-odds) is general knowledge.
- `fmperf-streaming-perceived`: "same total time and same tokens" is not stated on the page.
- `fm-context-whole-document`: 120 pages = about 90,000 tokens is an assumption given in the stem.
- `perf-marginal-gain`, `perf-cheapest-within-window`, `fm-smallest-passing`: invented figures, given in the stem.

## Deviations and choices
- 2.1.3 names solution templates: AWS offers them only in Studio Classic, closed to onboarding, so no question uses them. JumpStart pre-trained models are tested instead.
- No closed or preview feature is a correct answer.
- `shuffle: false` on the two questions whose options are numbered rows of a table.

## Duplicates (`python3 factory/dups.py mla-c02 0.42 80`)
Replaced by a different decision of the same objective, because batch 1a, 1b, 1c or 1d tests the same decision:

| Replaced | Same decision as | New question |
| --- | --- | --- |
| `algo-xgboost-csv-layout` (0.69) | `1a-xgboost-csv-layout` | `algo-kmeans-and-ip-insights` |
| `ft-rft-executable-reward` (0.67) | `1c-fmd-rft-reward-function` | `ft-full-training-control` |
| `svc-custom-labels-parts` (0.49) | `1d-label-custom-labels` | `svc-lex-booking-bot` |
| `algo-scale-pos-weight` (0.36, below the threshold) | `1d-imbalance-xgb-weight` | `algo-segmentation-rust-shape` |
| `rag-s3-vectors-infrequent` (not listed by the script) | `1b-s3v-infrequent-corpus` | `rag-customer-managed-vector-db` |

- After the replacements, the script lists no pair between this batch and 1a to 1d.
- Before this instruction, five questions had already been replaced because of batch 2b: RFT with rewards at 0, DPO preference pairs, fine-tuning plus RAG, reranking, prompt routing.
- Pairs left with later batches, kept here as instructed. Same decision: `rag-structured-sql` / `3b-revenue-questions-warehouse` (0.72), `fm-eu-geographic` / `3a-geo-cross-region` (0.59), `bb-custom-model-import` / `3a-cmi-llama-weights` (0.47), `bb-jumpstart-hosting-control` / `3a-jumpstart-open-weight` (0.29). Partly the same: `fmperf-priority-tier` and `fmperf-flex-dependent-steps` / `3a-service-tiers-two-workloads`, `perf-shorten-image-training` / `2b-time-early-stopping-plateau`, `perf-spot-flexible-deadline` / `2b-time-spot-with-checkpoints`.
- The two distillation questions of this batch (0.42) test different decisions: choice of the method, and choice of the teacher with prompts only.

## Incident: shared temporary folder
- The session scratchpad is shared between agents. This task wrote `gen/q1.py`, `gen/q2.py` and `gen/build.py` there while other agents used the same names, so the generator scripts of another batch may have been overwritten for a short time (and theirs overwrote this task's). This task's text was recovered from its own log and rebuilt in a private folder; its `gen/build.py` was removed.
- No repository file of another batch was written by this task. Files seen afterward: 1c 53, 2b 60, the numbers their task files ask for; their content was not checked.
