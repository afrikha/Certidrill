# Q-gcp-pmle-5a

68 questions in `content/gcp-pmle/questions/pipelines/gcppmle-5a-*.yaml` (English only, status draft): 5.1.1 = 23, 5.1.2 = 23, 5.1.3 = 22. Single 54, multi 14 (5 / 5 / 4; 5 options, "Choose two.", no scoring NOTE because the blueprint scores multi all or nothing). Difficulty 14 easy / 34 medium / 20 hard. Correct single positions: a 14, b 13, c 14, d 13. Option lengths were balanced after a first pass in which correct options were noticeably longer.

Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-5a-` → 68 files, 0 problem(s); `npm run content:validate -- --cert gcp-pmle --prefix gcppmle-5a-` → 0 problem(s), 0 warning(s).

## Overlap
- Before writing, I checked the existing stems on skew, TFX, Transform, Feature Store, Airflow, Kubeflow, Ray, leakage and splits. The point-in-time, chronological split, group split and prompt-format-matches-tuning decisions already existed (1a, 2a, 3b, 3c), so I did not reuse them.
- `gcppmle-5b-*` appeared in the same folder during the work. Five of my drafts duplicated its decisions and were replaced: template pinned by digest, Artifact Registry Reader for the pipeline service account, Airflow task that submits the pipeline after the ETL, weekly schedule with the scheduler API, and the "fix the serving feature, don't retrain" skew alert. The replacements are `orch-ray-idle-cluster`, `orch-kfp-sdk-choice`, `orch-cache-pipeline-name`, `orch-bigquery-query-step` and `skew-online-freshness`. Remaining close pairs are complementary, not identical: `skew-monitoring-v1-skew` (skew detection when training data is available) vs 5b `ret-drift-no-training-data` (drift when it isn't), and `skew-vs-drift-multi` vs 5b `ret-concept-drift`.
- 5.1.3 was already heavily covered (2a, 2b, 4a, 4b). The new questions test other decisions: library version, imputation value, per-batch statistics, `transform_fn` applied to eval data, feature order, time zone, augmentation layers, Beam reuse for batch scoring, embedding model version, feature availability online, shared component, serving-feature logging, SQL reimplementation of batch scoring, training corpus, and feature view freshness.

## Pages fetched (all references point to these)
docs.cloud.google.com/vertex-ai/docs/: pipelines/introduction, pipelines/configure-caching, pipelines/machine-types, pipelines/schedule-pipeline-run, pipelines/gcpc-list, pipelines/create-pipeline-template, model-monitoring/overview, open-source/ray-on-vertex-ai/overview, featurestore/latest/overview, model-registry/model-alias (not referenced); docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning; tensorflow.org: tfx/guide/tfdv, tfx/guide/evaluator, tfx/guide/infra_validator, tfx/transform/get_started, guide/keras/preprocessing_layers; developers.google.com/machine-learning/guides/rules-of-ml.

## Doubts
- **Reference titles.** The fetch tool showed the `<title>` only for the pipelines introduction and the caching page. The others follow the "<H1> | Gemini Enterprise Agent Platform | Google Cloud Documentation" pattern with the H1 that was reported, or a guess for these: machine-types ("Specify the machine type for a pipeline step"), gcpc-list ("Google Cloud Pipeline Components list"), create-pipeline-template ("Create, upload, and use a pipeline template"), the MLOps architecture page, Keras ("Working with preprocessing layers | TensorFlow Core") and Rules of ML. Check them.
- **Non-Google-Cloud references.** tensorflow.org and developers.google.com are used for the TFX, Keras and Rules of ML facts. The validator accepts them, and one existing question already cites tensorflow.org.
- **From knowledge, not from a fetched page:**
  - ExampleValidator's role (`val-missing-column-anomaly`, `val-pusher-blessings-multi`).
  - `dsl.If`, `dsl.ExitHandler`, `dsl.ParallelFor`, `set_retry`, `base_image` / `packages_to_install`, `Output[Dataset]` / `Input[Dataset]`.
  - `ModelEvaluationClassificationOp` taking batch inference output as input (`val-gcpc-classification-eval`).
  - TFX `beam_pipeline_args` with the Dataflow runner (`val-statisticsgen-dataflow`).
  - Applying `transform_fn` to eval data with `TransformDataset` (implied, not stated, by the TFT page).
  - Keras augmentation layers being inactive at inference (`skew-augmentation-layers`).
  - The prebuilt XGBoost container receiving positional lists (`skew-feature-order`).
  - Beam RunInference (`skew-beam-batch-scoring`).
  - Service Account User for acting as the pipeline service account (`orch-least-privilege-multi`).
  - The sync frequency of a feature view being configurable (`skew-online-freshness`; the overview only says that feature views refresh periodically from BigQuery).
- `orch-tabular-workflow`: Tabular Workflows (End-to-End AutoML) are named in the profile and the course. Their GA stage was not confirmed on a fetched page. The AutoML Tabular components in the gcpc-list v1 namespace are GA.
- `orch-ray-idle-cluster`: the page says clusters stay available until deleted and that charges apply in the RUNNING and UPDATING states. It does not say whether a cluster can be stopped without being deleted. The answer assumes that deleting it is the way to stop charges.
- `orch-step-gpu`: the machine-types page mentions both `add_node_selector_constraint` and `set_accelerator_type` for the accelerator type. The correct option names `set_accelerator_type` and `set_accelerator_limit` only.
- `orch-kfp-sdk-choice`: the KFP-for-most-cases / TFX-for-large-TensorFlow recommendation comes from the course chapter. The fetched introduction says only that both SDKs are supported.
