# QZ-gcp-pde-23-deploying-pipelines

File: `content/gcp-pde/quizzes/23-deploying-pipelines.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 23-deploying-pipelines` → 0 problem(s), 0 warning(s).

## Coverage
2.3.1: q1, q3, q5, q6, q7, q8. 2.3.2: q2, q4, q9, q10. Avoided bank decisions (reschedule sensors, trigger_rule cleanup, logical-date reruns, presubmit DAG tests, transform-name mapping, drain for side inputs, snapshots, update-options).

## Verified on fetched pages (2026-12-01)
- Cloud Scheduler: managed cron; HTTP, Pub/Sub, App Engine targets; at-least-once delivery, targets should be idempotent.
- Dataflow stop: cancel stops processing including buffered data (in-flight data may be lost); drain closes windows, can emit partially filled windows.
- Flex Template update: `gcloud dataflow flex-template run` with `--update`, same job name and region; replacement keeps the name, gets a new job ID; `update-options` changes min/max workers only.
- Deferrable operators (Managed Airflow Gen 3 page): `deferrable` parameter, at least one triggerer; DataflowStartFlexTemplateOperator supports it (provider 8.9.0+).
- Workflows: parallel branches and shared variables; `http.default_retry` (429, 502, 503, 504, connection errors; 5 retries, backoff 1 s → 60 s, ×1.25); HTTP requests carry no token by default, `auth: type: OIDC` for Cloud Run, OAuth2 for googleapis.com.
- Deployment Manager end of support 2026-03-31, turned down after 2027-06-30; migrate to Infrastructure Manager (Terraform).
- Testing: TestPipeline JUnit rule, PAssert, Direct Runner; end-to-end tests on the Dataflow runner in a preproduction project.

## Unverified
- q6: that `mode="reschedule"` doesn't exist on DataflowStartFlexTemplateOperator and that it has `wait_until_finished` (Airflow provider knowledge, not on a fetched Google page).
- q7: the exact HTTP status Cloud Run returns without a token is deliberately not stated in the stem.

## Chapter notes (not edited)
- The chapter's Workflows example uses `auth: type: OIDC`, consistent with the docs. Nothing out of date found in the chapter for these points.
- The DAG import deprecation table on "Write Airflow DAGs" lists DataflowStartYamlJobOperator as the replacement for the Dataflow SQL operator; the chapter doesn't mention Dataflow SQL, so no change needed.
