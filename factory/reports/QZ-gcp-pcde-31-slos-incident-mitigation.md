# QZ-gcp-pcde-31-slos-incident-mitigation — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/31-slos-incident-mitigation.yaml`: 10 questions `gcppcde-qz-31-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 3.1.1, Q2 3.1.3, Q3 3.1.2, Q4 3.3.2, Q5 3.3.3, Q6 3.1.1, Q7 3.3.1, Q8 3.1.3, Q9 3.1.2, Q10 3.3.2.
- Types: 8 single, 2 multi (Q9, Q10; "Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing).
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 31-slos-incident-mitigation` → 0 problem(s), 0 warning(s).

## Overlap with the mock exam
The bank has ~65 questions on these six objectives. Avoided decisions already tested there (capacity scaler 0 on one of several backends, DNS failover, cordon/drain, Cloud Deploy targets rollback, MIG canary rollback, request-based latency SLO, burn rate 4 → 7.5 days, 99.9 % downtime, serial dependencies alone). Closest remaining: Q10 combines the decisions of 3c-add-gke-hpa-max and 3b-as-gke-pending-pods (both caps must be raised together, plus the `kubectl scale` trap); Q2 is the 99.95 % row of the table where 3a-nines-downtime-999 asks 99.9 %.

## Facts verified (WebFetch, 2026-12-01)
- Concepts in service monitoring: SLO stricter than contractual commitments; error budget = (1 − goal) × eligible events; windows-based = good intervals / total intervals; rolling period 1–30 days; calendar periods reset budget.
- Alerting on your burn rate: burn rate 1 = baseline; fast burn 10× over 1–2 h, slow burn 2× over 24 h; max lookback 24 h; `select_slo_burn_rate`.
- Cloud Run autoscaling: CPU and concurrency targets 60 %, no memory-based scaling; at max instances requests queue (3.5 × average startup time or 10 s) then fail with 429.
- Backend services overview: capacity scaler 0 fully drains a backend; 0 can't be used when the backend service has only one backend.
- Cloud Armor rate limiting: throttle vs rate-based ban, IP key, exceed action deny(429) recommended.
- Kubernetes Deployments: `kubectl rollout undo --to-revision`, revisionHistoryLimit 10, don't set `.spec.replicas` when an HPA manages scaling.
- GKE HPA: "Horizontal Pod autoscaling doesn't change the number of nodes".
- SRE availability table: 99.95 % = 21.6 min/month, 4.38 h/year.

## Doubts / not verified
- Q10 option b: that an HPA overrides a manual `kubectl scale` above `maxReplicas` is standard Kubernetes behaviour; the fetched pages only say not to set `.spec.replicas` when an HPA manages scaling.
- Q8: the parallel/series availability arithmetic is not on the referenced page (the SRE availability table); it is the chapter's own rule ("dependencies in series cap availability").
- Q4 option d: connection draining semantics not re-fetched (bank 3b-drain-remove-backend already documents them).
- Outlier detection (chapter 3.3.1 table) could not be verified: the outlier detection concepts URL failed and the backend services page did not contain the section; no question uses it.

## Chapter issues (content/gcp-pcde/course/chapters/31-slos-incident-mitigation.en.md)
- Drain table: add that a capacity scaler of 0 isn't allowed on the only backend of a backend service (documented restriction, now tested by Q7).
- Drain table says connections finish "within the connection draining timeout" when the capacity scaler is 0; not verified on the fetched page, check against the connection draining doc.
- Cloud Run 429: the chapter says requests are held "briefly"; the docs give the window (3.5 × average startup time or 10 s, whichever is greater). Optional precision.
- Compliance period: the docs limit rolling periods to 1–30 days; the chapter's "rolling window of n days" could state the bound.
