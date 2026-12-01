A model trained once in a notebook decays as the world changes. MLOps turns the notebook into a repeatable pipeline (ingest, validate, transform, train, evaluate, register, deploy), runs it on a schedule or an event, and puts the pipeline code itself under continuous integration and delivery. The exam asks which orchestrator to use, where validation gates belong, how to keep preprocessing identical between training and serving, when to retrain, and how Cloud Build fits into CI/CD/CT.

<!-- section: data-model-validation | objectives: 5.1.1 -->
## Validating data and models in a pipeline

Validation gates stop a pipeline before bad data trains a model or a bad model reaches users.

**Data validation** compares each new batch with what the model expects:

| Check | Example | Tooling |
| --- | --- | --- |
| Schema | A column is missing, a type changed, a new category value appears | TensorFlow Data Validation (TFDV): `SchemaGen` infers a schema, `ExampleValidator` reports anomalies |
| Statistics and ranges | Null rate jumps, values out of range, empty partition | TFDV `StatisticsGen`; SQL assertions in BigQuery |
| Distribution | Training data distribution far from the previous run or from serving data | TFDV drift and skew comparators; Model Monitoring for serving data |
| Leakage and splits | The label leaks into a feature, overlapping train and test entities | Pipeline step with explicit checks; time-based splits |

**Model validation** decides whether a newly trained model may be promoted:

| Check | Rule |
| --- | --- |
| Absolute threshold | Evaluation metric (AUC, RMSE, F1) better than a fixed minimum |
| Compared with the current production model (champion) | The candidate must match or beat the deployed version on the same evaluation set |
| Sliced evaluation | No unacceptable drop for an important segment (region, device, customer group) |
| Infrastructure validation | The model loads and answers in the serving container (TFX `InfraValidator`) |
| Online validation | Canary with a small traffic share before full rollout (see the serving chapters) |

In TFX, the `Evaluator` component (TensorFlow Model Analysis) computes metrics, compares with a baseline and "blesses" the model; the `Pusher` deploys only a blessed model. In a Kubeflow Pipelines definition, the same gate is a condition on the evaluation output:

```text
@dsl.pipeline(name="churn-training")
def pipeline(auc_threshold: float = 0.85):
    data = validate_data(source="bq://example-ml.analytics.customers")
    model = train(data=data.outputs["dataset"])
    metrics = evaluate(model=model.outputs["model"])
    with dsl.If(metrics.outputs["auc"] >= auc_threshold):
        upload = register_model(model=model.outputs["model"], parent_model="churn-xgb")
        deploy(model=upload.outputs["model"], traffic_percent=10)
```

> **Exam trap.** Retraining automatically without a validation gate can push a worse model to production when the new data is corrupt. The answer always places data validation before training and a metric comparison with the current model before deployment.

<!-- section: pipeline-orchestration | objectives: 5.1.2 -->
## Building and orchestrating pipelines

**Agent Platform Pipelines** (formerly Vertex AI Pipelines) runs ML pipelines serverlessly:

| Concept | Detail |
| --- | --- |
| SDKs | **Kubeflow Pipelines (KFP)** SDK for most use cases; **TFX** for TensorFlow workloads with very large data, using its standard components |
| Component | A containerized step with typed inputs and outputs; lightweight Python components or container components |
| Google Cloud Pipeline Components | Prebuilt components for Agent Platform (custom training, AutoML, batch inference, model upload, endpoint creation and deployment), BigQuery, Dataflow and more |
| Compilation and run | The pipeline is compiled to a YAML definition, then submitted as a pipeline run; runs can be scheduled with the scheduler API |
| Templates | Compiled pipelines stored as versioned templates in an Artifact Registry Kubeflow Pipelines repository, reused across teams; prebuilt templates exist for common tasks (for example Tabular Workflows) |
| Caching | Steps whose inputs and code did not change reuse previous outputs |
| Metadata | Artifacts, parameters and lineage recorded in **ML Metadata**; runs can be compared in **Experiments** |
| Security | Run with a dedicated service account with least privilege; VPC Service Controls and CMEK are supported |

Choosing the orchestrator:

| Requirement | Answer |
| --- | --- |
| ML workflow with lineage, artifacts, model registration, no infrastructure to manage | Agent Platform Pipelines (KFP or TFX) |
| Existing Airflow DAGs orchestrating many data systems, ML training as one task among ETL tasks | **Managed Service for Apache Airflow** (formerly Cloud Composer), with operators that start BigQuery jobs, Dataflow jobs or Agent Platform pipeline runs |
| Existing Ray code (distributed Python, hyperparameter search, data processing) to scale with minimal changes | **Ray on Agent Platform**: a managed Ray cluster that stays up until deleted, connected from Colab Enterprise or Workbench |
| Full control of Kubeflow, custom Kubernetes operators, existing GKE platform | Kubeflow Pipelines self-managed on GKE (unmanaged: you patch and scale it) |
| Simple chain of serverless calls with retries, no ML artifacts | Workflows |
| Large-scale data transformation inside a step | Dataflow job launched by a pipeline component |

> **Exam tip.** Managed versus unmanaged is the deciding axis: "minimize operational overhead" picks Agent Platform Pipelines over Kubeflow on GKE, and "the team already runs dozens of Airflow DAGs" picks Managed Service for Apache Airflow triggering the ML pipeline, not a rewrite.

<!-- section: consistent-preprocessing | objectives: 5.1.3 -->
## Consistent preprocessing between training and serving

**Training-serving skew** is a difference between the data the model saw in training and what it receives in production that is caused by the system, not by the world: a different implementation of a transformation, different default values, a feature computed over a different window, a different library version.

| Technique | How it guarantees consistency |
| --- | --- |
| **TensorFlow Transform** (TFX `Transform` component) | Full-pass statistics (means, vocabularies) are computed once with Dataflow, and the transformation graph is exported with the model, so serving applies exactly the same operations |
| **Preprocessing layers inside the model** (Keras normalization, string lookup) or a scikit-learn `Pipeline` saved as one artifact | The serving container receives raw features; the model does the rest |
| **BigQuery ML `TRANSFORM` clause** | Transformations declared at training are stored with the model and applied automatically at `ML.PREDICT` and when the model is exported or deployed |
| **Feature Store** | One feature definition in BigQuery feeds training (point-in-time) and online serving (feature views) |
| **Shared library or container** | The same versioned Python package or the same image is used by the training job and the custom inference routine |
| **Pinned versions** | Same framework and library versions in the training and serving containers |

```text
CREATE OR REPLACE MODEL `example-ml.analytics.churn_model`
TRANSFORM(
  ML.STANDARD_SCALER(monthly_spend) OVER () AS monthly_spend_scaled,
  ML.BUCKETIZE(tenure_months, [6, 12, 24]) AS tenure_bucket,
  plan, churned
)
OPTIONS (model_type = 'BOOSTED_TREE_CLASSIFIER', input_label_cols = ['churned'])
AS SELECT monthly_spend, tenure_months, plan, churned FROM `example-ml.analytics.customers`;
```

> **Exam trap.** When monitoring shows skew right after deployment, retraining on more data does not fix it: the serving path computes features differently from training. Fix the pipeline so both paths share one transformation, then redeploy.

<!-- section: retraining-policy | objectives: 5.2.1 -->
## Choosing a retraining policy

| Policy | Trigger | Fits when |
| --- | --- | --- |
| **Scheduled** | Fixed cadence (daily, weekly, monthly) with the pipeline scheduler or Airflow | Data changes at a known rhythm (seasonal retail), labels arrive regularly, cost is predictable |
| **On new data** | A volume of new labeled data lands (Cloud Storage object event, Pub/Sub message, BigQuery partition) | Data arrives in batches of uneven size; retrain only when enough new examples exist |
| **On performance degradation** | Measured quality (once ground truth arrives) falls below a threshold | Labels arrive quickly (click-through, fraud chargebacks after a few weeks) |
| **On drift alert** | Model Monitoring reports feature drift above a threshold | Labels are delayed or rare, so drift of the inputs is the earliest available signal |
| **Manual** | A person decides | Regulated models that require review and approval before each version |

Inputs to the decision:

- **Cost of staleness versus cost of training**: frequent retraining of a large model is expensive; a fraud model that loses accuracy quickly justifies it.
- **Label delay**: performance-based triggers are only possible once the true outcome is known.
- **Kind of change**: data drift (input distributions move) and concept drift (the relation between inputs and the label changes) both call for retraining on recent data; skew calls for a pipeline fix instead.
- **Training window**: a sliding window of recent data adapts to change; all history keeps rare patterns. Weighting recent data is a middle ground.
- **Guardrails**: whatever the trigger, the new model goes through the validation gate and is compared with the current model before promotion.

```text
Model Monitoring alert (drift above 0.3 on "basket_size")
  -> Cloud Logging / alert -> Pub/Sub topic
  -> Cloud Run function -> submit pipeline run (template churn-training, latest version)
  -> validate data -> train -> evaluate against champion -> register -> canary deploy
```

> **Exam trap.** Retraining "every hour, just in case" is rarely the best answer: it costs compute, may train on unlabeled or incomplete data and can promote noise. Choose the trigger that matches how fast the data and labels actually change.

<!-- section: cicd-ct | objectives: 5.2.2 -->
## CI/CD and continuous training with Cloud Build

Google's MLOps reference describes three maturity levels:

| Level | What is automated |
| --- | --- |
| 0: manual | Notebook training, manual handoff of a model file to engineers, rare releases |
| 1: ML pipeline automation | The training pipeline runs automatically (**continuous training**) and deploys validated models; pipeline code is still deployed by hand |
| 2: CI/CD pipeline automation | Changes to pipeline code are built, tested and deployed automatically (**CI/CD**), and the deployed pipeline retrains automatically (**CT**) |

The three loops:

| Loop | Trigger | Steps |
| --- | --- | --- |
| **CI** | Pull request or push on the pipeline repository | Unit tests of components and preprocessing code, build component images, compile the pipeline, run a small pipeline on sample data |
| **CD of the pipeline** | Merge to the main branch or a release tag | Push images to Artifact Registry, upload the compiled pipeline template, deploy it to staging then production projects |
| **CT and CD of the model** | Schedule, new data or monitoring alert | Pipeline run: validate, train, evaluate, register a version in Model Registry, deploy with a traffic split |

**Cloud Build** runs the CI/CD steps from a build trigger on the repository (GitHub, GitLab or Bitbucket through repository connections):

```yaml
steps:
- name: python:3.11
  entrypoint: bash
  args: ["-c", "pip install -r requirements.txt && pytest tests/"]
- name: gcr.io/cloud-builders/docker
  args: ["build", "-t", "us-central1-docker.pkg.dev/$PROJECT_ID/ml/trainer:$SHORT_SHA", "trainer/"]
- name: gcr.io/cloud-builders/docker
  args: ["push", "us-central1-docker.pkg.dev/$PROJECT_ID/ml/trainer:$SHORT_SHA"]
- name: python:3.11
  entrypoint: bash
  args: ["-c", "pip install -r requirements.txt && python compile_and_upload.py --image-tag=$SHORT_SHA"]
options:
  logging: CLOUD_LOGGING_ONLY
```

Design rules:

- Separate projects for development, staging and production; promotion moves a tested template or model version, not a notebook.
- Tag images with the commit SHA, never only `latest`, so each model version traces back to the code that built it.
- Use a dedicated Cloud Build service account and a dedicated pipeline service account, each with least privilege. For a build started by a trigger, set the service account on the trigger (console, or `--service-account` on `gcloud builds triggers create`): a `serviceAccount` field in the build config file is ignored for triggered builds.
- Add an **approval** before production deployment when the stem requires human sign-off (Cloud Build approvals or a manual promotion step).
- Keep model promotion inside the pipeline (validation gate plus alias move in Model Registry) so CT does not need a code change.

| Requirement | Answer |
| --- | --- |
| Retrain automatically when new data arrives, no human step | CT: event triggers a pipeline run, validation gate, automatic deployment |
| Every change to preprocessing code must be tested before it can affect training | CI with Cloud Build on the repository |
| Reproduce exactly the model in production | Pipeline template version + image digest + dataset version recorded in ML Metadata and Model Registry |

> **Exam trap.** Cloud Build is CI/CD for code and pipeline definitions; it is not the orchestrator of training steps. Training runs in Agent Platform Pipelines; Cloud Build compiles, tests and deploys the pipeline and may submit a run.

<!-- section: key-points -->
## Key points

- Gate every automated pipeline: data validation (schema, statistics, distribution) before training, model validation (threshold, comparison with the champion, slices) before deployment.
- Agent Platform Pipelines runs KFP or TFX pipelines serverlessly, with Google Cloud Pipeline Components, templates in Artifact Registry, caching, scheduling and ML Metadata lineage.
- Existing Airflow DAGs: Managed Service for Apache Airflow; existing Ray code: Ray on Agent Platform; self-managed Kubeflow on GKE only when control beats overhead.
- Training-serving skew is fixed by sharing the transformation (TensorFlow Transform, layers in the model, BigQuery ML `TRANSFORM`, Feature Store, shared library), not by retraining.
- Retraining policy follows the change rate, label delay and cost: schedule, new data, performance drop or drift alert, always through the validation gate.
- MLOps levels 0, 1 (continuous training) and 2 (CI/CD of the pipeline plus CT); Cloud Build tests, builds images, compiles and uploads templates.
