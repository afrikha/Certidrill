Prototyping happens in notebooks, but the exam is not about Python: it asks which notebook environment fits a team, how to secure and share it, how to try Model Garden models from it, where to track experiments, and how to evaluate predictive and generative models before anything reaches production. Use the current names: Gemini Enterprise Agent Platform Workbench (formerly Vertex AI Workbench), Colab Enterprise, Experiments on Agent Platform (formerly Vertex AI Experiments), Agent Platform ML Metadata, Agent Platform Pipelines and Evals (the Gen AI evaluation service).

<!-- section: notebook-environments | objectives: 2.2.1 -->
## Choosing and securing a notebook environment

Two managed notebook products remain. The older Workbench **managed notebooks** and **user-managed notebooks** are shut down: never an answer for a new environment.

| Criterion | Colab Enterprise | Agent Platform Workbench instance |
| --- | --- | --- |
| Priority Google states | Collaboration, no infrastructure to manage | Control and customizability |
| Compute | Runtime provisioned on demand from a **runtime template** (machine type, accelerators, disk, network), shut down when idle | A VM you create and keep (JupyterLab), CPU-only or with GPUs |
| Notebook storage | Regional storage in Dataform | On the instance disk; Git sync from JupyterLab |
| Sharing | Share a notebook with a user, a Google group or a Workspace domain through IAM | Access to the instance controlled by IAM; not a document-sharing model |
| Customization | Configure the runtime only | Conda environments appear as kernels (R, Apache Beam, older framework versions), custom containers |
| Integrations | Embedded in the BigQuery and Agent Platform consoles (open a notebook from the BigQuery editor) | Browse BigQuery tables and Cloud Storage from JupyterLab, run a notebook on a Managed Service for Apache Spark cluster |
| Scheduled runs | Run once or on a recurring schedule, results in Cloud Storage | Executor: run once or on a schedule on serverless training, continues while the instance is stopped, results in Cloud Storage |
| Identity | Interactive code runs with the **user's credentials** by default; scheduled runs use end-user credentials only if the runtime template enables them, otherwise a service account | Instance service account; third-party identities through Workforce Identity Federation |

Security and collaboration practices the exam expects:

- **Least privilege.** Give data scientists the notebook roles they need, not the project-wide Admin or Writer basic roles (formerly Owner and Editor). A Workbench instance runs as a **dedicated service account** with only the roles its code needs (for example BigQuery Data Viewer on one dataset, Storage Object Viewer on one bucket), not the Compute Engine default service account.
- **Standardize with templates.** Administrators create Colab Enterprise runtime templates that fix the machine type, network and encryption key; users create runtimes from those templates instead of picking their own settings.
- **Network.** Put instances and runtimes in a VPC network you control, without external IP addresses, with Private Google Access to reach Google APIs.
- **Data exfiltration.** Place the project inside a **VPC Service Controls** perimeter with BigQuery, Cloud Storage and Agent Platform. On Workbench, the executor is not supported in instances that use VPC Service Controls.
- **Encryption.** Data at rest uses Google-managed keys by default; use **CMEK** on Workbench instances and on Colab Enterprise runtimes and notebooks when compliance requires customer-managed keys.
- **Cost.** Idle shutdown is on by default in both products (you can change the delay or turn it off). Keep it on for interactive work and move long jobs to serverless training or a pipeline.
- **Hardening a Workbench instance.** Disable root access, terminal access and file downloading when users must not copy data out or change the system.
- **Collaboration.** Keep notebooks in Git (Workbench) or share them through IAM (Colab Enterprise); move reusable code out of notebooks into packages and pipeline components.

> **Exam trap.** "Several analysts must co-edit notebooks, with no VM to manage" is Colab Enterprise. "A custom conda environment, a specific CUDA image and full control of the VM" is a Workbench instance. A managed notebooks or user-managed notebooks instance is never correct: both products are shut down.

> **Exam tip.** In Colab Enterprise, notebook code uses the signed-in user's credentials by default, so two users running the same notebook can see different data. When a notebook must read a sensitive dataset, grant access to the users (or groups) who need it, not broader roles to everyone in the project.

<!-- section: notebook-development | objectives: 2.2.2 -->
## Developing models in notebooks

Workbench instances come with JupyterLab and preinstalled deep learning packages (TensorFlow, PyTorch); Colab Enterprise runtimes ship a standard Python data science stack. Both run scikit-learn, XGBoost, PyTorch, TensorFlow and JAX.

A typical prototyping loop:

1. Read a **sample** of the data: `%%bigquery` cell magic or the BigQuery client into a pandas DataFrame, files from Cloud Storage. Full-size preprocessing belongs in BigQuery SQL or Dataflow, not in notebook memory.
2. Explore and engineer features, train a small model in memory (scikit-learn, XGBoost) or on a GPU runtime (PyTorch, JAX).
3. Log parameters and metrics to **Experiments** from the notebook.
4. When the model looks promising, package the code and submit it as a **serverless training** job (more data, GPUs or TPUs, distributed training) or as a step of a pipeline; the notebook only submits and inspects.

| Situation | What to do |
| --- | --- |
| Notebook runs out of memory on the full dataset | Preprocess in BigQuery or Dataflow, train with a serverless training job; do not just pick a bigger notebook machine |
| Training needs a GPU for a few hours | Serverless training job with a GPU; the notebook does not have to stay open |
| Run the same notebook nightly with new parameters | Scheduled execution (Workbench executor or Colab Enterprise schedule) |
| Need a framework version not installed | Workbench: add a conda environment as a kernel or use a custom container |
| Spark code from the data team | Workbench integration with Managed Service for Apache Spark, or the Spark job itself |

> **Exam trap.** A notebook is for exploration. "Repeatable, scheduled, auditable training" is a pipeline (or at least a training job), not a notebook left running on a large VM.

<!-- section: model-garden-prototyping | objectives: 2.2.3 -->
## Prototyping with Model Garden models

**Model Garden** lists Google models (Gemini, Gemini image models, Veo, Gemma), partner models offered as managed APIs, and open models (Llama, Gemma, Hugging Face models). Many model cards open a ready-made notebook in Colab Enterprise that deploys and calls the model.

| Model kind | How a notebook uses it | Cost model |
| --- | --- | --- |
| Gemini and partner models as a service | Call the API from the notebook (Gen AI SDK); nothing to deploy | Pay per request or token |
| Open model, self-deployed | Deploy to an Agent Platform endpoint (one click from the model card or the SDK), then send requests; fine-tune it from the notebook | Pay for the serving machines while deployed |
| Open model in the notebook itself | Load small weights on a GPU runtime for quick tests | Pay for the runtime |

A minimal Gemini call from a notebook, through the Gen AI SDK on Agent Platform:

```text
from google import genai
client = genai.Client(vertexai=True, project="example-ml", location="us-central1")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Classify this support ticket as billing, outage or other: ...")
print(response.text)
```

Prototype order: start with a prompt on a managed model; compare a few candidate models on the same prompts with Evals; tune or self-deploy only when the requirements (quality on domain data, data isolation, control of weights, predictable high volume) justify it. **Undeploy** prototype endpoints when you finish: a deployed open model bills for its machines even with no traffic.

> **Exam trap.** "Prototype quickly with the least operational overhead" is a managed model called from the notebook, not a self-deployed open model on a GPU endpoint.

<!-- section: experiment-environments | objectives: 2.3.1 -->
## Choosing where to run and track experiments

| Need | Environment |
| --- | --- |
| Compare runs launched by hand from a notebook or a training job (parameters, metrics) | **Experiments on Agent Platform** |
| Training curves per step (loss, accuracy), profiling | **Agent Platform TensorBoard** (Experiments stores time series metrics there) |
| Repeatable multi-step workflow (prepare, train, evaluate, register) without a cluster | **Agent Platform Pipelines** with the Kubeflow Pipelines (KFP) SDK |
| TensorFlow workload on very large data with standard ML components | TFX pipelines on Agent Platform Pipelines |
| Team already runs Kubeflow on GKE and needs control of the cluster | Kubeflow Pipelines on GKE (self-managed) |
| Existing Ray code, distributed Python | Ray on Agent Platform |
| Spark-based feature work | Managed Service for Apache Spark |

Experiments supports custom training, Workbench notebooks and most Python ML frameworks: TensorFlow has deep integration, other frameworks (scikit-learn, PyTorch, XGBoost) use the framework-neutral Python SDK. Pipeline runs can be associated with an experiment, so manual and pipeline runs are compared side by side. Experiment runs have no extra charge: you pay for the resources the runs use.

```text
from google.cloud import aiplatform
aiplatform.init(project="example-ml", location="us-central1",
                experiment="churn-xgb", experiment_tensorboard=tb_resource_name)
aiplatform.start_run("run-depth6-lr01")
aiplatform.log_params({"max_depth": 6, "learning_rate": 0.1})
aiplatform.log_metrics({"auc_pr": 0.71, "log_loss": 0.32})
aiplatform.end_run()
aiplatform.get_experiment_df("churn-xgb")   # compare runs as a DataFrame
```

Once a run's `experiment_tensorboard` is set, it can't be changed: choose the TensorBoard instance before logging time series metrics.

> **Exam trap.** Experiments tracks and compares runs; it does not orchestrate them. "Automate the sequence prepare, train, evaluate, deploy" is Agent Platform Pipelines. "Minimize operational overhead" rules out self-managed Kubeflow on GKE.

<!-- section: model-evaluation | objectives: 2.3.2 -->
## Evaluating predictive and generative models

Predictive metrics, chosen by the business cost of errors:

| Task | Metric | Use when |
| --- | --- | --- |
| Classification | Precision | False positives are costly (flagging a good transaction as fraud) |
| Classification | Recall | False negatives are costly (missing a disease, missing fraud) |
| Classification | F1 | Balance of precision and recall at one threshold |
| Classification | ROC AUC | Threshold-independent ranking quality, fairly balanced classes |
| Classification | PR AUC | Rare positive class (fraud, defects): ROC AUC looks optimistic there |
| Classification | Log loss | Quality of the predicted probabilities |
| Regression | MAE | Errors in the target unit, robust to outliers |
| Regression | RMSE | Large errors must be penalized more |
| Regression | RMSLE | Relative errors matter, wide target range |
| Forecasting | MAPE and similar percentage errors | Compare accuracy across series of different scale (not when actual values are near zero) |

Accuracy alone is misleading on imbalanced data: a model that predicts "not fraud" for everything is 99.9 % accurate. Evaluate on a held-out test set that reflects production (for time series, split by time, never randomly), and look at the confusion matrix and per-segment metrics.

Generative evaluation with **Evals** (the Gen AI evaluation service):

| Metric family | How it works | Use when |
| --- | --- | --- |
| **Adaptive rubrics** (recommended) | The service generates pass or fail tests for each prompt and judges the response against them | Open-ended tasks, no single correct answer |
| Static rubrics | One fixed set of numeric criteria (for example a 1 to 5 scale) for all prompts | Same quality criteria for every prompt |
| Computation-based (ROUGE, BLEU) | Deterministic comparison with a reference answer | Ground truth exists (summaries, translations) |
| Custom functions | Your own Python metric (SDK only) | Domain-specific checks |
| Agent evaluation | Agent-specific metrics over agent traces and responses | Agents that call tools |

**LLM-as-a-judge** means a judge model scores the responses (pointwise: score one response; pairwise: pick the better of two). Use it when quality is subjective (helpfulness, groundedness, tone) and reference answers are missing; calibrate the judge against human ratings on a sample. Typical uses: choose between models, compare prompt versions, validate a tuned model against its base model, and check a model migration before switching.

Interfaces: the console guided workflow, the GenAI Client in the Agent Platform SDK (recommended; it can also evaluate third-party models), and the older `EvalTask` evaluation module, kept for backward compatibility and no longer under active development (no adaptive rubrics).

> **Exam trap.** BLEU and ROUGE need reference answers and measure word overlap, not correctness or helpfulness. For a chatbot without reference answers, use a model-based metric (rubrics, LLM-as-a-judge).

<!-- section: lineage-tracking | objectives: 2.3.3 -->
## Tracking artifacts, versions and lineage

**Agent Platform ML Metadata** records what your ML system produced and consumed:

| Concept | Meaning | Example |
| --- | --- | --- |
| Artifact | A piece of data produced or consumed | Dataset (`system.Dataset`), model (`system.Model`), metrics |
| Execution | A step of the workflow | Preprocessing, training, evaluation |
| Event | Links an execution to its input and output artifacts | Training consumed dataset v3, produced model v7 |
| Context | Groups artifacts and executions | An experiment, an experiment run, a pipeline run |

An **experiment** is a context in ML Metadata. A run holds parameters, summary metrics (one value per key, such as final test AUC), time series metrics (stored in Agent Platform TensorBoard) and artifacts. Agent Platform Pipelines records artifacts and executions automatically, so every pipeline-produced model has a **lineage graph**: which data, which component and which parameters produced it.

**Model Registry** versions the models themselves: each upload of a new model under the same parent creates a version, aliases (such as `default` or `champion`) point to the version to serve, and the registry links back to the training job or pipeline run that created it.

| Question | Where to look |
| --- | --- |
| Which run had the best AUC with max depth 6? | Experiments (compare runs) |
| Which dataset version trained the model now in production? | ML Metadata lineage of the model artifact (pipeline run) |
| Roll back to the previous model version | Model Registry versions and aliases |
| Why did loss diverge at step 4,000? | TensorBoard time series |

> **Exam tip.** "Audit which data produced a model" or "reproduce a model" points to pipelines with ML Metadata lineage, not to spreadsheets or naming conventions on Cloud Storage folders.

<!-- section: key-points -->
## Key points

- Colab Enterprise for collaboration with no infrastructure (runtime templates, IAM sharing, user credentials); Workbench instances for control (conda kernels, custom containers, VM). Managed and user-managed notebooks are shut down.
- Secure notebooks with least-privilege service accounts, no external IP, VPC Service Controls, CMEK and idle shutdown; the Workbench executor is not supported under VPC Service Controls.
- Notebooks prototype on samples; scale-out work goes to BigQuery, Dataflow, serverless training jobs or pipelines.
- Model Garden: call managed models first, self-deploy open models only for control or isolation, undeploy prototype endpoints.
- Experiments compares runs (TensorBoard for time series); Pipelines orchestrates; ML Metadata records lineage; Model Registry versions models.
- Choose metrics by error cost: precision, recall, PR AUC on rare classes, MAE or RMSE for regression. For gen AI, Evals adaptive rubrics (recommended), computation-based metrics when references exist, LLM-as-a-judge for subjective quality.
