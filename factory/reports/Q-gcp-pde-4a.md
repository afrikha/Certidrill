# Report Q-gcp-pde-4a (GCP-PDE, domain analysis, objectives 4.1.1 to 4.2.1)

44 standalone questions in `content/gcp-pde/questions/analysis/gcppde-4a-*.yaml`: 4.1.1 8, 4.1.2 7, 4.1.3 7, 4.1.4 8,
4.1.5 7, 4.2.1 7 (4.1.2 one under target, 4.1.4 one over, both within ±1). Single 36 / multi 8 (all "Choose two.", 5 options,
no scoring NOTE because the blueprint scores multi all or nothing). Difficulty 9 easy / 21 medium / 14 hard.
English only, `status: draft`. Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-4a-` and
`npm run content:validate -- --cert gcp-pde --prefix gcppde-4a-` both report 0 problem(s).

Overlap check: no analysis question existed. Stems in `design/` were grepped; the 1a security questions (SHA-256 join,
row + column security, authorized views, deterministic encryption, discovery) were avoided. 4.1.5 tests other decisions:
Masked Reader + data policy, rule precedence (email mask vs last four), last four, `TRUE` filter, `SESSION_USER()`,
taxonomy enforcement, replace-with-infoType.

## Pages fetched (2026-12-01) and cited
BI Engine intro; materialized views intro; create materialized views; cached results; data masking intro; row-level
security intro; column-level access control intro; query partitioned tables; CREATE MODEL for generalized linear models;
feature preprocessing overview; Feature Store overview (Gemini Enterprise Agent Platform); Data Studio data credentials;
Analyze data with Data Studio; Use Connected Sheets; Looker Google BigQuery connection; Looker aggregate awareness;
BigQuery DataFrames intro; query performance insights; optimize query computation; HyperLogLog++ functions;
SDP de-identifying sensitive data. The Dataform incremental tables page failed to fetch, so no Dataform question was written.

## Doubts and facts not fully confirmed on a fetched page
- `ml-transform-clause`: the fetched preprocessing overview confirms that `TRANSFORM` defines custom preprocessing but
  not, in the excerpt read, that it is saved with the model and applied automatically by `ML.PREDICT`. That is well known
  and stated in the course chapter, but check it.
- `pre-looker-datagroup-trigger`: the aggregate awareness page confirms `materialization` with `datagroup_trigger`;
  the datagroup `sql_trigger` mechanism comes from memory of the Looker datagroup docs (not fetched).
- `pre-mv-max-staleness`: the MV intro gives the 30 minutes to 3 days range; that `max_staleness` lowers cost by
  serving the last refresh comes from the course chapter and general docs, not from a quoted sentence.
- `bi-engine-statistics`: the BI Engine page names `bi_engine_statistics` in `INFORMATION_SCHEMA.JOBS`; that it reports
  the reasons for non-acceleration comes from the Job reference (`BiEngineStatistics`), not fetched.
- `pre-scheduled-ranking-table`: the "Create materialized views" page lists window functions as unsupported for
  incremental views. Non-incremental materialized views (`allow_non_incremental_definition`) probably accept them, so that
  option was deliberately not offered; the stem's "once a day after the nightly load" decides for a scheduled query.
- `bi-mv-smart-tuning`: whether smart tuning needs the MV in the same dataset as the base table wasn't checked; the stem
  doesn't depend on it.
- `sec-taxonomy-enforcement`: the column-level page says enforcement applies the restrictions but doesn't state the
  behaviour without enforcement explicitly (clear values readable). Widely documented, but check it.
- `bi-engine-unsupported-tables`: the BI Engine page says row-level security isn't accelerated; the row-level security
  page says the same for materialized views. Data masking's effect on BI Engine wasn't checked, so no masked table is used.
- `ml-auto-class-weights`: the GLM page says to use `AUTO_CLASS_WEIGHTS` only with logistic regression; the question uses
  logistic regression.
- The Data Studio credentials page lives under `docs.cloud.google.com/data-studio/...` (redirect from
  support.google.com/looker-studio); the reference URL omits the redirect's query parameters.
- Connected Sheets page is inconsistent on pivot table row limits (100,000 vs 200,000); no question depends on it.
