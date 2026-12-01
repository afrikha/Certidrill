# QZ-gcp-pcd-12-apis-events-orchestration — report

File: `content/gcp-pcd/quizzes/12-apis-events-orchestration.yaml` (10 questions, English only, 8 single + 2 multi). Check: `npx tsx factory/check-quiz.ts gcp-pcd 12-apis-events-orchestration` → 0 problem(s), 0 warning(s).

Objectives: 1.1.9 (q1, q6), 1.1.14 (q2, q4, q10), 1.1.7 (q3, q8), 1.1.13 (q5, q7), 1.1.8 (q9).

## Chapter issues found against current docs (2026-11-30)

- **Apigee SpikeArrest (section api-management).** The SpikeArrest policy page now says rate smoothing (`UseEffectiveCount` = false, token bucket split into intervals) **isn't supported for Apigee organizations** and recommends `UseEffectiveCount` = true (sliding window, counts synchronized across message processors, bursts allowed within the rate). The chapter's "enforced in smaller intervals" describes the old default; update it.
- **API Gateway quotas.** The API Gateway pages ("About quotas", "Quotas and limits") don't document the configuration syntax; it is on the Cloud Endpoints page "Configuring quotas", which is labeled **Beta** and requires the unit `1/min/{project}` and an API key. The chapter presents per-consumer quotas as a plain API Gateway feature; consider stating the stage/limits.
- **Traffic splitting table**: Cloud Deploy canary also supports Cloud Run services (and worker pools, not jobs); the chapter lists Cloud Deploy canary only in the GKE column. A 100% canary phase is not allowed for Cloud Run.
- The old design-guide URL `docs.cloud.google.com/apis/design/errors` now redirects to `google.aip.dev/193`; if the chapter or bank links it, update the link.
- AIP-154: etag mismatch must return `ABORTED` (changed from `FAILED_PRECONDITION` on 2021-03-05); the chapter doesn't cover etags at all (q8 tests it as API design reasoning for 1.1.7) — consider adding one line.

## Doubts and unverified facts

- q9 option a: "quota limits in an API Gateway config are per minute per consumer project" is taken from the Cloud Endpoints (Beta) quotas page; the cited API Gateway "About quotas" page doesn't state the unit.
- q3: the HTTP 429 ↔ RESOURCE_EXHAUSTED mapping is shown in an AIP-193 example; the page has no full code-to-HTTP table.
- q6: exactly-once delivery being pull-only comes from the chapter and the exactly-once page (not re-fetched in this run). The push page confirms resend after an expired ack deadline; subscription-properties confirms 10 s default / 600 s maximum.
- q5: the rollouts page documents `--remove-tags` but doesn't state explicitly that traffic percentages are unchanged; this follows from tags being separate from percentages.
- q8: the HTTP status of ABORTED (409) was not verified and is not stated in the question.
- Cloud Deploy automatic phase advancement uses deploy analysis with an `advanceRolloutRule`; its launch stage wasn't stated, so q7's correct option doesn't rely on it.

## Pages fetched (used as references)

pubsub/push, pubsub/subscription-properties, workflows/overview, google.aip.dev/193, google.aip.dev/154, tasks/creating-http-target-tasks, pubsub/choosing-pubsub-or-cloud-tasks, run/rollouts-rollbacks-traffic-migration, deploy/deployment-strategies/canary, apigee SpikeArrest policy, api-gateway/quotas-overview. Also fetched, not cited: api-gateway/quotas, api-gateway/about-api-gateway, endpoints/openapi/quotas-configure, apigee what-apigee (body not returned). A fetch of the Apigee "comparing Quota and SpikeArrest" page failed (client error).
