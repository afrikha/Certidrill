# Q-mla-c02-2c — QUESTIONS MLA-C02, domain `modeling`, 2.3.3 to 2.3.10 (English only, 2026-12-28)

## Result
- 48 questions, 6 for each objective from 2.3.3 to 2.3.10. Types: 40 `single`, 8 `multi`. Difficulty: 13 easy, 25 medium, 10 hard.
- `factory/validate.ts` with the prefix `mlac02-2c-`: 0 problems.
- Every reference was fetched on AWS documentation on 2026-12-28 (Markdown copies with `curl`, titles from the HTML pages). No site refused access. No practice assessment, sample question or third-party question site was opened.

## Replacements after the comparison with the other batches
- Removed: `tuning-random-seed`, `prompt-version-production`, `mlflow-app-run-tracking`, `evidently-data-drift` and the 8 other questions on 2.3.1 and 2.3.2. I had written these two objectives by mistake; they belong to batch 2b.
- Replaced (same decision as a question of another batch):

| Removed | Close to | Replacement |
| --- | --- | --- |
| `rerank-position` | 2b `ret-rerank-candidates` | `recall-and-mrr` |
| `hybrid-search-part-numbers` | 2b `ret-hybrid-part-numbers` | `faithful-but-incorrect` |
| `underfitting-remedies` | 2b `fit-underfit-reduce-reg` | `nan-same-batch` |
| `xgboost-early-stopping` | 2b `time-early-stopping-plateau` | `gradient-clipping-spikes` |
| `custom-metric-definitions` | 2b `amt-custom-metric-regex` | `checkpoint-optimizer-state` |
| `time-series-split` | 1d `bias-ordered-split` | `metrics-per-segment` |
| `human-review-callback` | 1d `label-review-callback` | `human-review-sampling` |
| `rater-agreement` | 1d `label-low-agreement` | `human-job-prerequisites` |

- The first three were found by `factory/dups.py`; the last five were found by reading the answers of the other batches (their similarity is below the threshold).
- `dups.py mla-c02 0.42 60` still lists `precision-recall-calculation` with 2a `algo-scale-pos-weight` (0.42): same vocabulary, different decisions (a calculation, a hyperparameter).
- Kept, although the subject is near: `gpu-input-bottleneck` (one loading process, idle CPU cores; 2b `time-cpu-bottleneck-hetero` has a saturated CPU and another answer), `human-eval-external-models` (human job, two models; 1d `integrity-judge-pairs` uses a judge model).

## Not verified on an AWS page (general ML knowledge)
- 2.3.5: `learning-rate-divergence`, `gpu-input-bottleneck`, `nan-same-batch`, `checkpoint-optimizer-state` (loss of the Adam and scheduler state), and when to clip gradients. The references cover the tools, metrics and hyperparameters, not the diagnosis.
- `judge-model-bias` (position and family bias), `human-review-sampling` (random sample of accepted outputs), `counterfactual-bias-test` (paired prompts applied to whole responses).
- `shap-global-mean-absolute` (mean absolute value as global importance), `embedding-cosine-similarity` (cosine calculation), stratification in `small-imbalanced-evaluation`.
- `recall-and-mrr`: MRR is documented for Amazon Personalize and recall@k in the Agentic AI Lens; the application of MRR to RAG is standard practice.

## Doubts
- The Amazon Bedrock page on automatic evaluation reports defines F1 as precision divided by recall, which is wrong. No question depends on it.
- The human evaluation pages of Amazon Bedrock have no closure notice, but their work teams use SageMaker AI / A2I permissions, and Ground Truth and A2I are closed to new customers. Five questions of 2.3.7 rest on this feature (`human-eval-brand-tone`, `human-eval-cors`, `likert-comparison`, `human-eval-external-models`, `human-job-prerequisites`). To watch.
- Pages of closed features are used as references for concepts only (Clarify for SHAP and stereotyping, Amazon Machine Learning for the score cut-off). Debugger appears only as a wrong option, for a company that is new to SageMaker AI.
