# C-gcp-pcd-3 — course chapters 32-gke-deploy, 41-data-apis, 42-observability (EN only)

Check: `npx tsx factory/check-cert.ts gcp-pcd 32-gke-deploy 41-data-apis 42-observability` → 0 problems for these chapters; `content:validate --course` → 0 problem(s).

## Verified on docs.cloud.google.com (2026-11-30)
- GKE HPA: ~15 s sync, 10 % tolerance, 300 s scale-down stabilization default in GKE, utilization needs requests, no HPA+VPA on CPU/memory.
- Workload Identity Federation for GKE: principal identifier, `roles/iam.workloadIdentityUser` + `iam.gke.io/gcp-service-account`, always on in Autopilot.
- Ingress health check derived from readinessProbe only if Pods exist at Ingress creation.
- Cloud SQL connectors (Java, Python, Go, Node.js), Auth Proxy embedded in Cloud Run, PSC default private IP option for new projects.
- Pub/Sub subscription defaults (ack 10 s/10–600 s, retention 7 d/10 min–31 d, expiration 31 d, DLQ 5–100, filters immutable); exactly-once pull only, same region.
- Cloud Storage retry codes and idempotency/preconditions; batch: 100 calls, any order, no uploads/downloads, counts n against quota.
- Service Usage enable/disable effects; ADC search order.
- Structured logging special fields; log-trace linkage fields; traceparent / X-Cloud-Trace-Context formats.
- Error Reporting grouping, notifications (new group, resolved regression, muted none, 20/project/60 min), roles.
- Observability Analytics name (formerly Log Analytics), no aggregation in Logs Explorer; Profiler languages, overhead, 30-day retention; log-based metrics not retroactive.
- Gemini Cloud Assist: Preview (Pre-GA terms), investigations restricted since 2026-04-10 to Premium Support / account-team access, "Investigate log" in Logs Explorer, data-location caveat.

## Doubts / not verified on a fetched page (written from established knowledge)
- Probe field defaults (periodSeconds 10, timeoutSeconds 1, failureThreshold 3), rolling update 25 % defaults, terminationGracePeriodSeconds 30: upstream Kubernetes defaults, not fetched.
- External metric name `pubsub.googleapis.com|subscription|num_undelivered_messages` via the Custom Metrics Stackdriver Adapter: not re-fetched.
- `SERVICE_DISABLED` reason, `gcloud services disable --force`, Cloud Run Invoker for push OIDC, Cloud SQL Instance User role, `ReportedErrorEvent` @type, Error Reporting statuses list (Open/Acknowledged/Resolved/Muted) and issue linking: the corresponding doc pages failed to load (manage-errors returned client_error).
- `_Required` 400 days / `_Default` 30 days retention: not re-fetched.
- Main doubt: objective 4.3.5 (AI-assisted observability) rests entirely on Gemini Cloud Assist, which is still Preview; the chapter teaches it because the objective names it, and says a GA mechanism wins when the stem demands one.
- 41-data-apis is ~2,600 words by `wc` (code blocks included); prose alone is near the 2,200 upper bound.
