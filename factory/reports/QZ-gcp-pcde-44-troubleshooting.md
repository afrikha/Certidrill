# QZ-gcp-pcde-44-troubleshooting — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/44-troubleshooting.yaml`: 10 questions `gcppcde-qz-44-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 4.4.3, Q2 4.4.1, Q3 4.4.4, Q4 4.4.2, Q5 4.4.1, Q6 4.4.2, Q7 4.4.1, Q8 4.4.1, Q9 4.4.5, Q10 4.4.3.
- Types: 8 single, 2 multi (Q7, Q9; "Choose two.", 5 options, no scoring NOTE).
- Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 44-troubleshooting` -> 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Dropped planned items that repeated bank decisions: `CLOUD_LOGGING_ONLY` for user-specified build SA (1b-cb-logging-user-sa), trace field format (4b-tr-log-format), N+1 spans (4b-tr-waterfall-n-plus-1), Cloud Deploy rollback (2b-strat-cd-rollback, 1b-cd-rollback-target), Cloud Run background CPU (3b-as-run-background), Cloud Run revision rollback. Q4 (build `timeout` vs `queueTtl`) is the mirror of 4c-pipe-build-queuettl-expired (different failure, different field). Q6 (execution SA needs actAs on the Cloud Run runtime SA) is close in theme to 4c-pipe-deploy-execution-sa but concerns a different identity and permission.

## Facts verified (WebFetch, 2026-12-01)
- Cloud Build schema: default `timeout` 60 minutes, max 24 hours; `queueTtl` default 3600s.
- MIG autohealing: probes from `130.211.0.0/22` and `35.191.0.0/16`; gcloud/API initial delay default 0 s (console 300 s); unhealthy VMs are repaired.
- Health checks overview: ingress allow rules required for probers.
- GKE image pulls: 403 -> Artifact Registry Reader on the repository for the node SA (or imagePullSecret SA); 401 -> access scope; no Private Google Access -> i/o timeout.
- Cloud Deploy service accounts: execution SA needs Cloud Deploy Runner + runtime permissions; for Cloud Run "Cloud Run Developer and Service Account User".
- Log-based alerting policies don't operate on excluded logs.
- External ALB troubleshooting: `backend_connection_closed_before_data_sent_to_client` -> backend keepalive above the LB's 600 s, 620 s recommended.
- Cloud SQL manage connections: pools share and reuse connections to improve connection latency.
- Kubernetes docs: Pending -> `kubectl describe pods` scheduler messages; Service with no endpoints -> check selector vs pod labels.
- Error Reporting: grouping by exception type and topmost frames.

## Doubts / not verified
- Q7: readiness failing -> pods excluded from the Service's ready endpoints is standard Kubernetes behaviour but the fetched Debug Services section doesn't state it.
- Q6: the Cloud Deploy page doesn't say explicitly that the actAs must be granted on the runtime SA itself; least privilege reasoning (SA-level vs project-level grant) is standard IAM practice.
- Q1 reference: the fetched URL `error-reporting/docs/grouping-errors` returned the title "Error Reporting overview"; it may redirect.
- Q3: Data Access audit logs routed to `_Default` (not `_Required`) is from general knowledge, not re-fetched.
- Q9: cross-region round-trip latency as the cause of the 110 ms statements is reasoning, not a quoted figure.

## Chapter issues (content/gcp-pcde/course/chapters/44-troubleshooting.en.md)
- Cloud Build table, "Build times out: Default timeout too short": the default is now 60 minutes (max 24 h); worth stating the value and contrasting with `queueTtl` (default 1 h).
- Infrastructure table: GKE `ImagePullBackOff` row could distinguish 403 (IAM), 401 (access scope, node pool must be recreated) and i/o timeout (Private Google Access).
- MIG row: add that the gcloud/API default initial delay is 0 s (console 300 s), a common cause of premature recreation.
- Application table, "HTTP 5xx only from the load balancer": add the `backend_connection_closed_before_data_sent_to_client` / keepalive 620 s case and `backend_timeout` vs backend service timeout.
- Observability table: add that log-based alerting policies, like log-based metrics, see nothing that an exclusion filter drops.
- Cloud Deploy: the execution SA also needs Service Account User on the Cloud Run runtime SA (the chapter mentions it only for Cloud Build).
