# Q-gcp-pmle-5b — report

44 questions in `content/gcp-pmle/questions/pipelines/`, prefix `gcppmle-5b-`: 5.2.1 = 22 (`ret-*`), 5.2.2 = 22 (`cicd-*`); single 35, multi 9 ("Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing); difficulty 9 easy / 21 medium / 14 hard. Correct single answers spread a 9 / b 9 / c 9 / d 8. `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-5b-` → 44 files, 0 problem(s).

Overlap check: existing stems in `questions/` grepped (retraining, Cloud Build, CI/CD, alias). Model Registry aliases / versions, canary traffic split, "make the notebook a pipeline" and skew-fix-by-shared-preprocessing are already covered by 2a/2b/3a/4a/4b, so this batch does not test them (except `ret-skew-fix-serving`, which tests the *retraining-policy* decision "skew is not fixed by retraining"). No `gcppmle-5a-` file existed in `pipelines/` when this batch was written: overlap with 5.1.x (validation gates, orchestrator choice, consistent preprocessing) was avoided by design, not checked.

## Pages fetched (2026-12-01)

- MLOps: Continuous delivery and automation pipelines in machine learning (Architecture Center): levels 0/1/2, retraining triggers (on demand, schedule, new data, performance degradation, distribution change), frequency = change rate + retraining cost, CI tests (unit tests of feature logic, no NaN, artifacts produced, integration), CD checks (infra compatibility, inference service load test), automated to test / manual to production.
- Introduction to Model Monitoring; Monitor feature skew and drift: skew needs training data, drift does not; default threshold 0.3 per feature; baseline recalculated only when the job's training dataset changes; alerts by email, Cloud Monitoring notification channels (PagerDuty, Slack, Pub/Sub), Cloud Logging; v1 GA, v2 Preview; default frequency 24 h, minimum 1 h.
- Build a pipeline for continuous model training (canonical URL under `docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/`): Eventarc on BigQuery `InsertJob` → Cloud Run function → run from KFP template in Artifact Registry; `create_schedule` with cron.
- Create, upload, and use a pipeline template: KFP-format Artifact Registry repo, versions = sha256 digest, mutable tags, `roles/artifactregistry.reader` needed by the pipelines service account.
- Create and manage build triggers; Gate builds on approval (Cloud Build).

## Doubts

1. **Course chapter 51 vs Cloud Build docs**: the chapter's `cloudbuild.yaml` sets `serviceAccount` in the config file, but the trigger page says that for triggered builds only the trigger's service account is used and the one in the build config is ignored (`gcppmle-5b-cicd-trigger-sa` tests this). The course should mention it.
2. **Reference titles**: "Gate builds on approval | Cloud Build | Google Cloud Documentation" was built from the H1 + the usual suffix (the fetch returned only the H1). The Model Monitoring and template pages still live under `/vertex-ai/docs/` URLs while the CT tutorial is referenced at its new canonical `/gemini-enterprise-agent-platform/...` URL; Google seems to be migrating paths.
3. **Per-feature drift thresholds** (`ret-per-feature-thresholds`): the fetched pages state the 0.3 default "unless you change it"; per-feature thresholds in v1 are from memory of the API (`driftThresholds` map per feature), not re-read word for word.
4. **Reasoning-based items** (`ret-sliding-window`, `ret-rare-seasonal-history`, `ret-mature-label-window`): general ML practice consistent with the course; no Google page states the "weight recent examples" or "mature label window" rules explicitly; the MLOps page is cited for the trigger framework.
5. **Airflow** (`ret-airflow-after-etl`): the answer says "a task at the end of the DAG that submits the pipeline run" without naming the Google provider operator (not verified this session).
6. `$SHORT_SHA` (in `cicd-image-sha-tag` explanation) is a standard Cloud Build default substitution, not re-fetched.
