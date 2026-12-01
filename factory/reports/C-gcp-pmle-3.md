# C-gcp-pmle-3 — COURSE gcp-pmle, chapters 41, 42, 51, 61 (2026-12-01)

Written (English only): `content/gcp-pmle/course/chapters/41-model-serving.en.md`, `42-online-serving-scaling.en.md`, `51-pipelines-retraining.en.md`, `61-ai-risks-monitoring.en.md`. All 21 assigned objectives covered. `check-cert` (4 chapters) and `content:validate --course`: 0 problems (whole course 52/52 objectives, 0 problems). Prose words without code (tables included): 2,266 / 2,282 / 2,055 / 2,326, slightly above the 2,200 guide maximum for 41, 42 and 61 (dense tables). Python and SQL shown in `text` fences (course.yaml allows bash, yaml, json, text). No question bank exists yet for gcp-pmle, so no stem grep was needed.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Inference overview: online (Model deployed to Endpoint) vs batch (BatchPredictionJob on the Model, no endpoint); LocalModel/LocalEndpoint for testing only; AutoML auto-registered, tabular forecasting batch only; BigQuery ML batch in BigQuery or register in Model Registry.
- Endpoint types table (choose endpoint type): shared public 1.5 MB / 60 s / HTTP / no streaming / VPC-SC supported / traffic split / tuned Gemini / 30,000 QPM; dedicated public 10 MB / 1 h / gRPC / streaming / **VPC-SC not supported**; PSC dedicated private 10 MB / 1 h / gRPC / VPC-SC / traffic split; private services access 10 MB / 60 s / **no traffic split**. Dedicated public and PSC recommended.
- Custom container requirements: AIP_HTTP_PORT 8080, AIP_HEALTH_ROUTE / AIP_PREDICT_ROUTE, AIP_STORAGE_URI, no own AIP_ vars, instances/parameters → predictions, health 200 within 10 s, 4 failures stop routing (no restart), regional Artifact Registry repo in the model's region (no multi-region), Artifact Registry Reader for the service agent cross-project.
- Prebuilt containers: TensorFlow, optimized TF runtime, PyTorch (CPU/GPU/TPU), scikit-learn and XGBoost CPU only.
- Compute config: machine series list, one GPU type per deployment, GPUs need TF SavedModel or custom container (not sklearn/XGBoost), GPUs not recommended for AutoML tabular, coscheduling/MIG, billing per VM, 2 VMs for HA, reservations, Spot.
- Autoscaling page: CPU 60 % and GPU duty cycle 60 % default, request count disabled by default, 15 s / 5-min window formula, min replicas ≥ 1, quota reserved on max, batch no autoscaling, Scale To Zero and vLLM/DCGM/PubSub metrics **Preview**.
- Deployment page: multiple models per endpoint, traffic split for gradual rollout, settings cannot change after deployment.
- Model Registry versioning and aliases (default alias rules, uniqueness, deleting the default version moves the alias).
- Model Monitoring overview: v1 GA (skew needs training data, inference drift, L-infinity / Jensen-Shannon, threshold 0.3, sampling rate, frequency, email alert, shared settings on multi-model endpoints); v2 Preview.
- Explainable AI overview: Sampled Shapley, integrated gradients, XRAI, example-based (deprecation dates from the profile).
- Feature Store online serving types: Bigtable (scheduled + continuous sync, no embeddings → Vector Search); Optimized deprecated (May 17, 2026 / Feb 17, 2027); `dense` for nulls.
- Ray on Agent Platform overview (no launch stage shown); Model Armor overview (filters, modes, floor settings, documents/images, no audio/video, single-turn, no decoding); Evals overview (computation-based, adaptive and static rubrics, custom functions, agent evaluation).

## From knowledge, not re-fetched (budget) — doubts
- gcloud flags: `--parent-model`, `--version-aliases`, `--container-ports`, `--autoscaling-metric-specs=gpu-duty-cycle=70`, and `--model=ID@VERSION` in `gcloud ai endpoints deploy-model`: believed correct, not checked against the gcloud reference.
- Artifact file names (`model.mar`, `model.joblib`/`model.pkl`, `model.bst`) not shown on the fetched prebuilt-containers excerpt.
- Custom inference routine predictor methods (load/preprocess/predict/postprocess) and the docs name "Custom inference routines" (seen in navigation).
- Deployment resource pools mentioned as a cost lever in 4.2.5: GA stage not re-checked (the compute page only says coscheduling does not support them).
- BigQuery ML `ML.EXPLAIN_PREDICT` / `ML.GLOBAL_EXPLAIN`: assumed unaffected by the Vertex Explainable AI deprecation; not verified.
- Gemini safety thresholds listed without a default (the docs page contradicts itself on the default, see earlier reports).
- MLOps maturity levels 0/1/2 from the Architecture Center MLOps guide, not re-fetched; Cloud Build approvals mentioned generically.
- Rolling deployment (new version reusing the old one's resources) seen on the deployment page but left out: launch stage not checked.
- Explainable AI taught with an explicit deprecation tip, per profile (objective 6.1.3 still names it); feature attribution drift flagged as depending on deprecated/Preview features.
