# Q-gcp-pcd-4b — report

48 questions in `content/gcp-pcd/questions/integration/` (prefix `gcppcd-4b-`): 4.2.2 ×12, 4.2.3 ×12, 4.3.1 ×12, 4.3.2 ×12. Types: single 38, multi 10. Difficulty: 10 easy / 24 medium / 14 hard. `factory/validate.ts` and `content:validate`: 0 problem(s).

## Overlap avoided
Already tested elsewhere, so not repeated: API pagination design (1a), Pub/Sub retry policy backoff (3a), backoff unit tests (2b), Cloud Storage retry defaults and preconditions (4a), SA basics (dedicated SA, actAs, Token Creator binding, resource-level roles, ADC local impersonation, key in image, GitHub WIF, ID token for Cloud Run s2s), signed URL signer roles (1d), listening on 0.0.0.0/PORT (1a), OOMKilled memory limit (1b). This batch tests other decisions: field masks, short pages, batch semantics, delimiter listings, token caching, retry deadlines, access scopes, metadata header, token lifetime extension, OpenID token role, recreated SA, AWS federation, cross-project BigQuery roles; structured log fields, log-based metric types/retroactivity, Monitoring write rate and cardinality, OTel, Ops Agent, PodMonitoring, Profiler; Logs Explorer, Observability Analytics, log-based alerts vs metric alerts, Data Access logs, uptime checks, Cloud Run 429/memory, CrashLoopBackOff, exclusions.

## Facts checked (WebFetch, docs.cloud.google.com)
storage batch, system-parameters, storage retry-strategy, objects.list, client-libraries-explained, create-short-lived-credentials-direct, compute service-accounts and authenticate-workloads, service-accounts-delete-undelete, BigQuery access-control, structured-logging, logs-based-metrics, monitoring quotas, instrumentation choose-approach, Profiler overview, managed Prometheus setup, log-based alerts, Data Access audit logs, routing overview, Cloud Run troubleshooting, log-analytics (Observability Analytics), uptime checks, GKE CrashLoopBackOff. gcloud flags checked with local gcloud 570 help (`set-service-account --scopes`, `create-cred-config --aws`, `print-access-token`/`print-identity-token`, `logging metrics create`).

## Doubts
- **Metadata server rejection** (`sa-metadata-server-header`): the page says the `Metadata-Flavor: Google` header is required; the exact rejection status (403) isn't stated, so the stem says only "rejects".
- **Access scopes** (`sa-vm-access-scopes`): whether the VM must be stopped to change scopes wasn't confirmed on the fetched page, so the answer doesn't mention stopping.
- **Distribution metric value extraction** (`obs-distribution-metric-latency`): the overview page describes distribution metrics collecting numeric values; the value-extractor syntax itself wasn't fetched and isn't shown.
- **Logging cost** (`ts-exclude-debug-logs-cost`): the explanation that cost comes from ingestion (not retention under 30 days) relies on general Cloud Logging pricing knowledge; the pricing page wasn't fetched.
- **Data Access retroactivity** (`ts-data-access-audit-reads`): "enabling records reads from then on" is inferred (logs aren't generated while disabled), not stated in one sentence.
- **Metrics Explorer by revision** (`ts-revision-latency-and-trace`): the `revision_name` label of Cloud Run request latency metrics wasn't fetched; the reference page is the instrumentation guide.
- **`_Default`/`_Required` retention values** are not used as deciding facts (the routing page didn't state them).
- **Profiler**: GA status not explicitly stated on the overview page (updated 2026-11-10, no deprecation notice), used as a correct answer in `obs-profiler-cpu-hotspot`.
