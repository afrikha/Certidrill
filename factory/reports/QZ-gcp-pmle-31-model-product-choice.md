# QZ-gcp-pmle-31-model-product-choice — report

File: `content/gcp-pmle/quizzes/31-model-product-choice.yaml` (10 questions, 8 single / 2 multi, objectives 3.1.1 ×3, 3.1.2 ×2, 3.1.3 ×2, 3.1.4 ×3). Check: 0 problem(s), 0 warning(s).

## Verified (pages fetched 2026-12-01)
- ML.DETECT_ANOMALIES supports time series, K-means, PCA and autoencoder models (function reference page).
- BigQuery Explainable AI overview: ML.EXPLAIN_PREDICT (local) for linear/logistic regression, boosted trees and random forest; ML.GLOBAL_EXPLAIN global; ML.FEATURE_IMPORTANCE (Gini) global for tree models; ML.EXPLAIN_FORECAST for ARIMA_PLUS / ARIMA_PLUS_XREG. Imported TensorFlow models are not listed for ML.EXPLAIN_PREDICT.
- Explainable AI (page still titled "Introduction to Vertex Explainable AI"): deprecated March 16, 2026, access ends March 16, 2027. The page does not name SHAP or LIME as replacements (the chapter does): q5 only says "an open-source library such as SHAP", not that Google recommends it.
- Export AutoML Edge models: image classification exports to TF Lite, Edge TPU TF Lite, container, Core ML, TensorFlow.js; AutoML Edge object detection is in maintenance mode (not used).
- Batch inference with Gemini: 50 % discount versus real time, 24-hour target turnaround, BigQuery or Cloud Storage input, up to 200,000 requests per job (not used in the quiz because the chapter does not teach it).
- Cloud Translation: Basic = standard NMT; Advanced adds glossaries, custom models, adaptive translation.
- Collaborative filtering page (Google for Developers): an item unseen in training gets no embedding (cold start).

## Doubts and chapter gaps
- q9 (cold start, two-tower) relies on the cold-start limit of matrix factorization, which the chapter does not state explicitly (it only lists "matrix factorization, two-tower retrieval"). Suggest adding one line on cold start to the model-type section.
- The chapter does not mention Gemini batch inference as a deployment strategy for generative workloads (its table has "Generative model with no hosting → managed API" only). q8 tests it at a general level (batch vs online, cost); suggest adding a row.
- Agent Platform doc URLs are moving from `docs.cloud.google.com/vertex-ai/docs/...` to `docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/...` (e.g. the Edge export and AutoML components pages); several pages fetched under the old path still redirect, but page bodies are only reachable past ~100 KB of navigation.
- AutoML components page H1 is "Gemini Enterprise Agent Platform AutoML components"; used as the reference title.
- The mock bank for 3.1.x is dense (44 questions); q3 (edge) and q8 (Gemini batch) are new for 3.1.3 but close in spirit to bank questions in other domains (4.2.3 edge reasons multi). No chapter or bank file was edited.
