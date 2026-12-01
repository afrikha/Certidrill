# Q-gcp-pmle-4c — report

24 questions in `content/gcp-pmle/questions/serving/`, prefix `gcppmle-4c-`: 4.2.4 = 12, 4.2.5 = 12; single 19, multi 5; difficulty 5 easy / 12 medium / 7 hard. `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-4c-` → 24 files, 0 problem(s).

No other question existed in `questions/serving/` when the batch was written (no overlap check possible with 4a/4b batches; the 1a `tune-*` items are BigQuery ML / Gemini tuning, not hyperparameter tuning jobs).

## Pages fetched (2026-11-30/12-01)

- Scale inference nodes by using autoscaling (docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling): 60 % CPU / GPU defaults, request count disabled by default, 15 s / 5-minute window, ceil formula, quota reserved for `maxReplicaCount`, batch uses `startingReplicaCount` and ignores max, scale to zero Preview, `mutateDeployedModel` fields, one worker per core.
- Configure GPU for Cloud Run services; GKE LLM inference autoscaling best practices; Optimized TensorFlow runtime; Share resources across deployments; Overview of hyperparameter tuning; Create a hyperparameter tuning job; Provisioned Throughput overview (not used: body content not returned).

## Doubts

1. **Optimized TensorFlow runtime** (`gcppmle-4c-optimized-tf-runtime`): the page still documents it, but its stable images list ends at TF 2.17 with an end-of-availability date of July 11, 2025, and the page gives no launch stage. The feature may be effectively stale; drop or rewrite the question if a reviewer confirms it is no longer offered for new models.
2. **`gcppmle-4c-gpu-only-metric`**: the doc says that a deployment configured with CPU-only scaling no longer scales on GPU; I infer the symmetric behavior (explicit GPU-only spec ignores CPU). Not stated word for word.
3. **`gcppmle-4c-peak-reservation-multi`**: the "stockouts without reservations" statement is on the autoscaling page in the scale-to-zero section; the course also mentions reservations for scarce GPUs. The shared public endpoint QPM quota in a distractor explanation comes from the course chapter (not re-fetched).
4. **Cloud Run GPU**: the page gives no launch stage for full (non-fractional) GPU; treated as GA (fractional GPU is Preview and not used).
5. **Hyperparameter tuning early stopping**: the docs say the console "Enable early stopping" toggle has no effect; the course chapter 42 lists "early stopping" as a 4.2.5 lever — the course may need a correction. Not tested here.
6. Reference titles: for pages where the fetch returned only the short H1 (Cloud Run GPU, GKE, optimized runtime, co-hosting, hyperparameter tuning), the title is the H1 without the "| … | Google Cloud Documentation" suffix.
