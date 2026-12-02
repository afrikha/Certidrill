# Q-gcp-pmle-4b

49 questions in `content/gcp-pmle/questions/serving/gcppmle-4b-*.yaml` (English only, status draft): 4.1.5 = 13, 4.2.1 = 12, 4.2.2 = 12, 4.2.3 = 12. Single 39, multi 10 (3 / 3 / 2 / 2; 5 options, "Choose two.", no scoring NOTE because the blueprint scores multi all or nothing). Difficulty 10 easy / 23 medium / 16 hard. Correct single positions: a 9, b 9, c 10, d 11.

Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-4b-` → 49 files, 0 problem(s); `npm run content:validate -- --cert gcp-pmle --prefix gcppmle-4b-` → 0 problem(s), 0 warning(s).

Overlap: before this batch, only `lowcode/gcppmle-1a-*` existed (BigQuery ML `TRANSFORM` already tested there, so not reused). `gcppmle-4c-*` (4.2.4/4.2.5) appeared during the work: two of my drafts duplicated its decisions (A3 reservation for a peak, GPU instead of replicas for single-request latency) and were replaced by `hw-large-forest-memory` and `hw-xgboost-custom-gpu`. No `gcppmle-4a-*` file existed when I finished; a 4.1.x question on custom inference routines or preprocessing written there may overlap with 4.1.5.

## Pages fetched (all references point to these)
docs.cloud.google.com/vertex-ai/docs/: predictions/custom-prediction-routines, predictions/choose-endpoint-type, predictions/configure-compute, featurestore/latest/overview, featurestore/latest/create-featureview; also run/docs/configuring/services/gpu (not referenced).

## Doubts
- Reference titles: the egress proxy blocks direct access to docs.cloud.google.com, so `<title>` could not be read. Titles follow the "<H1> | Gemini Enterprise Agent Platform | Google Cloud Documentation" pattern. The overview page H1 was reported as "About Feature Store on Gemini Enterprise Agent Platform", which gives a long title. Check it.
- `ep-predict-least-privilege`: the permission name `aiplatform.endpoints.predict` and the role display names "Vertex AI User" / "Vertex AI Administrator" come from knowledge. They may have been renamed to Agent Platform.
- `pp-handler-raw-body`: that the default handler expects a JSON body and that `preprocess()` receives the parsed request is from knowledge. The page only says handlers get the raw request and suit non-JSON input and headers.
- `pp-cir-publish-steps`, `pp-local-endpoint-test`: the SDK calls (`build_cpr_model`, `push_image`, `Model.upload`, `deploy_to_local_endpoint`) are confirmed. The launch stage of custom inference routines was not shown in the excerpt.
- `pp-transform-graph`: exporting the TFX Transform graph in the serving signature is from knowledge (TFX docs not fetched).
- `pp-shared-transform-multi`: that a scikit-learn `Pipeline` (standard transformers only) is servable by the prebuilt container is from knowledge.
- `fs-same-location`: the `EU` multi-region as a valid Feature Store location is inferred from continuous sync accepting `eu` sources. The "dual-region not supported" fact is confirmed.
- `fs-historical-training-set`: the overview confirms point-in-time queries in the offline store. The exact API (for example the SDK's historical feature fetch) is not named in the question.
- `hw-one-gpu-type`: deploying the same model twice on one endpoint with different machine types is from knowledge. The one-GPU-type rule is confirmed.
- `hw-spot-batch`: Spot VMs for inference are confirmed. Their use for batch inference jobs specifically is from knowledge.
- `hw-tpu-large-xla`: the page only links to a separate TPU serving guide (not fetched). The question stays at the "TPU for large XLA/JAX models" level.
- `hw-gpu-memory-sizing`: per-GPU memory (L4 24 GB, A100 80 GB, H100 80 GB, H200 141 GB) is confirmed. That `g2-standard-96`, `a2-ultragpu-8g` and `a3-highgpu-8g` are offered for Agent Platform inference is from knowledge (`a3-ultragpu-8g` is confirmed).
- `hw-edge-reasons-multi`: the LiteRT naming is from the course chapter, not from a fetched page.
- Not used because they are Preview or not confirmed: MIG partitioning (Preview), coscheduling (stage not shown), scale to zero on endpoints, fractional Cloud Run GPU.
