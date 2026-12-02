Training on Google Cloud means putting data where training jobs read it efficiently, choosing the training path (AutoML, Tabular Workflows, serverless training, Kubeflow on GKE), fixing jobs that fail, searching hyperparameters with a managed service, and deciding when a foundation model should be tuned rather than prompted. The managed training service is now Gemini Enterprise Agent Platform Serverless Training (formerly Vertex AI custom training); the API resources keep their names (`CustomJob`, `HyperparameterTuningJob`).

<!-- section: organizing-data | objectives: 3.2.1 -->
## Organizing training data

Cloud Storage and BigQuery are the recommended training data sources; high-performance NFS shares (Filestore, Google Cloud NetApp Volumes) are also supported.

| Data type | Where | Format and layout |
| --- | --- | --- |
| Tabular, structured | BigQuery (training reads tables directly; AutoML and BigQuery ML use them in place) | Tables or views; partitioned and clustered for large data |
| Tabular exported for a framework | Cloud Storage | Sharded files (CSV, Parquet, Avro, TFRecord) so readers run in parallel |
| Images, video, audio | Cloud Storage | Files plus a manifest (JSON Lines or CSV) listing URI and label; optionally TFRecord shards |
| Text | Cloud Storage or BigQuery | JSON Lines for documents, BigQuery for short records |
| Shared, versioned splits and labels | Agent Platform managed datasets | Registered dataset with labels and train, validation and test splits, used by AutoML and training pipelines |

Organization rules:

- Keep data, training jobs and models in the **same region** (latency, egress cost, data residency).
- **Version** the training data (dated table snapshots, immutable Cloud Storage prefixes) so a model can be reproduced; lineage then links the model to the exact data.
- **Split before preprocessing** statistics are computed, to avoid leakage; split time series by time; keep all records of one entity (a customer, a patient) in the same split.
- Many small files slow training down: combine them into larger shards.
- Protect sensitive columns before they reach training data (Sensitive Data Protection), and restrict buckets and datasets with IAM.

> **Exam trap.** A random split of time-ordered data leaks future information into training and inflates evaluation metrics. Split chronologically.

<!-- section: ingesting-data | objectives: 3.2.2 -->
## Ingesting data into training pipelines

| Source | Ingestion path |
| --- | --- |
| Operational databases (Cloud SQL, AlloyDB, on-premises) | Datastream or Dataflow into BigQuery, then train from BigQuery |
| Files from other clouds or on-premises | Storage Transfer Service into Cloud Storage |
| SaaS and advertising sources | BigQuery Data Transfer Service |
| Event streams | Pub/Sub, then Dataflow into BigQuery (and features into Feature Store) |
| Large unstructured preprocessing (decode, resize, tokenize, write TFRecord) | Dataflow (Apache Beam) |
| Existing Spark jobs | Managed Service for Apache Spark |
| SQL transformations of tabular data | BigQuery, scheduled or as a pipeline step |

Inside a training job:

- Cloud Storage is **mounted as a file system** with Cloud Storage FUSE: code reads `/gcs/<bucket>/path` like local files.
- BigQuery tables are read with the BigQuery client or the BigQuery Storage Read API (fast, parallel streams); frameworks have connectors (for example TensorFlow I/O).
- Training code writes model artifacts to the Cloud Storage location the job provides (the `AIP_MODEL_DIR` environment variable, set for prebuilt and custom containers when the job has a base output directory), so the model can be imported into Model Registry.

In Agent Platform Pipelines, Google Cloud Pipeline Components provide prebuilt steps for BigQuery queries, Dataflow jobs, dataset creation, training and batch inference, so ingestion and training run in one tracked workflow.

> **Exam tip.** "Training is slow and GPU utilization is low" usually means an input bottleneck: shard the files, read in parallel, prefetch and cache, move preprocessing upstream to Dataflow or BigQuery. A bigger GPU does not fix it.

<!-- section: training-sdks | objectives: 3.2.3 -->
## Training paths and SDKs

| Path | You provide | Best for |
| --- | --- | --- |
| **Agent Platform AutoML** | Labeled dataset, target, budget | Least code, tabular or image data |
| **Tabular Workflows** (End-to-End AutoML, GA) | Pipeline parameters through the Google Cloud Pipeline Components SDK | Multi-terabyte tabular data, control over search space, ensembling, distillation |
| **Serverless training** with a **custom container** | A container image with your code pre-installed (built by you, or autopackaged by the CLI from local code) | The default for new work: any framework version or language, modern Python, private dependencies, specific CUDA versions |
| Serverless training with a **prebuilt training container** | Python code (source distribution or a single file) | Existing jobs only: the newest prebuilt training images (TensorFlow 2.17, PyTorch 2.4, scikit-learn 1.6) passed their end-of-availability date in July 2026, and no newer scikit-learn or XGBoost images are planned |
| **Kubeflow on GKE** | A cluster you operate | Teams that already run Kubeflow and need cluster-level control |
| Ray on Agent Platform | Ray code | Distributed Python workloads written for Ray |

Serverless training job types:

| Resource | Does |
| --- | --- |
| `CustomJob` | Runs your training application on one or more VMs |
| `HyperparameterTuningJob` | Runs many trials of a custom job with different hyperparameters |
| Training pipeline (`CustomTrainingJob` in the SDK) | Runs a custom or tuning job and creates a model resource from the artifacts |

A job defines **worker pools**: the first pool is the primary replica; further pools hold workers, then parameter servers or Reduction Server replicas, then evaluators. Machine types, accelerators, Spot VMs, reservations and scheduling based on resource availability are set per job. **Persistent resources** keep a cluster of training VMs ready, so repeated jobs start without waiting for provisioning.

Submitting a job with autopackaging (the CLI builds a container image from local code on top of a base image and pushes it):

```bash
gcloud ai custom-jobs create \
  --region=us-central1 \
  --display-name=churn-train \
  --worker-pool-spec=machine-type=n1-standard-8,replica-count=1,accelerator-type=NVIDIA_TESLA_T4,accelerator-count=1,executor-image-uri=BASE_IMAGE_URI,local-package-path=.,script=trainer/task.py
```

Use `container-image-uri=` instead of `executor-image-uri` to run an image you built yourself. Test the container locally first with `gcloud ai custom-jobs local-run`. The job's project pulls the image with its **Agent Platform Service Agent**: an image in the same project needs no setup; an image in another project needs that service agent granted Artifact Registry Reader there.

> **Exam trap.** Prebuilt training containers only ever covered Python with the listed framework versions, and those images are now past end of availability. "The code needs a system library, a newer framework version or a modern Python" requires a custom container, which Google recommends for newer versions.

<!-- section: troubleshooting | objectives: 3.2.4 -->
## Troubleshooting training failures

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Job fails with permission denied on a bucket or table | The job's service account lacks access | Run the job as a dedicated service account with Storage Object Viewer or BigQuery Data Viewer on the data |
| Job stays pending or fails on resources | No accelerator capacity in the region or quota exceeded | Request quota, choose another region or machine, use a reservation or scheduling based on resource availability |
| Out-of-memory error on the GPU | Batch or model too large | Reduce the batch size, use mixed precision, gradient accumulation, a larger accelerator, or shard the model |
| Out-of-memory on the host | Whole dataset loaded in memory | Stream data in batches, use a larger machine |
| Container exits immediately or never starts | Wrong entry point, missing dependency, image cannot be pulled | Test with local run, check Cloud Logging; for an image in another project, grant Artifact Registry Reader to the job project's Agent Platform Service Agent |
| Loss becomes NaN or explodes | Learning rate too high, unscaled features, bad records | Lower the learning rate, normalize inputs, clip gradients, validate data |
| Loss does not decrease | Learning rate too low, bug in labels, model too small | Check labels, tune the learning rate, increase capacity |
| Training metric good, validation metric bad | Overfitting | Regularization, dropout, early stopping, more data, simpler model |
| Both metrics bad | Underfitting | More features, more capacity, longer training |
| Spot VM preempted, progress lost | No checkpoints | Write checkpoints to Cloud Storage regularly and resume from the last one |

Debugging tools: job logs in **Cloud Logging**, the **interactive shell** into a running training container, **TensorBoard** with profiling to find input and compute bottlenecks, and Cloud Monitoring for utilization.

> **Exam trap.** Moving to a larger GPU does not fix NaN losses or a permission error. Match the fix to the symptom.

<!-- section: hyperparameter-tuning | objectives: 3.2.5 -->
## Hyperparameter tuning

The managed tuning service runs **trials** of your training application, each with different values inside ranges you set, and keeps the best configuration according to a metric you maximize or minimize.

How it works:

- Your code accepts each hyperparameter as a **command-line argument** named after it.
- Your code reports the metric with the `cloudml-hypertune` package.
- You set the maximum number of trials and how many run in parallel.

| Setting | Options |
| --- | --- |
| Search algorithm | Default (Bayesian-style: Gaussian process bandits), grid search (all parameters INTEGER, CATEGORICAL or DISCRETE), random search |
| Parameter types | DOUBLE and INTEGER (min, max), CATEGORICAL (strings), DISCRETE (ascending values) |
| Scaling | Linear, log, reverse log (log needs strictly positive ranges); use log for learning rates spanning orders of magnitude |
| Conditional parameters | A child parameter is tuned only when its parent has a given value (layers only for the DNN branch) |

```bash
gcloud ai hp-tuning-jobs create \
  --region=us-central1 \
  --display-name=churn-hpt \
  --config=hpt.yaml \
  --max-trial-count=40 \
  --parallel-trial-count=4
```

```yaml
studySpec:
  metrics:
  - metricId: auc_pr
    goal: MAXIMIZE
  parameters:
  - parameterId: learning_rate
    doubleValueSpec: {minValue: 0.0001, maxValue: 0.1}
    scaleType: UNIT_LOG_SCALE
  - parameterId: max_depth
    integerValueSpec: {minValue: 3, maxValue: 10}
trialJobSpec:
  workerPoolSpecs:
  - machineSpec: {machineType: n1-standard-8}
    replicaCount: 1
    containerSpec: {imageUri: us-central1-docker.pkg.dev/example-ml/train/churn:1.4}
```

Trade-offs: more parallel trials finish sooner but the Bayesian search learns less from completed trials, so results can be worse for the same trial count; cost grows with the number and duration of trials, so tune the few hyperparameters that matter.

> **Exam trap.** Grid search over many continuous parameters explodes the trial count. For an expensive model with several continuous hyperparameters, keep the default Bayesian algorithm and limit parallel trials.

<!-- section: fine-tuning | objectives: 3.2.6 -->
## Fine-tuning foundation models

Try the cheaper levers first:

| Problem | Lever |
| --- | --- |
| Output format or instructions not followed | Prompt design, few-shot examples, system instructions |
| Model lacks current or private facts | Grounding or retrieval (RAG): tuning does not keep knowledge fresh |
| Consistent style, domain task, classification or extraction that prompting cannot fix, with a sizable labeled dataset (around 100 examples or more) | **Supervised fine-tuning** |
| Subjective preference (tone, helpfulness) learned from chosen versus rejected answers | **Preference tuning** |
| Lower cost or latency for a narrow task | Tune a smaller model to match a larger one's quality |

Approaches:

- **Parameter-efficient tuning** (adapter tuning, for example LoRA) updates a small subset of parameters: cheaper, faster, needs less data. Default choice.
- **Full fine-tuning** updates all parameters: may reach higher quality on complex tasks, needs more compute to tune and to serve.

Gemini supervised fine-tuning on Agent Platform takes a JSON Lines dataset of example conversations in Cloud Storage, runs as a managed tuning job, saves checkpoints so you can keep the best one, and produces a tuned model served from an endpoint. Typical dataset sizes: hundreds to thousands of examples for supervised fine-tuning and pairs for preference tuning. Open models from Model Garden (Gemma, Llama) are tuned with managed tuning or notebooks and custom training, then deployed to endpoints you pay for.

Process: evaluate the base model on a held-out set, fix data quality (training examples must match production prompts and format), tune, then compare tuned and base models with Evals before switching.

> **Exam trap.** "The assistant must answer with today's product prices" is grounding or RAG, not fine-tuning: a tuned model learns behaviour and style, and its knowledge is frozen at tuning time.

<!-- section: key-points -->
## Key points

- Store tabular data in BigQuery and files in Cloud Storage (sharded, same region, versioned); managed datasets hold labels and splits; split by time or entity to avoid leakage.
- Ingest with Datastream, Storage Transfer Service, Pub/Sub and Dataflow; training jobs read `/gcs/` through Cloud Storage FUSE and BigQuery through the Storage Read API.
- AutoML for least code, Tabular Workflows for control at multi-terabyte scale, serverless training with custom containers (prebuilt training images are past end of availability), Kubeflow on GKE only when cluster control is required.
- Troubleshoot by symptom: permissions to the service account, capacity to quotas or reservations, OOM to batch size or sharding, NaN to learning rate and data, preemption to checkpoints.
- Hyperparameter tuning: arguments plus `cloudml-hypertune`, default Bayesian search, log scale for learning rates, fewer parallel trials for better search.
- Prompt first, ground for facts, fine-tune (parameter-efficient by default) for behaviour; evaluate tuned against base model.
