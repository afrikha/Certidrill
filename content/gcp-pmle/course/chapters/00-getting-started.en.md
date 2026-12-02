The Professional Machine Learning Engineer exam checks that you can take a business problem to a machine learning (ML) or generative AI solution on Google Cloud, then train, serve, automate and monitor it. Questions don't ask you to write code or derive formulas. They describe a team, its data (size, type, location), its model and one constraint, then offer several workflows that would all work. The right one meets the stated requirement (least code, managed service, cost, latency, interpretability, privacy) with the least effort. This chapter explains the format, a reading method, the product names in use in November 2026, the pairs of options the exam sets against each other and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD (plus tax); online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; 3+ years of industry experience, including 1+ year designing and managing solutions on Google Cloud, recommended |

The six sections of the exam guide (version "as of June 1, 2026") don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Architecting low-code AI solutions | about 13 % | 11 and 12 |
| 2. Collaborating within and across teams to manage data and models | about 16 % | 21 and 22 |
| 3. Scaling prototypes into ML models | about 21 % | 31 to 33 |
| 4. Serving and scaling models | about 20 % | 41 and 42 |
| 5. Automating and orchestrating ML pipelines | about 18 % | 51 |
| 6. Monitoring AI solutions | about 13 % | 61 |

Google describes the questions as multiple choice: four options, one correct answer. Certidrill also trains you on multiple select questions that end with "Choose two." (five options), scored all or nothing, because they force you to justify each option. There are no labs. Some options show short snippets you must read, not write: BigQuery ML `CREATE MODEL` and `ML.PREDICT` statements, pipeline components, `gcloud` commands.

> **Exam tip.** Two hours for up to 60 questions gives about two minutes each. Many stems are long and every option is a complete workflow, so read each option to the end: an option that is right for training often fails on serving (no endpoint for online predictions, a different preprocessing path, data that leaves the region). Answer every question on the first pass and flag the doubtful ones.

<!-- section: reading-questions -->
## Reading a question

A stem describes a team in two to four sentences, its data, its model and a constraint, then asks "What should you do?". Read it in this order:

1. Read the last sentence and its qualifier first: minimal code, least operational overhead, lowest latency, lowest cost, interpretable, Google-recommended practice.
2. Note the data: type (tabular, text, images, video, time series), size (fits in memory or not), location (BigQuery, Cloud Storage, on premises), freshness (batch or streaming), sensitivity (PII, health data).
3. Note the team: SQL analysts, data scientists in notebooks, a platform team. Skills often decide between BigQuery ML, AutoML and custom training.
4. Note the serving need: batch scores in a table, online predictions in milliseconds, a generative application, edge devices.
5. Eliminate each option that breaks a constraint, then apply the qualifier to the survivors.

| Words in the stem | What they usually select |
| --- | --- |
| "data in BigQuery", "analysts know SQL", "minimal code" | BigQuery ML |
| "no ML expertise", "best accuracy on tabular or image data" | Agent Platform AutoML |
| "summarize, classify, extract or translate text", "no training data" | A Gemini model with prompting, or a pretrained API (Document AI, Vision, Translation) |
| "custom architecture", "PyTorch", "TensorFlow", "JAX" | Custom training (serverless training on Agent Platform) |
| "terabytes", "does not fit in memory" | Dataflow, BigQuery or Managed Service for Apache Spark, not pandas on one VM |
| "same transformations at training and serving" | One preprocessing path: BigQuery ML `TRANSFORM`, a shared preprocessing component, Feature Store |
| "low-latency online predictions" | A model deployed to an Agent Platform endpoint, features from an online store |
| "score millions of rows nightly" | Batch inference or `ML.PREDICT`, no endpoint |
| "PII", "must not leave the perimeter" | Sensitive Data Protection, VPC Service Controls, private endpoints |
| "explain individual predictions" | Feature attributions; interpretable model types |
| "model quality degrades over time" | Model Monitoring (skew and drift), retraining pipeline |

> **Exam trap.** "Google-recommended practice" means the managed option documented by Google that meets the requirement with the least custom code: a pipeline instead of a cron job on a VM, a managed endpoint instead of a self-built Flask server, a pretrained API instead of training a model that already exists.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed many ML products in 2025 and 2026. Older study material, blog posts and SDK samples use the old names; the exam guide and Certidrill use the current ones.

| Old name | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform"): Inference, serverless and managed training, Pipelines, Workbench, Colab Enterprise, Feature Store, Model Registry, Model Monitoring, Experiments, ML Metadata, Model Garden |
| Gen AI evaluation service | Evals |
| Agent Engine | Agent Runtime |
| Dataproc | Managed Service for Apache Spark |
| Cloud Composer | Managed Service for Apache Airflow |
| Cloud Functions | Cloud Run functions |
| Container Registry | Artifact Registry |
| Cloud DLP | Sensitive Data Protection |
| IAM basic roles Owner, Editor, Viewer | Admin, Writer, Reader |

Some SQL options, API names and SDK packages keep the old name: a BigQuery ML model is registered with `MODEL_REGISTRY = 'VERTEX_AI'`, and many API hosts still start with `aiplatform`. Don't let an old name in a snippet make you reject an option.

A feature in **Preview** is never the correct answer in Certidrill questions, and neither is a deprecated or shut-down product unless the objective itself names it:

| Product or feature | Stage in November 2026 |
| --- | --- |
| Explainable AI on Agent Platform | Deprecated on March 16, 2026, shutdown on March 16, 2027; still tested by objective 6.1.3 |
| Feature Store (Legacy) and Optimized online serving | Deprecated, shutdown on February 17, 2027; use Feature Store with Bigtable online serving |
| Model Monitoring | v1 is GA on endpoints; v2 and v1 monitoring of batch inference are in Preview |
| Prebuilt training containers | Newest images past end of availability (July 2026); no newer scikit-learn or XGBoost images planned; use custom containers |
| Optimized TensorFlow runtime (inference) | Newest image past end of availability; use the TensorFlow prebuilt container or a custom container |
| Flex PayGo for Gemini | Preview, global endpoint only; use batch inference for discounted work |
| Historical feature fetch with the Feature Store SDK | Preview; build point-in-time training data with BigQuery `ML.FEATURES_AT_TIME` / `ML.ENTITY_FEATURES_AT_TIME` |
| AutoML Text and AutoML Video | Shut down; use Gemini models for text and video tasks |
| Workbench managed and user-managed notebooks | Shut down; use Workbench instances or Colab Enterprise |
| Imagen | Retired on June 30, 2026; image generation uses Gemini image models |
| Deployment Manager | End of support |

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| BigQuery ML | AutoML | SQL in the warehouse, you pick the model type; versus no-code training that searches architectures and features for the best model, billed by training time |
| AutoML | Custom training | No code, tabular and image data; versus your own code and framework, any data type, full control |
| Prompting | Tuning | Instructions and examples in the prompt, no training; versus training an adapter on hundreds of labeled examples to change behavior or format |
| Tuning | Grounding (RAG) | Teaches a style, format or task; versus gives the model fresh or private facts at request time |
| Data drift | Concept drift | Input distribution changes; versus the relation between inputs and label changes |
| Training-serving skew | Drift | Serving data differs from training data because of different preprocessing or sources; versus serving data changing over time |
| Batch inference | Online inference | Asynchronous scoring of a file or table, no endpoint; versus synchronous low-latency requests to a deployed endpoint |
| GPU | TPU | General-purpose accelerators, any framework, custom operations; versus Google's accelerators for large matrix workloads in JAX, TensorFlow or PyTorch/XLA |
| Data parallelism | Model parallelism | Each worker holds the whole model and a slice of the data; versus the model is split across devices because it doesn't fit on one |
| Feature Store | Model Registry | Manages and serves feature values; versus manages model versions, aliases and deployments |
| Experiments | ML Metadata | Compares runs, parameters and metrics; versus stores the lineage graph of artifacts and executions behind them |
| Sensitive Data Protection | VPC Service Controls | Finds and de-identifies sensitive values in data; versus blocks data from leaving a service perimeter |
| Model Armor | Safety filters | Screens prompts and responses for prompt injection, jailbreaks, sensitive data and malicious URLs across models; versus a model's built-in content harm thresholds |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: section 1 introduces the low-code tools that later chapters compare with custom training.
2. Open a Google Cloud project and run the smallest version of each workflow the chapters show: a BigQuery ML model with `ML.EVALUATE` and `ML.PREDICT`, an AutoML tabular model, a prompt and a tuning job on a Gemini model, a pipeline run, a model deployed to an endpoint with a traffic split. Delete the endpoints afterwards: deployed models are billed while they run.
3. Learn the deciding facts, not the console clicks: which product for which data size, which team, which serving pattern.
4. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
