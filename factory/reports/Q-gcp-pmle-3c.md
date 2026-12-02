# Q-gcp-pmle-3c — QUESTIONS gcp-pmle, domain modeling (2026-12-01)

44 questions in `content/gcp-pmle/questions/modeling/`, prefix `gcppmle-3c-`, English only.
- Objectives: 3.2.5 = 11, 3.2.6 = 11, 3.3.1 = 11, 3.3.2 = 11.
- Types: single 35, multi 9 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing).
- Difficulty: 9 easy / 22 medium / 13 hard.
- `shuffle: false` on 3 numeric questions (hpt-parallel-deadline, hpt-parallel-quota, dist-reduction-server-sizing).
- Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-3c-` -> 44 files, 0 problem(s); `npm run content:validate -- --cert gcp-pmle --prefix gcppmle-3c-` -> 0 problem(s), 0 warning(s).
- Existing stems grepped: only `lowcode/gcppmle-1a-*` existed (BigQuery ML Gemini tuning for 1.1.5). 3.2.6 questions avoid the BigQuery tuning path and the "tune vs prompt for style in BigQuery" decision.

## Pages fetched (WebFetch, docs.cloud.google.com)
- Overview of hyperparameter tuning (canonical `/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview`): Bayesian default, GRID_SEARCH restricted to INTEGER/CATEGORICAL/DISCRETE, RANDOM_SEARCH, parameter and scale types (log needs strictly positive range), conditional parameters, `cloudml-hypertune`, charges by trial duration.
- Create a hyperparameter tuning job (`.../using-hyperparameter-tuning`): command-line arguments, maxTrialCount advice (at least 10x the number of hyperparameters), parallel trials trade-off and one cluster per parallel trial, maxFailedTrialCount behaviour when unset, **tuning jobs don't support TPUs**.
- Introduction to tuning; Tune Gemini models with supervised fine-tuning; Supervised and distillation fine-tuning for open models.
- Introduction to Cloud TPU (when to use TPU / GPU / CPU, not suited, MXU 128x128, multiples of 8/128, dynamic shapes).
- Distributed training (worker pool positions, empty `{}` to skip a pool, CLUSTER_SPEC/TF_CONFIG incl. `trial`, Reduction Server requirements and bandwidth sizing, n1-highcpu-16 = 32 Gbps).
- Configure compute resources for serverless training (GPU types, region availability, reservations, Spot VMs, DWS, boot disk 100–64,000 GB).

## Doubts
- **Reference titles**: only the hyperparameter tuning overview title was seen in full ("... | Gemini Enterprise Agent Platform | Google Cloud Documentation"). Other titles = H1 returned by the fetch + the same suffix (assumed). Several URLs are the old `vertex-ai/...` paths that were fetched successfully; their canonical `gemini-enterprise-agent-platform/...` path was not confirmed (curl was not available to read the canonical link).
- **Not on a fetched page (course chapter 33 / general knowledge)**: FSDP and DDP behaviour, tensor vs pipeline parallelism and bubbles, learning-rate scaling with warm-up for larger global batches, mixed precision, input-pipeline bottleneck advice (sharded files, prefetch), "fewer larger machines" for communication, checkpoint-and-resume for distributed jobs, `MirroredStrategy`. These are long-standing, but not verified today.
- `gcppmle-3c-hpt-trial-output-path`: Agent Platform may set a per-trial `AIP_MODEL_DIR` when a base output directory is configured; the stem says the trainer writes to a fixed folder, so the answer (use the trial id from TF_CONFIG/CLUSTER_SPEC) holds, but a reviewer may prefer an `AIP_MODEL_DIR` option.
- `gcppmle-3c-hw-reservation-fixed-date`: the compute page says reservations help guarantee capacity; "serverless training can consume Compute Engine reservations" is inferred from that section.
- `gcppmle-3c-ft-evaluate-tuned-vs-base`: names "Evals" (profile name for the Gen AI evaluation service); the SFT page's post-tuning `evaluationConfig` is Preview and only for Gemini 2.5 and earlier, so the question uses a standalone Evals comparison, not that option.
- `gcppmle-3c-ft-lora-open-model` says Gemma from Model Garden: the open-model page lists Gemma 3/4 SFT; whether LoRA vs full is available for each Gemma size was not checked (question doesn't depend on it).
- Gemini model versions, preference-tuning model list and RLFT launch stage are deliberately not named.
- Correct-answer letters before shuffle: d 10, b 10, c 8, a 7 (singles); most questions shuffle.
