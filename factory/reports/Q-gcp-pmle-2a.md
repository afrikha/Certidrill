# Q-gcp-pmle-2a — 50 questions, collaboration domain (2026-12-01)

Files: `content/gcp-pmle/questions/collaboration/gcppmle-2a-*.yaml` (50, English only).
Counts: 2.1.1 / 2.1.2 / 2.1.3 / 2.1.4 / 2.2.1 = 10 each; single 40, multi 10 (2 per objective, 5 options, choose 2, no scoring note because multi is all_or_nothing); difficulty 10 easy / 25 medium / 15 hard.
Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-2a-` -> 50 files, 0 problem(s); `content:validate` 0 warning(s).
Before writing, no gcp-pmle questions existed. While I worked, the `gcppmle-2b-` batch (2.2.2–2.3.3) appeared in the same folder. I rewrote one multi (`explore-large-table-memory`) so that it does not repeat the TABLESAMPLE decision of `gcppmle-2b-sample-bigquery-into-pandas`. `nb-workbench-custom-env` (Workbench vs Colab Enterprise for conda/custom containers) is close to `gcppmle-2b-conda-kernel-older-pytorch` (conda kernel inside Workbench), but it tests a different decision.

## Pages fetched
Feature Store overview, Create a feature view instance, Serve historical feature values, ML.FEATURES_AT_TIME, SDP transformation reference, SDP discovery overview, BigQuery data masking intro, Colab Enterprise intro, Create a runtime template, Choose a notebook solution, Workbench introduction, Create a Workbench instance, BigQuery DataFrames intro, object tables intro, table snapshots intro, BigQuery feature preprocessing overview, Dataflow ML, TensorFlow Transform get started, serverless Spark overview, VPC SC with Agent Platform (body truncated).

## Doubts / facts not seen on a fetched page
- **Feature Store historical serving through the SDK (`fetch_historical_feature_values`) is Preview** (seen on the page). Point-in-time questions use BigQuery `ML.ENTITY_FEATURES_AT_TIME` / `ML.FEATURES_AT_TIME` instead (the page shows no launch-stage label). The ENTITY_ variant's per-entity cutoff comes from the FEATURES_AT_TIME page pointer. Its own page failed to load.
- The course chapter 21 says a point-in-time lookup is done through Feature Store. The real path is BigQuery functions, since the SDK path is Preview. You may want to align the course.
- "Choose a notebook solution" says that only Workbench offers idle shutdown, while the Colab Enterprise intro and the runtime-template page show idle shutdown for runtimes. No question depends on this.
- From long-standing knowledge, not on a fetched page:
  - BigQuery ML `TRANSFORM` preprocessing is applied automatically by `ML.PREDICT`.
  - `ML.FEATURE_INFO` returns min/max/mean/null counts. The page only says "statistics".
  - `ML.TRAINING_INFO` and `ML.WEIGHTS` outputs.
  - Character masking that leaves the last N characters unmasked.
  - Deterministic encryption tokens are not numeric-format.
  - Single-user Workbench mode means only that user can access the instance.
  - VPC SC details (API names in the perimeter, blocking of cross-perimeter copies).
  - Private Google Access needed for Workbench without an external IP. The create page says a network "with Private Google Access enabled or can reach the internet".
- Workbench security options (root access, file downloading, terminal, nbconvert) are checkboxes on the create page. Their defaults were not shown.
- `nb-workbench-dedicated-sa` relies on "you can't change the specified service account" (create page).
- Reference titles are copied as the fetch returned them. "Create a Agent Platform Workbench instance" keeps Google's typo, and two titles have no product suffix (data profiles, BigQuery DataFrames). One reference is on www.tensorflow.org (tf.Transform), and the validator accepted it.
- Option-length check: in `nb-private-google-access`, the correct option is still slightly longer (105 vs 98 characters).
