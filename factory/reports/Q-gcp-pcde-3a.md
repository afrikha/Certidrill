# Q-gcp-pcde-3a — report

47 questions in `content/gcp-pcde/questions/sre/` (prefix `gcppcde-3a-`): 3.1.1 = 12, 3.1.2 = 12, 3.1.3 = 12, 3.2.1 = 11.
Types: single 38, multi 9 (one "Choose three." with 6 options). Difficulty: 10 easy / 22 medium / 15 hard.
Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-3a-` → 0 problem(s); `content:validate` → 0 problems, 0 warnings.
No other gcp-pcde question covered SLOs or error budgets before this batch (only 2 cicd canary questions mention them).

## Facts verified (WebFetch, 2026-12-01)

- SLO concepts page: request-based vs windows-based (a precomputed percentile metric requires windows-based), rolling periods 1–30 days, calendar budget resets, calendar request-based budget grows with traffic (extrapolated), budget can go negative, 500 SLOs per service.
- Burn-rate page: fast burn 10× over 1–2 h, slow burn 2× over 24 h, lookback max 24 h, short lookbacks noisy at low traffic.
- Time-series selectors page: only `select_slo_burn_rate` is recommended for alerting; `select_slo_budget_fraction`, `select_slo_budget` and `select_slo_compliance` are marked "don't use in alerting policies".
- Microservices / Creating an SLO pages: App Engine and Cloud Service Mesh (single GKE cluster) are auto-detected; GKE namespaces/services/workloads and Cloud Run services are candidates; GKE-based and custom services get the Other SLI type only.
- GKE maintenance exclusions (scopes, limits, 92-day rule), release channels (Extended up to 24 months, Standard only; no-channel deprecated, removal 2027-06-14), project shutdown (30-day recovery, ID not reusable), service account deletion (bindings kept with `deleted:` prefix up to 60 days), MIG rolling updates (regional fixed surge must be 0 or ≥ number of zones).

## Doubts and choices

- The fetch summary of the SLO concepts page mentioned a maximum settable goal of 99.9 %, which looks doubtful (the course and other docs use 99.99 % goals). No question depends on a maximum goal value. A reviewer should check this.
- Cloud Run SLI types offered in the SLO console are not stated in the docs fetched; `eb-cloud-run-candidate` only states that Cloud Run is a candidate service. `sli-cloud-run-metrics` uses the `request_count` (`response_code_class` label) and `request_latencies` metric names from memory (not re-fetched).
- Project liens are Preview (alpha command): not used.
- Production readiness review and launch checklist have no Google Cloud documentation page; `svc-prr-handoff`, `svc-launch-readiness` and `svc-retire-callers` reference the Well-Architected "operational readiness" page, which covers load testing and SLOs but not PRRs by name. Toil and error budget policy reference sre.google (allowed host).
- `nines-hundred-percent` and `nines-relax-target` both end with a target lower than requested, but they test different decisions (100 % leaves no budget vs. a copied target that fails cost-benefit).
- `nines-*` arithmetic questions use time-based objectives over 30 days (43,200 minutes), stated in the stems.
