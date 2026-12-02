# Q-gcp-pmle-2b — questions, domain collaboration, prefix `gcppmle-2b-` (2026-12-01)

50 files in `content/gcp-pmle/questions/collaboration/`: 2.2.2, 2.2.3, 2.3.1, 2.3.2, 2.3.3 × 10 each (8 single + 2 multi per objective; 40 single / 10 multi). Difficulty 10 easy / 25 medium / 15 hard (2/5/3 per objective). English only, `status: draft`.
Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-2b-` → `50 files, 0 problem(s)`.
No `gcppmle-` collaboration questions existed before this batch (only `lowcode/` was present), so there were no stems to deduplicate against. 2.2.1 (notebook security) belongs to 2a: this batch avoids security decisions in 2.2.2.
Multi stems end with "Choose two." and have no scoring NOTE (`blueprint.scoring.multi: all_or_nothing`).

## Pages fetched (docs.cloud.google.com), used as references
- Introduction to Gemini Enterprise Agent Platform Experiments; Introduction to ... ML Metadata; Introduction to ... Pipelines
- Gen AI evaluation service overview; Evaluate a judge model
- Overview of Model Garden; Use models in Model Garden
- Introduction to Agent Platform Workbench; Introduction to Colab Enterprise
- Model versioning with Model Registry; Evaluate AutoML classification and regression models

## Doubts
- **Reference titles**: for "Evaluate a judge model", "Overview of Model Garden" and "Use models in Model Garden", the fetch returned only the H1; the suffix "| Gemini Enterprise Agent Platform | Google Cloud Documentation" was taken from sibling pages. Check them.
- **Not on a fetched page, kept from long-standing knowledge**: `TABLESAMPLE` sampling into a DataFrame (`sample-bigquery-into-pandas`); Workbench custom containers must be **derived** from a Google-provided base container, so a generic image is not an option (fetched text only says "modified Google-provided base container"); AuROC looks optimistic on rare classes (`eval-rare-fraud-auprc` distractor explanation); self-managed Kubeflow Pipelines on GKE as the choice when you need control of the cluster (`env-kubeflow-gke-control`); scikit-learn Pipeline export as the fix for training-serving skew (`skew-sklearn-pipeline`).
- **Naming**: the Experiments page still says "Vertex AI TensorBoard". The questions say "TensorBoard" / "managed TensorBoard resource" and avoid a product name.
- Pairwise vs pointwise judge configuration (multi-sampling, response flipping) is on a page I didn't fetch: not tested.
- Model Garden "model as a service" partner APIs vs self-deploy: only self-deploy partner models were described on the fetched page, so `mg-partner-self-deploy` tests only self-deploy facts (Enable to purchase, partner machine types, Google-managed project).
- The Workbench executor running on GPUs isn't on the fetched page: not tested. Runs that use parameters and continue while the instance is stopped are both verified.
- The objective 2.3.1 example "Kubeflow Pipelines" is read as open-source KFP on GKE (`env-kubeflow-gke-control`) vs KFP SDK on Agent Platform Pipelines (`env-kfp-from-gke`). These are two different decisions, each made by a stated requirement.
