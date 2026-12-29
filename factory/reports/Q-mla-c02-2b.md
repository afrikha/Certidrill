# Q-mla-c02-2b — QUESTIONS MLA-C02, domain `modeling` (English only, 2026-12-28)

## Result
- 60 questions, prefix `mlac02-2b-`: 6 for each of 2.2.2 to 2.2.9, 2.3.1 and 2.3.2.
- Types: 50 single, 10 multi (2 correct of 5). Difficulty: 18 easy, 29 medium, 13 hard. Correct options of the singles: a 12, b 12, c 13, d 13.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-2b-`: `0 problem(s)`.

## Replacements after `factory/dups.py mla-c02 0.42 60`
Same decision as a question of 1a or 1c, replaced by another decision of the same objective:

| Removed | Repeated | New question |
| --- | --- | --- |
| `cust-rft-verifiable-sql` | `1c-fmd-rft-reward-function` | `cust-advanced-prompt-optimization` |
| `cust-distill-invocation-logs` | `1c-fmd-distillation-invocation-logs` | `cust-rft-zero-rewards` |
| `ret-reduce-dimensions` | `1c-emb-dimension-reduction` | `ret-hierarchical-fewer-results` |
| `ret-hierarchical-context` | `1c-rag-hierarchical-context` | `ret-chunk-overlap-boundary` |
| `ret-parser-charts-tables` | `1c-rag-fm-parser-custom-prompt` (found by reading, below the threshold) | `ret-choose-embedding-model` |
| `time-fast-file-startup` | `1a-training-disk-full` | `time-warm-pool-iterations` |

- No pair with 1a, 1b, 1c or 1d remains at 0.36 or above. Batch 2a had no file yet: run the script again when it is written.
- Pairs with 2c left as they are, as instructed: `ret-rerank-candidates`, `ret-hybrid-part-numbers`, `fit-underfit-reduce-reg`. Below the threshold, also compare `amt-custom-metric-regex` with `2c-custom-metric-definitions` (0.37).
- One pair inside this batch (0.44): `amt-random-max-parallel` and `exp-amt-random-seed`. Both answers name random search, but the decisions differ (parallelism, reproducibility).

## Sources
- AWS documentation pages read with `curl` (Markdown copies of docs.aws.amazon.com). Reference titles are taken from the first heading of these copies, not compared with the live HTML pages. No site refused access; some guessed addresses returned 404 and were not used.
- No practice assessment, sample question or third-party site opened.

## Not verified on an AWS page (general ML knowledge)
- Bagging and boosting (independence, variance, bias); voting and error diversity (`ens-bagging-variance`, `ens-voting-diversity`).
- Cascade of a small and a large model by confidence (`ens-confidence-cascade`). Its references cover related AWS features, not this pattern.
- Gradient accumulation (`hyp-gpu-out-of-memory`); dropout (`fit-overfit-regularize`); effect of a learning rate that is too low (`hyp-learning-rate-too-low`).
- Factor of the linear scaling rule and use of a warmup (`hyp-scale-lr-with-gpus`): AWS says to raise the learning rate when the global batch grows.
- DPO trained on preferred and rejected answers (`cust-dpo-preferences`): the AWS pages read name the technique without describing the data.
- Vectors of two embedding models are not comparable; similarity scores have a scale specific to each model (`ret-choose-embedding-model`).
- Concept drift, majority of the reasoning on stale baselines and simple baselines (`drift-concept-same-inputs`, `drift-stale-baseline`, `drift-naive-baseline`).
- Sources of randomness in training and pinned library versions (`exp-same-params-different-result`).

## Doubts for the reviewer
- `exp-mlflow-app-serverless`: AWS documents a size for tracking servers and none for MLflow Apps. "No size to choose" is deduced from this.
- `exp-amt-random-seed`: AWS says "up to 100 %" reproducibility for random search and Hyperband, and only improved reproducibility for Bayesian optimization.
- `fit-forgetting-model-merge`: the stem says "a foundation model" to avoid a brand, but the configurable merge is documented for Amazon Nova supervised fine-tuning only.
- `drift-endpoint-open-source`, `drift-stat-tests-no-labels`: they rely on Evidently AI, an open-source tool that AWS documents as a replacement for Model Monitor. Perhaps more precise than the exam.
- `fit-overfit-regularize`, `fit-underfit-reduce-reg`, `fit-l1-sparse-features`: some references are Amazon Machine Learning pages (service closed), used for the concept only.
- `drift-stale-baseline` cites the Model Monitor page on baselines (closed to new customers) for the principle only.
- `ens-autopilot-ensembling`: the Autopilot interface has moved to SageMaker Canvas; the question tests the training mode, not the interface.

## Deviations
- 13 hard and 29 medium questions instead of 12 and 30.
- `hyp-steps-calculation` has `shuffle: false`, to keep the numbers in ascending order.
