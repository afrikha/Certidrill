Once a model is deployed, the exam moves to production concerns: features that must be fetched in milliseconds, endpoints that must stay off the public internet, accelerators that must pay for themselves, and replicas that must follow the traffic. Each question gives a latency, throughput, security or cost requirement; the answer is the endpoint type, the online store, the machine and the autoscaling setting that meet it with the least effort.

<!-- section: feature-serving | objectives: 4.2.1 -->
## Serving features with Agent Platform Feature Store

**Agent Platform Feature Store** (the current Feature Store, built on BigQuery) serves the same feature values to training and to online inference.

| Concept | Meaning |
| --- | --- |
| Offline store | Your **BigQuery** tables or views: no copy, no separate offline store to maintain. Training sets and historical (point-in-time) values are read from BigQuery |
| Feature group | Registers a BigQuery table or view as a feature source; each feature is a column. The source has an entity ID column and a timestamp column |
| Online store | The serving infrastructure (feature online store) that answers low-latency lookups |
| Feature view | A set of features copied from BigQuery into an online store and kept fresh by **data sync** |
| Online serving | The application fetches the feature values of one or more entity IDs (for example `customer_id`) from a feature view, then calls the model |

**Online serving types:**

| Type | Status | Characteristics |
| --- | --- | --- |
| **Bigtable online serving** | Current, recommended | Large data volumes (terabytes), high durability, scheduled **and** continuous data sync; no embeddings management (use Vector Search for embeddings) |
| Optimized online serving | **Deprecated**: no new features since May 17, 2026, sunset on February 17, 2027 | Public or Private Service Connect endpoint, embeddings management, scheduled sync only. Not an answer for new designs; migrate to Bigtable online serving |

Feature Store (Legacy), the older product with its own featurestore, entity types and ingestion, is also deprecated (shutdown February 17, 2027): never choose it for a new solution.

Freshness is a sync decision. **Scheduled sync** (a cron on the feature view) refreshes on a timetable; **continuous sync** (Bigtable online serving) propagates BigQuery updates as they arrive. By default the online store serves the latest non-null value; to serve nulls as the latest value, set `dense` on the feature group with Bigtable serving and a scheduled sync.

```text
Request (customer_id=C-1042)
  -> Feature Store online serving: fetch feature view "customer_profile"
       {orders_30d: 7, avg_basket: 58.2, days_since_last_visit: 2}
  -> Agent Platform endpoint: predict(request fields + fetched features)
  -> response
Training: same BigQuery tables, point-in-time join on the timestamp column
```

| Requirement | Answer |
| --- | --- |
| Same feature definitions for training and online inference, data already in BigQuery | Feature Store: feature groups on the BigQuery tables, feature view with Bigtable online serving |
| Features must reflect BigQuery updates within seconds | Continuous sync (Bigtable online serving) |
| Serve embeddings for similarity search | Vector Search, not Bigtable online serving |

> **Exam trap.** "Compute the features again in the serving application" creates two implementations that drift apart. The exam answer for shared, fresh, low-latency features is the online store of Feature Store fed from the same BigQuery source as training.

<!-- section: endpoint-types | objectives: 4.2.2 -->
## Public and private endpoints

Agent Platform Inference offers four endpoint types for online inference:

| Feature | Shared public | Dedicated public | Dedicated private (Private Service Connect) | Private (private services access) |
| --- | --- | --- | --- | --- |
| Network path | Internet, shared serving plane | Internet, dedicated plane | Private, through a PSC endpoint in your VPC | Private, through VPC peering |
| Request payload limit | 1.5 MB | 10 MB | 10 MB | 10 MB |
| Inference timeout | 60 seconds | Up to 1 hour | Up to 1 hour | 60 seconds |
| Protocols | HTTP | HTTP or gRPC | HTTP or gRPC | HTTP |
| Streaming (server-sent events) | No | Yes | Yes | No |
| VPC Service Controls | Supported | **Not supported** | Supported | Supported |
| Traffic split | Yes | Yes | Yes | **No** |
| Quota (queries per minute) | 30,000 | Unlimited | Unlimited | Unlimited |
| Latency | Not optimized | Optimized | Optimized | Optimized |

Google recommends **dedicated public** and **dedicated private (PSC)** endpoints as best practice. The shared public endpoint is the only one that serves tuned Gemini models and AutoML models. Private Service Connect endpoints don't support Explainable AI, and private services access endpoints don't support request-response logging.

| Requirement | Endpoint |
| --- | --- |
| Internet clients, large payloads or long generation, streaming responses | Dedicated public |
| Traffic must not traverse the internet, on-premises clients over Cloud VPN or Cloud Interconnect, inside a VPC Service Controls perimeter | Dedicated private endpoint based on Private Service Connect |
| Private access plus canary or A/B traffic split | Private Service Connect endpoint (private services access endpoints do not split traffic) |
| Endpoint inside a VPC Service Controls perimeter, internet path acceptable | Shared public (dedicated public is not supported with VPC Service Controls) |
| Serve a tuned Gemini model | Shared public endpoint |

Securing the call path in addition to the network:

- Clients call the endpoint with IAM credentials: grant `roles/aiplatform.user` (or a narrower custom role with the predict permission) to the caller's service account only.
- Protect the project with a **VPC Service Controls** perimeter so that models, training data and predictions cannot be copied to projects outside it.

> **Exam trap.** "Must not be reachable from the internet" and "use VPC Service Controls" together rule out the dedicated public endpoint twice: it is public, and it is not supported with VPC Service Controls. The answer is the Private Service Connect endpoint.

<!-- section: serving-hardware | objectives: 4.2.3 -->
## Choosing CPU, GPU, TPU or edge

| Hardware | Choose for serving when |
| --- | --- |
| **CPU** (E2, N1, N2, N2D, N4, C2, C2D, C3) | Tree models (XGBoost, scikit-learn), small neural networks, low or irregular traffic, cost first. Only option for the scikit-learn and XGBoost prebuilt containers |
| **GPU** (G2 with NVIDIA L4, G4, A2, A3 with H100 or H200, A4 with B200, A4X) | Large neural networks, images, video, LLMs, high-throughput batched inference. L4 (G2) is the cost-efficient inference GPU; A3 and A4 for the largest models |
| **TPU** | Large JAX or PyTorch/XLA models at high throughput, LLM serving from Model Garden on TPU, with the PyTorch prebuilt container or a compatible serving stack in a custom container |
| **Edge** | Inference must run on the device: offline operation, no network round trip, data that must not leave the device. Export a compact model (for example TensorFlow Lite, now LiteRT) and run it on the phone, camera or gateway |

Rules the exam checks:

- One GPU type per deployed model or batch inference job; machine series such as A2 and G2 come with a fixed number of GPUs.
- GPUs need a TensorFlow SavedModel or a custom container (not the scikit-learn or XGBoost prebuilt containers). GPUs are not recommended for AutoML tabular models.
- On GPU deployments, default autoscaling follows whichever of CPU or GPU utilization is higher.
- Billing is per VM, and for high availability you use at least two VMs. Sharing a multi-GPU VM between replicas (coscheduling) and partitioning a GPU with NVIDIA Multi-Instance GPU (MIG) are **Preview**: not exam answers.
- Cost levers: **Spot VMs** for interruptible batch inference, **reservations** when capacity must be assured (for example a scale-up for a seasonal peak).

| Requirement | Answer |
| --- | --- |
| Gradient-boosted model, 50 requests per second, lowest cost | CPU machine type with autoscaling |
| 7B-parameter open model, interactive latency, moderate cost | GPU (L4 on G2), vLLM serving from Model Garden |
| Quality inspection on a factory line with unreliable connectivity | Edge model on the device |

> **Exam trap.** A GPU does not speed up an XGBoost model served with the prebuilt container: that container is CPU only. Choose a larger or compute-optimized CPU machine, or move to a custom container that supports GPU inference.

<!-- section: serving-autoscaling | objectives: 4.2.4 -->
## Scaling the serving backend with throughput

Agent Platform endpoints scale the number of replicas of each deployed model between `minReplicaCount` and `maxReplicaCount`.

| Setting or metric | Default and behavior |
| --- | --- |
| `minReplicaCount` | At least 1 for standard deployments: replicas that are always running (and billed). Set it for the baseline load and for availability |
| `maxReplicaCount` | Upper bound; **quota is reserved for the maximum**, not for the running replicas |
| CPU utilization | Enabled by default, target 60 % |
| GPU duty cycle | Enabled by default, target 60 % |
| Request count per replica (requests per minute) | Disabled by default; set a target for request-driven scaling |
| Evaluation | Every 15 seconds over the previous 5-minute window: replicas = ceil(current × current utilization / target). Scale-up can happen within 15 seconds; scale-down waits for the 5-minute window |
| Scale to zero, vLLM KV cache, queue-size and DCGM metrics | **Preview**: not exam answers |

Scaling has latency: a new replica must provision a VM, download the container and load the model. For predictable peaks, raise `minReplicaCount` before the peak (for example a scheduled update before a sales event) instead of relying on reactive scaling, and keep capacity assured with a reservation for scarce GPUs.

```bash
gcloud ai endpoints deploy-model 4567 --region=us-central1 \
  --model=1234567890@3 --display-name=ranker-v3 \
  --machine-type=g2-standard-8 \
  --min-replica-count=2 --max-replica-count=20 \
  --autoscaling-metric-specs=gpu-duty-cycle=70 \
  --traffic-split=0=100
```

Containerized serving outside Agent Platform scales differently:

| Platform | Scaling mechanism |
| --- | --- |
| Cloud Run | Instances scale on concurrent requests (per-instance **concurrency**), from zero by default; set minimum instances to avoid cold starts |
| GKE | Horizontal Pod Autoscaler on CPU, GPU or custom metrics (queue depth, tokens), cluster autoscaler or node auto-provisioning for GPU nodes |
| Batch inference job | No autoscaling: set the starting replica count and machine type for the throughput you need |

| Requirement | Answer |
| --- | --- |
| Latency spikes at the start of every morning peak | Increase `minReplicaCount` (or scale up ahead of the peak); autoscaling reacts too late |
| Throughput above the shared endpoint quota | Dedicated endpoint (no QPM quota) |
| Avoid paying for idle GPUs on a rarely used internal model | Cloud Run with GPU (scales to zero) or batch inference, not a Preview feature |

> **Exam tip.** Quota is consumed by `maxReplicaCount`. A deployment that fails with a quota error even though few replicas run usually has a maximum set too high for the regional quota.

<!-- section: production-tuning | objectives: 4.2.5 -->
## Tuning models for training and serving in production

Production tuning trades accuracy, latency, throughput and cost. The exam expects the right lever for the bottleneck described.

| Bottleneck or goal | Lever |
| --- | --- |
| Model too large or too slow on the target hardware | **Quantization** (lower precision weights), **distillation** into a smaller student model, pruning; validate accuracy after each change |
| Neural network too slow on CPU | GPU machine type (TensorFlow SavedModel or custom container); the optimized TensorFlow runtime is past end of availability, not a lever for new deployments |
| LLM throughput | Serving engine with continuous batching and paged KV cache (vLLM, as deployed from Model Garden), tensor parallelism across GPUs for models that do not fit on one |
| Many requests with small payloads | Batch several instances in one request (the `instances` array) to amortize overhead |
| Feature lookups dominate latency | Precompute features into the Feature Store online store; avoid joins at request time |
| Several small models with low traffic each | Share VMs: multiple models on a deployment resource pool, instead of one underused VM per model |
| Training quality before deployment | Hyperparameter tuning jobs on Agent Platform with a capped trial count; early stopping implemented in the training code; evaluate on a held-out set that matches production data |
| Serving cost of a stable, high-volume generative workload | Provisioned throughput for Gemini models; for self-deployed models, right-size the accelerator and use reservations |

A practical tuning loop: set a service-level objective (for example p95 under 100 ms at 500 requests per second), load-test the endpoint, read the endpoint metrics (latency, replica count, CPU or GPU utilization, errors), change one lever, repeat.

> **Exam trap.** Adding replicas does not reduce the latency of a single request that is slow because the model is too large: it only adds throughput. Single-request latency is reduced by a smaller or optimized model, a faster accelerator or less work per request.

<!-- section: key-points -->
## Key points

- Feature Store keeps features in BigQuery (offline) and serves them through feature views on Bigtable online serving; continuous sync for freshness; Vector Search for embeddings. Optimized online serving and Feature Store (Legacy) are deprecated.
- Endpoints: dedicated public (10 MB, 1 hour, gRPC, streaming, no VPC Service Controls), dedicated private with Private Service Connect (private, VPC Service Controls, traffic split), shared public (1.5 MB, 60 s, 30,000 QPM, tuned Gemini), private services access (no traffic split).
- CPU for tree models and cost; GPU (L4 for cost-efficient inference) for neural networks and LLMs; TPU for large XLA models at scale; edge when the device must work offline.
- Autoscaling targets 60 % CPU and 60 % GPU duty cycle by default, evaluated every 15 s over 5 minutes; quota is reserved for `maxReplicaCount`; scale to zero is Preview.
- Raise the minimum replicas before predictable peaks; batch jobs do not autoscale.
- Replicas add throughput, not lower single-request latency: optimize the model (quantization, distillation) or use a faster accelerator for that.
