A model in production is an attack surface, a source of unfair decisions and a component that silently degrades. The exam's last section asks you to pick the control that closes a specific risk (data exfiltration, prompt injection, sensitive data sent to an LLM, bias), the explainability method that fits the model, and the monitoring that detects skew, drift and quality regressions of predictive and generative models.

<!-- section: secure-ai | objectives: 6.1.1 -->
## Protecting AI systems against exfiltration, malicious prompts and data leaks

Match the threat to the control:

| Threat | Control |
| --- | --- |
| Data or models copied out of the project by a compromised identity or a misconfigured job | **VPC Service Controls** perimeter around the projects (Agent Platform, BigQuery, Cloud Storage), IAM least privilege, dedicated service accounts for training, pipelines and serving |
| Inference traffic over the internet | Dedicated private endpoint with **Private Service Connect** (it doesn't serve tuned Gemini models or Explainable AI) |
| Keys controlled by the customer | **CMEK** on datasets, models, endpoints and pipelines |
| Prompt injection and jailbreak attempts against an LLM application | **Model Armor** prompt injection and jailbreak detection, with clear system instructions and least-privilege tools for agents |
| Harmful generated content (hate speech, harassment, sexually explicit, dangerous content) | Gemini **safety filters** (configurable thresholds per harm category) and the Model Armor responsible AI filters |
| Users pasting credentials, card numbers or personal data into prompts, or the model echoing them | Model Armor **Sensitive Data Protection** filter (basic: fixed set of infoTypes; advanced: Sensitive Data Protection templates with de-identification) |
| Malicious links in prompts or responses | Model Armor malicious URL detection |
| Sensitive fields in training data or RAG documents | **Sensitive Data Protection** inspection and de-identification (masking, tokenization) before the data reaches training or the index |
| A narrow, known pattern (internal ticket IDs, employee numbers) | A **regex** check in the application, or a custom infoType in Sensitive Data Protection |

**Model Armor** screens prompts before they reach the model and responses before they reach the user, for any model:

- **Templates** define which filters run and at which confidence level; **floor settings** impose minimum filters on every template of a project, folder or organization.
- Enforcement: **inspect only** (violations logged to Cloud Logging, nothing blocked) or **inspect and block**.
- It screens text, documents (PDF, Word, PowerPoint, Excel, CSV, TXT) and images; it does not screen audio or video, does not decode encoded content and inspects each prompt or response as a single turn, without conversation history.
- It integrates with Agent Platform, so Gemini calls can be screened without application changes, and it can also be called through its API from any application.

**Gemini safety filters** apply to generated content per harm category. Thresholds go from blocking at low probability and above to blocking only high, or not blocking (`BLOCK_LOW_AND_ABOVE`, `BLOCK_MEDIUM_AND_ABOVE`, `BLOCK_ONLY_HIGH`, `BLOCK_NONE`, `OFF`). Some protections, such as the child sexual abuse material filter, cannot be configured.

```json
{
  "safetySettings": [
    {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_LOW_AND_ABOVE"},
    {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"}
  ]
}
```

> **Exam trap.** VPC Service Controls stop data from leaving the perimeter through Google APIs; they do nothing against a prompt that tricks the model into revealing its instructions. Prompt-level threats need Model Armor (and safety filters for harmful content); perimeter threats need VPC Service Controls. Many questions mix the two.

> **Exam tip.** "Detect without disrupting users first, then enforce" is Model Armor in inspect-only mode with Cloud Logging enabled, then a switch to inspect and block.

<!-- section: responsible-ai | objectives: 6.1.2 -->
## Responsible AI and monitoring for bias

Bias enters through data (under-represented groups, historical decisions, proxy features such as postal code standing for ethnicity), through labels and through the objective being optimized. The exam expects practices, not formulas.

| Stage | Practice |
| --- | --- |
| Data | Measure representation of each group, check label quality per group, remove or question proxy features, collect more data for under-represented slices |
| Evaluation | **Sliced evaluation**: compute metrics (accuracy, false positive rate, false negative rate, recall) per group, not only globally; compare the gaps with an agreed tolerance |
| Release | Gate deployment on per-slice metrics as well as the global metric; document intended use, limits and evaluation results (model card) |
| Production | Monitor prediction distributions and outcomes per slice over time; alert on widening gaps; route borderline or high-impact decisions to human review |
| Generative AI | Safety filters, evaluation datasets that cover different user groups and languages, adversarial testing (red teaming) before launch |

Common fairness definitions you should recognize: **demographic parity** (equal positive rate across groups), **equal opportunity** (equal true positive rate), **equalized odds** (equal true and false positive rates). They can conflict; the business and legal context chooses one.

| Requirement | Answer |
| --- | --- |
| Loan model approves one group less often, regulators ask for evidence | Sliced evaluation per group with documented fairness metrics, fix data or thresholds, re-evaluate |
| A feature is a proxy for a protected attribute | Remove or transform it and verify the per-group metrics after retraining |

> **Exam trap.** Removing the protected attribute from the features does not make a model fair: correlated features still carry it. Fairness is verified with per-slice metrics.

<!-- section: explainability | objectives: 6.1.3 -->
## Model explainability on Agent Platform

Explainability answers "why this prediction?" (local) and "which features matter overall?" (global). On Agent Platform, **Explainable AI** (Vertex Explainable AI) returns **feature attributions** from a deployed model: you add an explanation specification when you import or deploy the model, then call the `explain` method instead of `predict`.

> **Exam tip.** Explainable AI on Agent Platform is deprecated since March 16, 2026 and shuts down on March 16, 2027; open-source libraries such as SHAP or LIME, run in your own code, are the usual alternative. Learn the methods because the exam guide still lists explainability, but do not design a new long-lived solution that depends on the managed feature.

| Method | Model type | Use for |
| --- | --- | --- |
| **Sampled Shapley** | Non-differentiable models: tree ensembles, AutoML tabular, any custom model | Tabular classification and regression; approximates Shapley values by sampling feature permutations |
| **Integrated gradients** | Differentiable models: neural networks (TensorFlow SavedModel), AutoML image | Large feature spaces, low-contrast images (X-rays); attributions per feature or pixel |
| **XRAI** | Differentiable image models | Natural images with several objects: highlights salient regions rather than pixels |
| **Example-based explanations** | Models that produce embeddings | Return the most similar training examples; find mislabeled data, explain by analogy |

Other places to get explanations:

- **BigQuery ML**: `ML.EXPLAIN_PREDICT` returns feature attributions with each prediction (linear and logistic regression, boosted tree and random forest models; `top_k_features`, default 5), `ML.GLOBAL_EXPLAIN` returns global feature importance (enable it with `enable_global_explain` at training).
- **AutoML tabular**: model feature importance in the evaluation, plus local attributions.
- **Open source in a custom container or a notebook**: SHAP, LIME, integrated gradients libraries.

```text
SELECT * FROM ML.EXPLAIN_PREDICT(MODEL `example-ml.analytics.churn_model`,
  (SELECT * FROM `example-ml.analytics.customers_current`), STRUCT(3 AS top_k_features));
```

| Requirement | Answer |
| --- | --- |
| Explain each prediction of a boosted-tree tabular model | Sampled Shapley (or `ML.EXPLAIN_PREDICT` for a BigQuery ML model) |
| Show which regions of a medical image drove a classification | Integrated gradients or XRAI |

> **Exam trap.** Integrated gradients requires gradients: it does not work for tree ensembles. Sampled Shapley works for any model but costs more on differentiable ones.

<!-- section: model-monitoring | objectives: 6.2.1 -->
## Configuring Model Monitoring for production models

**Model Monitoring v1** (generally available) monitors models deployed to Agent Platform endpoints. **Model Monitoring v2** is in **Preview**: it attaches monitors to model versions in Model Registry, runs on demand or on a schedule, supports batch inference and models served outside Agent Platform, and adds feature attribution objectives. Google recommends v1 for production support of an endpoint model; v2 is never an exam answer while it is Preview. Model Monitoring for **batch inference** (v1) is also **Preview**: it detects skew only, and is added when the batch job is created.

Model Monitoring v1 settings:

| Setting | Meaning |
| --- | --- |
| Objective | **Training-serving skew** (needs the training data as baseline: BigQuery table or Cloud Storage files) or **inference drift** (no training data needed; compares recent serving windows) |
| Features | Categorical and numerical features; every feature monitored by default |
| Distance | L-infinity distance for categorical features, Jensen-Shannon divergence for numerical features |
| Threshold | Default 0.3 per feature; lower it for sensitive features |
| Sampling rate | Fraction of requests logged and analyzed, to control cost on high-traffic endpoints |
| Monitoring frequency | How often a job runs; it defines the window of logged data analyzed |
| Alerts | An alert when a distance exceeds its threshold, sent by email; results visible in the console |
| Multi-model endpoints | Detection type, frequency and sampling rate are shared by all models of the endpoint |

Continuous evaluation of quality needs **ground truth**: join logged predictions with the outcomes when they arrive (BigQuery), compute the production metric on a schedule (a pipeline or scheduled query), and alert or trigger retraining when it drops below a threshold.

| Requirement | Answer |
| --- | --- |
| Detect that serving inputs differ from training data, training data available | v1 with training-serving skew, training dataset as baseline |
| Training data not accessible to the monitoring team | v1 with inference drift |
| Cost of monitoring a 20,000-QPS endpoint | Lower the sampling rate |

> **Exam trap.** Skew detection is impossible without a training baseline. If the stem says the training data is unavailable, the monitoring objective is drift.

<!-- section: monitoring-issues | objectives: 6.2.2 -->
## Training-serving skew, data drift, concept drift and attribution drift

| Issue | What changes | Typical cause | Response |
| --- | --- | --- | --- |
| **Training-serving skew** | Serving feature distribution differs from **training** data | Different preprocessing code, stale or missing features, different defaults | Fix the serving or training path (shared transformations, Feature Store); retraining does not fix it |
| **Data drift** (inference drift) | Serving feature distribution changes **over time** | New customers, seasonality, a new product line, an upstream format change | Investigate; retrain on recent data if the change is real; fix the pipeline if it is a bug |
| **Concept drift** | Relation between features and label changes; inputs can look identical | New fraud patterns, changed customer behavior, a policy change | Detected by quality metrics on fresh labels, not by input monitoring; retrain on recent labeled data |
| **Feature attribution drift** | The importance of features in predictions shifts | A feature starts dominating decisions (often a leaking or broken feature) | Investigate the feature; requires attributions (Explainable AI, deprecated, or v2 Preview), so it is rarely the only signal |
| **Prediction drift** | Distribution of the model outputs changes | Upstream of any of the above | Early warning when labels are delayed |

Troubleshooting order: check the data pipeline (schema, nulls, units) first, then compare serving and training distributions, then evaluate on fresh labels.

> **Exam trap.** Stable input distributions with falling accuracy is concept drift: input monitoring will not alert. Only outcome-based evaluation detects it.

<!-- section: genai-evaluation | objectives: 6.2.3 -->
## Monitoring, testing and evaluating generative AI

Generative outputs have no single correct label, so evaluation combines several approaches. **Gemini Enterprise Agent Platform Evals** (the Gen AI evaluation service) provides them:

| Approach | How it scores | Use for |
| --- | --- | --- |
| **Computation-based metrics** | Deterministic comparison with a reference (ROUGE, BLEU) | Summaries or translations with ground truth; cheap regression tests |
| **Adaptive rubrics** (recommended) | A judge model generates pass or fail tests tailored to each prompt, then grades the response | General quality without writing criteria per prompt |
| **Static rubrics** | One fixed set of criteria for all prompts, numeric score (for example 1 to 5) | Consistent scoring of a property: fluency, groundedness, safety |
| **Custom function metrics** | Your Python function (SDK only) | Format checks, JSON validity, business rules |
| **Agent evaluation** | Agent-specific metrics on traces and responses | Agents that call tools |

A gen AI test and monitoring loop:

```text
Golden dataset (prompts + references, covering languages and user groups)
  -> CI (Cloud Build): run Evals on every prompt or model change; block if the score drops
  -> Release: canary or A/B between prompt or model versions
  -> Production: log requests and responses (Cloud Logging, BigQuery), Model Armor findings,
     latency, token usage and errors in Cloud Monitoring, user feedback
  -> Periodic Evals on a sample of production traffic; red teaming before major releases
```

| Requirement | Answer |
| --- | --- |
| Pick the cheaper model that keeps quality for a summarization app | Evals comparing both models on the same dataset (reference metrics plus rubrics) |
| Prevent a prompt change from degrading answers | Automated evaluation in CI against a golden dataset |
| Measure faithfulness of a RAG application to its sources | Rubric-based groundedness evaluation |

> **Exam trap.** BLEU and ROUGE need reference answers and reward wording overlap; they cannot judge helpfulness or groundedness of open-ended answers. Use rubric-based (judge model) evaluation for those.

<!-- section: key-points -->
## Key points

- VPC Service Controls, Private Service Connect, CMEK and least-privilege service accounts address exfiltration; Model Armor addresses prompt injection, jailbreak, sensitive data and malicious URLs; safety filters address harmful content; Sensitive Data Protection cleans data before training or indexing.
- Model Armor: templates, floor settings, inspect only or inspect and block; no audio or video, single-turn inspection.
- Bias is verified with sliced evaluation and per-group metrics in development and production; dropping the protected attribute is not enough.
- Explainable AI: Sampled Shapley (any model, tabular), integrated gradients (differentiable), XRAI (images), example-based; deprecated March 16, 2026, shutdown March 16, 2027. BigQuery ML: `ML.EXPLAIN_PREDICT`, `ML.GLOBAL_EXPLAIN`.
- Model Monitoring v1 (GA): skew (needs training baseline) or drift, L-infinity and Jensen-Shannon, threshold 0.3, sampling rate, frequency, email alerts. v2 and batch monitoring are Preview.
- Skew is fixed in the pipeline; data drift and concept drift lead to retraining; concept drift is only visible with fresh labels.
- Evaluate gen AI with Evals: computation-based metrics with references, adaptive or static rubrics, custom functions, agent evaluation; automate it in CI and on production samples.
