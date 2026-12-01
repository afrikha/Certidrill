A trained model earns nothing until it serves predictions. The exam gives you a model (AutoML, BigQuery ML, scikit-learn, XGBoost, PyTorch, an open model from Model Garden), a traffic pattern and a constraint (latency, cost, minimal code, no infrastructure to manage, safe rollout), and asks where and how to serve it. This chapter covers batch versus online inference and the services that run it, prebuilt and custom containers, versioning in Model Registry, rollout strategies and the place of preprocessing and postprocessing code. Endpoint networking, hardware and autoscaling are in the next chapter.

<!-- section: inference-options | objectives: 4.1.1 -->
## Batch and online inference and where to run them

Agent Platform Inference (formerly Vertex AI Prediction) offers two modes:

| Mode | How it works | Choose when |
| --- | --- | --- |
| **Online inference** | Synchronous. You deploy a `Model` to an `Endpoint`, which attaches compute nodes; clients send requests and get a response in the same call | A user or an application waits for the answer: fraud check during payment, recommendation on page load, chatbot |
| **Batch inference** | Asynchronous. You submit a `BatchPredictionJob` directly against the `Model`, with no endpoint; results are written to Cloud Storage or BigQuery | Accumulated data scored in one run: nightly churn scores, weekly demand forecast, back-scoring a table |

Batch inference does not need a deployed model and does not keep nodes running between jobs, so it is the cheaper answer whenever nobody waits for the result. Batch jobs do not autoscale: they use the starting replica count you set.

Where each kind of model is served:

| Model or requirement | Serving answer |
| --- | --- |
| Custom model (any framework) with a managed, autoscaled HTTPS endpoint | Import to Model Registry, deploy to an Agent Platform endpoint (prebuilt or custom container) |
| AutoML model | Registered in Model Registry automatically after training; deploy to an endpoint or run batch inference. Tabular forecasting models support batch inference only |
| BigQuery ML model, scoring data that is already in BigQuery | `ML.PREDICT` in SQL (batch, no data movement, least code) |
| BigQuery ML model that must answer online requests | Register it in Model Registry, then deploy it to an endpoint |
| Open model (Gemma, Llama, Mistral...) or partner model | **Model Garden**: use the managed API (model as a service) when offered, or deploy the open model in one click to an Agent Platform endpoint, or to GKE, when you need your own weights, tuning or hardware choice |
| Containerized model that should scale to zero between bursts, team already on serverless | **Cloud Run** service, with an NVIDIA L4 GPU if needed |
| Many models, existing Kubernetes platform, custom serving stack (vLLM, Triton, TGI), full control of nodes | **GKE** with GPU or TPU node pools |

```text
-- Batch scoring inside BigQuery with a BigQuery ML model: no export, no endpoint
SELECT customer_id, predicted_churned, predicted_churned_probs
FROM ML.PREDICT(MODEL `example.analytics.churn_model`,
                (SELECT * FROM `example.analytics.customers_current`));
```

> **Exam trap.** "Score 40 million rows every night" with an online endpoint and a loop of requests works, but it pays for idle nodes during the day and is limited by request quotas. Batch inference (or `ML.PREDICT` when the data is in BigQuery) is the answer; online endpoints are for synchronous, per-request latency.

> **Exam tip.** "Minimal operational overhead" plus "autoscaling HTTPS endpoint" points to an Agent Platform endpoint. GKE is the answer only when the stem gives a reason for Kubernetes: an existing GKE platform, a custom serving framework, multi-model bin-packing or node-level control.

<!-- section: serving-containers | objectives: 4.1.2 -->
## Prebuilt and custom serving containers

Every model on Agent Platform Inference runs in a container. You choose the container when you import the model into Model Registry.

**Prebuilt containers for inference** serve the model artifacts you export, with no code:

| Framework | Hardware | Artifact to export in the Cloud Storage artifact URI |
| --- | --- | --- |
| TensorFlow | CPU, GPU | SavedModel directory |
| PyTorch | CPU, GPU, Cloud TPU | Model archive (`model.mar`) |
| scikit-learn | CPU only | `model.joblib` |
| XGBoost | CPU only | `model.bst` or `model.joblib` |

The artifact file name must match one of these names exactly. Each framework version has an end-of-availability date in the prebuilt container list: the **optimized TensorFlow runtime** (newest image 2.17, CPU, GPU and Cloud TPU) is past its end of availability, so don't choose it for new deployments.

> **Exam trap.** GPUs on Agent Platform Inference require a TensorFlow SavedModel or a custom container: they cannot be used with the scikit-learn or XGBoost prebuilt containers. A GPU-accelerated XGBoost or LightGBM model needs a custom container (or a different serving platform).

**Custom containers** serve anything else: another framework (LightGBM, ONNX Runtime, Hugging Face pipelines), extra system libraries, a serving server such as vLLM or Triton, or custom request handling. Requirements:

- An HTTP server listening on `0.0.0.0` on the port given by `AIP_HTTP_PORT` (default `8080`); the startup command must keep running.
- Liveness check: a TCP probe on the port, up to 4 attempts 10 seconds apart; if it fails, the container **is restarted**.
- Health check on the health route (`AIP_HEALTH_ROUTE`): answer `200 OK` within 10 seconds. After 4 consecutive failed checks, traffic stops being routed to the container (it is **not** restarted) until a check succeeds.
- Inference route (`AIP_PREDICT_ROUTE`): accept a JSON body with an `instances` array and an optional `parameters` object, return a `predictions` array with one prediction per instance, in the same order.
- The image is in **Artifact Registry**, in a regional repository in the same region as the model (multi-regional repositories are not allowed). For an image in another project, grant the Agent Platform service agent the Artifact Registry Reader role. An image URI that combines a tag and a digest is rejected at model upload.
- The model artifacts are copied to a managed location given by `AIP_STORAGE_URI`. Never define your own variables with the `AIP_` prefix.

```json
{
  "instances": [
    {"tenure_months": 14, "plan": "premium", "monthly_spend": 42.5},
    {"tenure_months": 3, "plan": "basic", "monthly_spend": 12.0}
  ],
  "parameters": {"threshold": 0.4}
}
```

```bash
# Import a model served by a custom container, then deploy it
gcloud ai models upload --region=us-central1 \
  --display-name=churn-lgbm \
  --container-image-uri=us-central1-docker.pkg.dev/example-ml/serving/churn-lgbm:1.4 \
  --container-predict-route=/predict --container-health-route=/health \
  --container-ports=8080 \
  --artifact-uri=gs://example-ml-models/churn/v14/

gcloud ai endpoints create --region=us-central1 --display-name=churn-endpoint
```

| Requirement | Container choice |
| --- | --- |
| scikit-learn or XGBoost model, CPU serving, least effort | Prebuilt container |
| TensorFlow SavedModel on CPU or GPU, least effort | Prebuilt TensorFlow container (not the optimized TensorFlow runtime, past end of availability) |
| Python preprocessing or postprocessing around a standard model, without writing a web server | Custom inference routine (next sections) |
| Unsupported framework, own web server, vLLM or Triton, system packages | Custom container |

<!-- section: model-registry | objectives: 4.1.3 -->
## Organizing and versioning models in Model Registry

**Model Registry** is the central catalog of models on Agent Platform. Custom-trained models are imported into it; AutoML models are registered automatically; BigQuery ML models can be registered so they can be deployed to endpoints and managed with the others.

- **Versions**: to create a new version, import or train a model and select the **parent model** (`parentModel` in the API, `--parent-model` in gcloud). All versions of one model are listed together, each with a version ID, aliases, description, labels and status.
- **Aliases**: a mutable, named reference to one version, unique within the model (for example `champion`, `challenger`, `staging`). Assigning an alias already used by another version moves it. Aliases are lowercase, start with a letter and cannot be purely numeric.
- **Default alias**: the first version gets `default` automatically; exactly one version carries it, and it is the version preselected when the model is used without a version. Deleting the version that holds `default` moves the alias to the next most recent version.
- **Labels**: key-value pairs to filter and organize (team, use case, data domain).
- **Evaluation**: model evaluations are attached to a version, so versions can be compared in the console before promotion.

```bash
# Register version 2 of an existing model and make it the default
gcloud ai models upload --region=us-central1 \
  --display-name=churn-xgb \
  --parent-model=projects/example-ml/locations/us-central1/models/1234567890 \
  --version-aliases=default,challenger \
  --container-image-uri=us-docker.pkg.dev/vertex-ai/prediction/xgboost-cpu.2-1:latest \
  --artifact-uri=gs://example-ml-models/churn-xgb/v2/
```

| Requirement | Answer |
| --- | --- |
| Keep every retrained model and roll back to a previous one | New version under the same parent model, not a new model each time |
| Pipelines and applications always pick "the approved model" | Reference an alias (`champion`, `default`) and move the alias on promotion |
| Serve a BigQuery ML model online | Register it in Model Registry, deploy to an endpoint |

> **Exam trap.** Creating a new model resource for each retraining breaks the history and forces every consumer to change its model ID. Use versions under one parent model and aliases that consumers resolve.

<!-- section: rollout-strategies | objectives: 4.1.4 -->
## Rollout strategies: canary, A/B testing and rollback

An endpoint can host several deployed models (different versions or different models) and a **traffic split** that sends a percentage of requests to each. The endpoint URL does not change, so clients are untouched. Each deployed model keeps its own compute resources.

| Strategy | Implementation on Agent Platform |
| --- | --- |
| **Canary** | Deploy the new version to the same endpoint with a small share (for example 5 %), watch errors, latency and business metrics, then raise the share step by step to 100 % and undeploy the old version |
| **A/B test** | Two versions on the same endpoint with a fixed split (for example 50/50) for a defined period; log the deployed model ID of each prediction (returned as `deployedModelId`) with the outcome and compare |
| **Blue/green** | Deploy the new version with 0 % traffic, test it, then switch 100 % in one change; the old version stays deployed for instant rollback |
| **Rollback** | Set the old deployed model back to 100 % (it is still deployed), or redeploy the previous version from Model Registry |
| **Shadow (mirror)** | Not a built-in split option: the application or a proxy sends a copy of each request to the new model and discards its answer |

```bash
# Deploy version 2 next to version 1 (deployed model ID 111) with 10 % of traffic.
# "0" means the model being deployed by this command; the percentages must add up to 100.
gcloud ai endpoints deploy-model 4567 --region=us-central1 \
  --model=1234567890@2 --display-name=churn-v2 \
  --machine-type=n2-standard-4 --min-replica-count=2 --max-replica-count=6 \
  --traffic-split=0=10,111=90

# Later: shift all traffic to version 2 (a deployed model missing from the map gets no traffic)
gcloud ai endpoints update 4567 --region=us-central1 --traffic-split=222=100
```

The same patterns exist elsewhere: **Cloud Run** splits traffic between revisions (with revision tags to test a revision on its own URL before it gets traffic), and **GKE** splits with Gateway API route weights or a service mesh.

| Requirement | Answer |
| --- | --- |
| Compare a new version with real traffic, limit the impact of a bad model | Canary with a small traffic share on the same endpoint |
| Measure which version yields more conversions | A/B split, record the deployed model ID with each prediction, compare outcomes |

> **Exam trap.** Traffic splitting is not supported on private endpoints that use private services access (VPC peering). If a private endpoint must also do a canary, use a dedicated private endpoint based on Private Service Connect, which supports traffic split.

> **Exam tip.** Machine type, accelerator and container cannot be changed on a deployed model: deploy the model again with the new settings, move traffic to it, then undeploy the old deployment. Only replica counts, autoscaling metric targets and container logging can be changed in place (mutate the deployed model).

<!-- section: pre-post-processing | objectives: 4.1.5 -->
## Inference preprocessing and postprocessing

Raw requests rarely match what the model expects (scaling, encoding, tokenization, image resizing), and raw outputs rarely match what the application needs (labels instead of class indices, thresholds, business rules). Where that code runs is an exam decision.

| Option | When |
| --- | --- |
| **Transformations inside the model** (Keras preprocessing layers, the TensorFlow Transform graph exported with the model, a scikit-learn `Pipeline` saved as one artifact) | The same logic must run in training and serving with no extra service: the strongest protection against training-serving skew |
| **BigQuery ML `TRANSFORM` clause** | BigQuery ML models: the preprocessing declared at `CREATE MODEL` is applied automatically by `ML.PREDICT` |
| **Custom inference routine** | Python `preprocess` and `postprocess` methods around a standard model, packaged into a container by the SDK, without writing a web server |
| **Custom container** | Full control: any framework, any server, any processing |
| **Feature lookup at request time** | Features the client does not have (customer history): read from Feature Store online serving before calling the model |
| **Batch preprocessing with Dataflow or BigQuery** | Heavy transformations on batch inference input, written to Cloud Storage or BigQuery before the batch job |
| **Application or Cloud Run service in front of the endpoint** | Business postprocessing that changes often or combines several models; keeps the model container simple |

A custom inference routine implements a predictor with three steps; the SDK builds the image, which you push to Artifact Registry and import like any custom container:

```text
class ChurnPredictor(Predictor):
    def load(self, artifacts_uri):        # load model and the fitted scaler from Cloud Storage
        ...
    def preprocess(self, request):        # JSON instances -> scaled numpy array
        ...
    def predict(self, instances):          # call the model
        ...
    def postprocess(self, scores):        # probabilities -> {"churn": true/false, "score": 0.82}
        ...
```

Payload rules shape the design: a shared public endpoint accepts requests and responses of up to 1.5 MB and a 60-second timeout; dedicated endpoints allow 10 MB. For images and documents, send a Cloud Storage URI or a resized image rather than large base64 payloads.

> **Exam trap.** Reimplementing the training preprocessing in the client application (for example in Java while training used pandas) is the classic source of training-serving skew. Ship the transformation with the model, or share one library or one feature source.

<!-- section: key-points -->
## Key points

- Online inference = model deployed to an endpoint, synchronous; batch inference = `BatchPredictionJob` on the model, no endpoint, results in Cloud Storage or BigQuery, no autoscaling.
- Data already in BigQuery with a BigQuery ML model: `ML.PREDICT`. Online serving of a BigQuery ML model: register it in Model Registry and deploy it.
- Model Garden: managed API when offered, or one-click deployment of open models to an endpoint or GKE. Cloud Run for serverless, scale-to-zero containers; GKE when Kubernetes control is a stated requirement.
- Prebuilt containers: TensorFlow, PyTorch, scikit-learn (`model.joblib`) and XGBoost (`model.bst` or `model.joblib`), the last two CPU only; the optimized TensorFlow runtime is past end of availability. GPU serving needs a TensorFlow SavedModel or a custom container.
- Custom container: HTTP server on `AIP_HTTP_PORT` (8080), liveness failure restarts it, health failures only stop routing, health and predict routes, `instances` in, `predictions` out, image in a regional Artifact Registry repository.
- Model Registry: versions under one parent model, aliases (exactly one `default`), labels, evaluations per version.
- Canary and A/B on one endpoint with a traffic split; keep the old version deployed for rollback; no traffic split on private services access endpoints.
- Put preprocessing in the model, the BigQuery ML `TRANSFORM` clause or a custom inference routine to avoid training-serving skew.
