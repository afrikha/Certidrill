# Q-gcp-pcde-5a — GCP-PCDE, domain optimization, objectives 5.1.1, 5.1.2, 5.2.1, 5.2.2, 5.2.3

## Output
- 40 standalone questions in `content/gcp-pcde/questions/optimization/`, prefix `gcppcde-5a-`, 8 for each objective.
- Types: single 32, multi 8 (all "Choose two.", 5 options; no scoring NOTE because the blueprint scores multi all_or_nothing).
- Difficulty: 8 easy / 20 medium / 12 hard. Correct positions of single questions: a 8, b 8, c 8, d 8.
- English only, `status: draft`.
- Checks: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-5a-` → 40 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-5a-` → 0 problem(s), 0 warning(s).

## De-duplication
- Existing stems grepped before writing (foundations, cicd, sre). `gcppcde-1a-exclusion-per-sink` (exclusion per sink), `gcppcde-2d-iam-role-recommender` (IAM recommender for least privilege) and `gcppcde-3b-cap-*` (CUDs, reservations) test other decisions than this batch.
- The parallel batch `gcppcde-5b-` (5.2.4–5.2.8) appeared in the same folder while this batch was being written. Three of my questions tested the same decision with the same answer as 5b questions (claim with etag, idle VM `gcloud recommender` command, Autopilot Spot Pods label) and were replaced by `aa-viewer-least-privilege`, `aa-review-yearly-job` and `spot-pods-grace-period`. Remaining proximity: `5a-aa-bq-export-setup`/`-facts` (setup roles and behavior of the export) vs `5b-rec-export-bigquery` (choose the export); `5a-res-rightsize-before-commit` (order: rightsize, then commit) vs `5b-rec-cud-sizing` (whose distractor c "apply rightsizing then commit to the total fleet" is wrong for a different reason); `5a-spot-no-commitment` vs `5b-discount-stacking-facts` (same fact, Spot not covered by flexible CUDs, in a different form). A reviewer may want to check these pairs.

## Pages fetched (all references point to these)
Spot VMs; Observability pricing (cloud.google.com/stackdriver/pricing); What is Active Assist; Recommendations (key concepts); Export recommendations to BigQuery; Agent Platform Observability overview; Agent Runtime "Set up monitoring"; Cloud Profiler overview; Application Monitoring overview; GKE cost allocation; Instance schedules; Autoclass; CUD overview; Autopilot Spot Pods.

## Doubts and points not fully verified
1. **Resource-based CUDs and Spot** (`spot-no-commitment`, option b explanation): the CUD page fetched states only that compute flexible commitments can't be used for Spot or preemptible VMs. That resource-based commitments don't apply to Spot VMs comes from the course chapter and memory, not from a fetched sentence.
2. **Recommender viewer roles** (`aa-viewer-least-privilege`): the role IDs `roles/recommender.computeViewer` and `roles/recommender.viewer` and the Security Reviewer role were not read on a page; only the principle (per-recommender roles; IAM recommender permissions expose policy bindings) was verified on "What is Active Assist". Check the role IDs on the Recommender IAM page.
3. **Dismissing**: the key-concepts summary said the API can't dismiss recommendations (only the console can), which contradicts `gcloud recommender recommendations mark-dismissed`. Questions say "dismiss" without naming the channel.
4. **IAM recommender observation window** (`aa-review-yearly-job`): the stem avoids the exact window (90 days in the course); not verified on the IAM recommender page.
5. **Data Access audit logs** (`obs-data-access-scope`): the reference (pricing page) covers billing only; that Data Access logs are off by default and configured per service in the audit config is from memory and the course. BigQuery Data Access logs were avoided because of their special default.
6. **Load balancer metric** (`obs-lb-metric-instead`): the `response_code_class` label of `loadbalancing.googleapis.com/https/request_count` and the backend service `--logging-sample-rate` (`obs-lb-sample-success`, distractor) were not read on a fetched page.
7. **Log-based alerting cannot detect absence** (`perf-agent-tool-call-metric`, option d) and **legacy Monitoring agent not usable on GKE** (`perf-app-labels-otel`, option c): from knowledge, not fetched.
8. **Application labels via OpenTelemetry or Managed Service for Prometheus**: the Application Monitoring page says this for app-generated metrics and traces; `perf-app-labels-otel` uses metrics only so that both options are complete solutions.
9. **Cloud Profiler on Cloud Run**: the overview page doesn't list Cloud Run as an environment (the course chapter shows a Cloud Run example). Questions use GKE only. The course owner of chapter 51 may want to check this.
10. **Agent Runtime metric delay**: the overview page gives sampling every 60–120 s and visibility within 180–420 s (consistent with the course's "up to about 7 minutes"); no question depends on it.
11. **Spot preemption notice**: the Spot page mentions a preemption notice duration of 120 s or 0 s (default); its launch stage was not checked, so no question uses it, and `spot-checkpoint` relies only on the best-effort 30-second shutdown period.
12. **Spot Pods grace period**: `spot-pods-grace-period` uses the 15-second maximum stated on the Autopilot Spot Pods page; GKE Standard Spot node grace periods were not checked and aren't used.
