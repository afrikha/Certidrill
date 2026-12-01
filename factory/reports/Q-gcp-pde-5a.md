# Report Q-gcp-pde-5a (GCP-PDE, domain maintenance, objectives 5.1.1 to 5.4.1)

52 standalone questions in `content/gcp-pde/questions/maintenance/gcppde-5a-*.yaml`: 7/7/7/7/6/6/6/6 per objective
(5.1.1, 5.1.2, 5.1.3, 5.2.1, 5.2.2, 5.3.1, 5.3.2, 5.4.1). Types single 42 / multi 10; difficulty 10 easy / 26 medium /
16 hard. English only, `status: draft`. Correct single answers spread a 9 / b 11 / c 11 / d 11.
Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-5a-` and
`npm run content:validate -- --cert gcp-pde --prefix gcppde-5a-` both report 0 problem(s), 0 warning(s).

## Overlap check
Existing stems on related decisions were read and avoided: `1c-req-predictable-cost` (on-demand to commitment),
`1c-req-workload-isolation` (split a shared reservation), `1a-gov-folders-reservation`, `1c-plan-hadoop-ephemeral`,
`1b-orch-idempotent-rerun` (MERGE/partition fix of WRITE_APPEND), `2c-orch-scheduled-query-merge`, `2c-orch-airflow-backfill`,
`1b-mon-*` (Dataflow failed job, system lag, Beam counter, Pub/Sub oldest unacked age), `1b-dr-bigquery-managed-dr`.
Closest remaining neighbours: `5a-sched-rerunnable-pipeline` (logical date + partition overwrite, multi) and
`1b-orch-idempotent-rerun` (single, write disposition only); `5a-crit-dedicated-reservation` (on-demand to dedicated
reservation) and `1c-req-workload-isolation` (inside an existing reservation). A reviewer may want to drop one of each pair.

## Pages fetched (2026-12-01) and used as references
BigQuery: Introduction to workload management; Understand reservations; Understand BigQuery editions; Use query queues;
Run a query; Create custom query quotas; Estimate and control costs; Scheduling queries; JOBS view; Monitor health and
resource utilization. Managed Service for Apache Spark: Cluster Scheduled Deletion; Autoscale clusters; Workflow Templates
overview; serverless overview. Managed Service for Apache Airflow: Write Airflow DAGs; Monitor environments with Cloud
Monitoring. Dataflow: Use Flexible Resource Scheduling. Cloud Logging: Configure log-based alerting policies.

## Doubts and facts not confirmed on a fetched page
- `cost-time-travel-overwrite`: time travel window configurable 2 to 7 days and fail-safe fixed (not configurable) are
  from memory; the fetched cost page only says the 7-day default window can be reduced and that overwrites under physical
  billing add storage charges.
- `cost-partition-cluster-scan`: partition pruning and clustering reducing bytes billed are from memory (standard); the
  fetched page confirmed LIMIT on non-clustered tables and logical-bytes billing for on-demand queries.
- Airflow core behaviour (catchup, trigger rules `all_done` / `none_failed` / `one_success`, sensor reschedule mode,
  XCom stored in the metadata DB) is from Airflow knowledge; the Google page fetched covers fixed start_date, one DAG per
  module, idempotent tasks, no SubDAGs, DockerOperator, heavy tasks on separate GKE, dags/ vs data/.
- `dag-heavy-container-task`: `GKEStartPodOperator` on a separate GKE cluster is the correct answer; the Google page
  names both KubernetesPodOperator and GKEStartPodOperator, so KubernetesPodOperator was deliberately not offered as a distractor.
- `crit-pipeline-assignment`: that load jobs without a PIPELINE assignment run in the free shared pool is from memory
  and the course chapter; the job-type list itself was fetched.
- `crit-dedicated-reservation` / `crit-baseline-autoscale-facts` / `cap-commitment-baseline`: "commitments discount
  baseline slots only" is from the course chapter and memory; the editions page fetched only lists commitment plans.
- `obs-jobs-by-label` option c: claim about Admin Activity logs not carrying query billing stats is from memory.
- `prio-optional-job-creation`: the eligibility of a given query for job-less execution is decided by BigQuery; the stem
  only claims lower latency for short queries, as the page says.
- The `reservations-intro` page states a 50-slot minimum per reservation; the course chapter does not mention it (no
  question depends on it).
- Project caps (max slots per project, min 100) were seen on the reservations page but their launch stage was not
  checked, so no question uses them.
