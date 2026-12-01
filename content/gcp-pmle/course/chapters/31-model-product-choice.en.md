Scaling a prototype starts with three decisions the exam asks constantly: which kind of model fits the problem, which Google Cloud product builds it with the right balance of cost, effort and control, and how predictions will be delivered. A fourth requirement can override all three: when regulators or users need to understand each prediction, interpretability constrains the model you may choose.

<!-- section: model-type | objectives: 3.1.1 -->
## Choosing the model type

Start from the business problem and the data, then pick the simplest model that meets the requirement.

| Problem and data | Model type | Google Cloud example |
| --- | --- | --- |
| Forecast a time series with trend, seasonality and holidays (sales per store, traffic) | Statistical time series: ARIMA family | BigQuery ML `ARIMA_PLUS` (one model per series with `time_series_id_col`), `ARIMA_PLUS_XREG` with external regressors |
| Forecast many related series with rich covariates | Deep learning forecasting | AutoML forecasting, Tabular Workflows forecasting |
| Tabular classification or regression, mixed numeric and categorical features | Gradient-boosted trees (strong default), linear or logistic regression (baseline, interpretable) | BigQuery ML `BOOSTED_TREE_CLASSIFIER`, `LOGISTIC_REG`; AutoML tabular |
| Very large tabular data with complex interactions, sparse and dense features together | Deep neural network, wide and deep | BigQuery ML `DNN_CLASSIFIER`, `DNN_LINEAR_COMBINED_CLASSIFIER`; custom training |
| Group customers without labels | Clustering | BigQuery ML `KMEANS` |
| Recommend items from interactions | Matrix factorization, two-tower retrieval | BigQuery ML `MATRIX_FACTORIZATION`; custom training |
| Detect anomalies | Autoencoder, k-means distance, ARIMA residuals | BigQuery ML `AUTOENCODER`, `ML.DETECT_ANOMALIES` |
| Images, audio, video with labeled examples | Convolutional networks, transformers (transfer learning) | AutoML image, custom training, fine-tuned Model Garden models |
| Free-text generation, summarization, extraction, classification with little labeled data | Large language model (LLM), prompted or tuned | Gemini, open models from Model Garden |
| Standard perception tasks (OCR, labels, translation) | Pretrained API | Vision API, Document AI, Cloud Translation |

Trade-offs that decide between candidates:

| Requirement | Pushes toward |
| --- | --- |
| Few labeled examples | Pretrained APIs, LLM prompting, transfer learning |
| Low latency, high request volume, small budget | Small models (trees, linear, distilled networks) over large LLMs |
| Explanations required per prediction | Linear models, trees, ARIMA components over deep networks |
| Unstructured inputs (pixels, waveforms, long text) | Deep learning or foundation models |
| Data scientists must iterate fast | Simple baselines first, then more complex models only if metrics justify it |

Matrix factorization learns an embedding only for users and items seen in training, so a new item has no recommendation (cold start); a two-tower model that builds embeddings from item and user features can score new items.

> **Exam trap.** An LLM is not the default answer. "Predict next month's demand per store from three years of daily sales" is a time series model (ARIMA_PLUS), cheaper, faster and more explainable than prompting Gemini with the history.

<!-- section: product-choice | objectives: 3.1.2 -->
## Choosing the product

| Product | Code needed | Control | Choose when |
| --- | --- | --- | --- |
| Pretrained APIs (Vision, Document AI, Translation, Speech) | API call | None over the model | The task is standard and generic labels or output suffice |
| Gemini and Model Garden models | Prompt, optional tuning | Prompt, tuning data | Generative or language tasks, little labeled data |
| **BigQuery ML** | SQL | Model type and options | Data already in BigQuery, analysts who know SQL, avoid moving data |
| **Agent Platform AutoML** (tabular, image) | None (console) or little | Budget, objective, column transformations | Labeled data, little ML expertise, best quality with least effort |
| **Tabular Workflows** | Little (pipeline parameters) | Each step: split, feature engineering, architecture search, ensembling, distillation | AutoML-style quality on multi-terabyte tabular data, with control over steps or reduced search |
| **Serverless training** (custom training) | Your training code | Full: framework, architecture, hardware | Custom architectures, specific frameworks, distributed training |
| **Agent Platform Pipelines** | Pipeline definition (KFP or TFX) | Full workflow | Repeatable, scheduled end-to-end workflow around any of the above |

Tabular Workflows run as managed pipelines on Agent Platform Pipelines and take a BigQuery table or a Cloud Storage CSV file as input. End-to-End AutoML (classification and regression) is generally available and handles datasets of several terabytes with up to 1,000 columns; the Forecasting workflow and the Feature Transform Engine are in Preview, so they are never the correct answer.

Decision order the exam rewards:

1. A pretrained API or managed foundation model if it already does the task.
2. BigQuery ML when the data is in BigQuery and SQL skills dominate ("minimize data movement", "analysts").
3. AutoML when you have labeled data and want the least code.
4. Custom training when none of the above meets the requirement (custom loss, architecture, framework, hardware).
5. Wrap whatever you chose in Pipelines when it must be repeatable.

> **Exam trap.** "The team has no ML experience and wants the best model with minimal effort" is AutoML (or BigQuery ML for SQL users), not a custom TensorFlow model on GPUs. Conversely, "a custom loss function" or "a specific PyTorch architecture" rules out AutoML and BigQuery ML.

> **Exam tip.** Agent Platform Pipelines is not an alternative to AutoML or custom training: it orchestrates them. When an option says "use Pipelines", check whether the requirement is repeatability and automation.

<!-- section: deployment-strategy | objectives: 3.1.3 -->
## Choosing the deployment strategy

Decide how predictions reach their consumer before training: it constrains model size, latency budget and preprocessing design.

| Requirement | Strategy | Service |
| --- | --- | --- |
| Score millions of rows nightly, results written to tables | Batch inference | Agent Platform batch inference from BigQuery or Cloud Storage; BigQuery ML `ML.PREDICT` for BigQuery ML or imported models |
| Real-time prediction per request (milliseconds to seconds) | Online inference | Agent Platform endpoint (autoscaling, traffic split between versions) |
| Spiky or low traffic, scale to zero, own container | Serverless container | Cloud Run (GPU available) |
| Existing Kubernetes platform, custom serving stack, very large models on many accelerators | Containerized serving | GKE with GPU or TPU node pools |
| Generative model with no hosting | Managed API | Gemini and partner models as a service |
| Large generative backlog, results can wait | Batch inference with Gemini | Asynchronous jobs from BigQuery or Cloud Storage at a 50 % discount versus real-time calls |
| Predictions on devices without connectivity or with strict latency | Edge | Export a compact model (for example TensorFlow Lite) and run it on the device |
| Clients only inside the VPC, no public internet | Private online inference | Private endpoint (Private Service Connect) |

Rollout choices, covered in detail with serving:

- **Canary**: send a small share of traffic to the new version on the same endpoint, increase if metrics hold.
- **A/B test**: split traffic between versions to compare a business metric.
- **Shadow**: send copies of requests to the new model without returning its answers.
- **Rollback**: move traffic back to the previous version, kept deployed until the new one is trusted.

Cost and latency levers at design time: a smaller or distilled model, batch instead of online where freshness allows, autoscaling with a minimum replica count matching the latency requirement, precomputed predictions stored in a low-latency database when the input set is known in advance.

> **Exam trap.** If predictions are only needed once a day for all customers, an always-on online endpoint wastes money: batch inference is the answer. If a user waits for the answer on a web page, batch is wrong however cheap it is.

<!-- section: interpretability | objectives: 3.1.4 -->
## Modeling with interpretability requirements

Two approaches:

| Approach | Examples | Strength | Limit |
| --- | --- | --- | --- |
| **Intrinsically interpretable** models | Linear and logistic regression (coefficients), shallow decision trees, ARIMA decomposition (trend, seasonality, holiday effects) | The model itself is the explanation; easy to audit | May lose accuracy on complex, unstructured data |
| **Post hoc explanations** of complex models | Feature attributions (Shapley values, integrated gradients), SHAP, LIME, partial dependence | Keep a more accurate model | Explanations are approximations; need validation and compute |

Global versus local:

- **Global** explanations describe the model overall (which features matter most): useful for model review and feature selection.
- **Local** explanations describe one prediction (why this loan was refused): required for adverse-action notices and user-facing justifications.

In BigQuery ML, `ML.EXPLAIN_PREDICT` returns per-prediction feature attributions (`top_k_features`, default 5) for linear and logistic regression, boosted tree and random forest models, and `ML.GLOBAL_EXPLAIN` returns global feature importance; for `ARIMA_PLUS` models, `ML.EXPLAIN_FORECAST` decomposes the forecast into trend, seasonal and holiday components.

```text
SELECT *
FROM ML.EXPLAIN_PREDICT(
  MODEL `example-ml.credit.loan_model`,
  (SELECT * FROM `example-ml.credit.applications_today`),
  STRUCT(3 AS top_k_features));
```

On Agent Platform, Explainable AI (feature attributions with Sampled Shapley, integrated gradients and XRAI for images) is **deprecated since March 16, 2026 and shuts down on March 16, 2027**. Do not design a new system that depends on it: open-source libraries such as SHAP or LIME, run in your own training or serving code, are the usual alternative.

Design rules for regulated use cases (credit, insurance, hiring, health):

- Prefer an interpretable model when its accuracy is close enough; document the trade-off when you choose a complex one.
- Exclude protected attributes and check proxies (postcode for ethnicity); explanations help detect them.
- Keep a baseline interpretable model to compare against the complex one.
- Explanations show what the model uses, not causality.

> **Exam trap.** "Regulators require that every decision can be explained in terms of the input features" with tabular data favors an interpretable model (logistic regression, boosted trees with feature attributions) over a deep network, even if the deep network scores slightly higher.

<!-- section: key-points -->
## Key points

- Model type follows the problem: ARIMA_PLUS for time series, boosted trees for tabular, k-means for segmentation, matrix factorization for recommendations, deep learning for unstructured data, LLMs for language tasks with little labeled data.
- Product order: pretrained API or Gemini, then BigQuery ML (data in BigQuery, SQL), AutoML (least code), Tabular Workflows (control at large scale), custom training (full control); Pipelines orchestrates.
- Tabular Workflows End-to-End AutoML is GA; Forecasting and Feature Transform Engine are Preview.
- Deployment: batch for scheduled bulk scoring, endpoints for real time, Cloud Run for spiky traffic, GKE for custom stacks, edge for offline devices, private endpoints inside the VPC.
- Interpretability: intrinsic (linear, trees, ARIMA components) or post hoc (Shapley, SHAP, LIME); global versus local; BigQuery ML `ML.EXPLAIN_PREDICT` and `ML.GLOBAL_EXPLAIN`; Agent Platform Explainable AI is deprecated (shutdown March 16, 2027).
