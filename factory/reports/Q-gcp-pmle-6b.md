# Q-gcp-pmle-6b — report

39 questions in `content/gcp-pmle/questions/monitoring/`, prefix `gcppmle-6b-`: 6.2.1 = 13, 6.2.2 = 13, 6.2.3 = 13; single 31, multi 8; difficulty 7 easy / 20 medium / 12 hard. `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-6b-` → 39 files, 0 problem(s); `npm run content:validate -- --cert gcp-pmle --prefix gcppmle-6b-` → 0 problem(s), 0 warning(s).

Overlap check: existing stems on skew prevention (shared preprocessing, Feature Store), Evals adaptive rubrics without references, ROUGE in CI, judge calibration, EvalTask vs SDK, smallest-model selection and tuned-vs-base evaluation were avoided; the 6b questions test other decisions (dataset source, static rubric, custom function, third-party models via SDK, agent traces, observability dashboard, self-hosted endpoint metrics, Model Monitoring v1 configuration and issue diagnosis).

## Pages fetched (2026-12-01)

- Introduction to Model Monitoring: v1 GA on endpoints, v2 Preview; skew needs training data, drift uses past production data; L-infinity (categorical) / Jensen-Shannon (numerical); default threshold 0.3; sampling rate; frequency = window; multi-model endpoints share detection type, frequency, sampling; v1 monitors only inference inputs; baseline recalculated only when the job's training dataset is updated.
- Monitor feature skew and drift: `gcloud ai model-monitoring-jobs create` flags; frequency minimum 1 hour, default 24 hours; no sampling rate = all requests logged; training data from BigQuery, CSV/TFRecord in Cloud Storage or AutoML dataset; `--target-field` excluded from analysis; pending until schema parsed from the first 1,000 requests without `--analysis-instance-schema`; Cloud Monitoring channels (PagerDuty, Slack, Pub/Sub); `model_monitoring` (pipeline) vs `model_monitoring_anomaly` logs; pause/delete only via gcloud/API, pause before delete.
- Gen AI evaluation service overview: adaptive (recommended) / static / computation-based / custom function (SDK only) metrics; console supports Gemini models; GenAI Client supports any model via LiteLLM; EvalTask not under active development, no adaptive rubrics; datasets from files, templates, production logs, synthetic generation; agent evaluation on traces.
- Monitor models (generative AI model observability): dashboard metrics (QPS, token throughput, first-token latency, error rates), fully managed models only, self-hosted excluded, Agent Studio usage excluded, endpoint metrics in Metrics Explorer, alerting policies.

## Doubts

1. **Request-response logging for Gemini** ("Log and share requests and responses") is shown as Preview on its page (the banner may concern only the partner data-sharing part). Not used as a correct answer; questions that log predictions (`mm-continuous-eval-labels`, `issue-prediction-score-early-warning`, `issue-slice-drift`) describe storing predictions in BigQuery generically, without naming that feature.
2. **`mm-feature-threshold`**: the option is worded as "update the job's feature thresholds so that `driver_age` uses 0.1 and the others keep 0.3" because the docs do not say whether passing `--feature-thresholds` with one feature restricts monitoring to the listed features.
3. **`mm-multi-model-endpoint`**: no option claims that two monitoring jobs can exist on one endpoint (not verified); the answer relies on the documented shared settings per endpoint.
4. **`issue-oversampled-baseline`** and **`issue-slice-drift`**: answers follow from the documented skew/drift definitions plus ML reasoning (resampled training set shifts the baseline; endpoint-wide distributions dilute a 2 % slice); not stated word for word in the docs.
5. **`genai-safety-prelaunch`**: "safety criteria" in Evals is described generically (rubric); the exact name of a safety metric was not verified.
6. **Reference title** for the observability page is the H1 "Monitor models" (the fetch did not return the full `<title>` suffix).
7. A drafted question on seasonal drift (switch drift to skew baseline) was dropped: a holiday window still differs from a year-round training distribution, so the answer was not defensible.
