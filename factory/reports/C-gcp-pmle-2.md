# C-gcp-pmle-2 — course chapters 22, 31, 32, 33 (2026-12-01)

Files: `content/gcp-pmle/course/chapters/{22-notebooks-experiments,31-model-product-choice,32-model-training,33-training-hardware}.en.md` (English only).
Check: `npx tsx factory/check-cert.ts gcp-pmle 22-notebooks-experiments 31-model-product-choice 32-model-training 33-training-hardware` -> 0 course problems for these chapters; `content:validate` 0 problem(s).
No questions exist yet in `content/gcp-pmle/questions/` (nothing to grep).

## Pages fetched (docs.cloud.google.com)
- Vertex AI name changes (Workbench, Colab Enterprise, Experiments, Evals, Pipelines, Model Registry, Managed/Serverless Training, Ray, Managed Training Clusters).
- Introduction to Agent Platform Workbench; Choose a notebook solution; Introduction to Colab Enterprise.
- Introduction to Experiments; Gen AI evaluation service overview (Evals); Serverless training overview; Hyperparameter tuning overview; Introduction to tuning (Gemini); Tabular Workflows overview.

## Doubts / not verified on a fetched page (from knowledge, kept because long-standing)
- Workbench hardening options (disable root access, terminal, file downloading): not on the fetched pages.
- Gemini code assistance in Colab Enterprise is Preview (choose-a-notebook page): not presented as an answer.
- Experiments SDK calls (`aiplatform.init(experiment=...)`, `start_run`, `log_params`, `log_metrics`, `get_experiment_df`) and the `genai.Client(vertexai=True, ...)` snippet: not shown on fetched pages.
- Worker pool order (primary, workers, parameter servers/Reduction Server, evaluators), `CLUSTER_SPEC`/`TF_CONFIG`, Reduction Server on CPU reducer replicas: training overview confirms Reduction Server for multi-node NVIDIA GPUs only.
- `gcloud ai custom-jobs create` autopackaging flags, `gcloud ai hp-tuning-jobs create` flags and the `studySpec`/`trialJobSpec` YAML: from knowledge.
- Hyperparameter tuning: parallel-trial trade-off (less learning for Bayesian search) and absence of limits/defaults (max trials, early stopping) not visible in the fetched excerpt.
- TPU vs GPU vs CPU criteria from the long-standing Cloud TPU guidance (not re-fetched); GPU/TPU family list mirrors gcp-pca chapter 24.
- BigQuery ML `ML.EXPLAIN_PREDICT` / `ML.GLOBAL_EXPLAIN` / `ML.EXPLAIN_FORECAST`: assumed unaffected by the Agent Platform Explainable AI deprecation (2026-03-16, shutdown 2027-03-16); worth a check before writing 3.1.4 questions.
- Gemini tuning: RLFT exists (up to 16 reward functions) but its launch stage was not visible: omitted. Supported model lists omitted (volatile).
- Tabular Workflows: End-to-End AutoML GA; Forecasting and Feature Transform Engine Public Preview (fetched). TabNet / Wide & Deep workflows not on the overview page: omitted.
- "Shadow" rollout in 31 is described generically (not claimed as a native endpoint feature).

## Deviations
- Chapter 22 is ~2,550 words by `wc` (tables and code included), above the 2,200 guide: six objectives over two subsections. Others: 31 ~1,750, 32 ~2,090, 33 ~1,300.
- Python snippets are in `text` fences (no `python` fence allowed).
