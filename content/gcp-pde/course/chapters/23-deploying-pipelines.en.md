A pipeline that works once on a laptop is not in production. It must be triggered at the right time or on the right event, chained to the steps it depends on, retried when it fails, and changed safely through version control, tests and automated deployment. Exam questions ask which orchestrator fits a workload (Managed Service for Apache Airflow, Workflows, a scheduled query, Cloud Scheduler) and how to release a new version of a DAG, a Dataform project or a running Dataflow job without losing data.

<!-- section: choosing-orchestrator | objectives: 2.3.1 -->
## Choosing the orchestration service

| Service | Model | Choose it when |
| --- | --- | --- |
| Managed Service for Apache Airflow (formerly Cloud Composer) | Python DAGs on a provisioned Airflow environment; operators for BigQuery, Dataflow, Managed Service for Apache Spark, Cloud Storage and many non-Google systems; sensors, retries, backfills | Data pipelines with many dependent steps across services, backfills of past dates, teams that already use Airflow, hybrid or multicloud tasks |
| Workflows | Serverless YAML or JSON steps calling HTTP services and Google Cloud connectors; billed per step executed; millisecond latency | Service orchestration: chain Cloud Run, Cloud Run functions and API calls, event-driven, low cost when idle |
| BigQuery scheduled queries | A recurring SQL statement | One query or procedure on a schedule, nothing else |
| Dataform workflow configurations | Scheduled execution of SQLX actions in dependency order | SQL transformations inside BigQuery |
| Cloud Scheduler | Managed cron that calls an HTTP target, a Pub/Sub topic or a workflow | Trigger one thing on a schedule |
| Eventarc | Routes events (for example a Cloud Storage object finalized) to Cloud Run or Workflows | Start processing when a file arrives |

Differences between the two general orchestrators, from Google's comparison:

| Criterion | Managed Airflow | Workflows |
| --- | --- | --- |
| Designed for | Data-driven workflows (ETL/ELT) | Orchestrating HTTP-based services |
| Definition | Python DAG files, dependencies resolved automatically | YAML or JSON, imperative flow control |
| Latency | Seconds (batch) | Milliseconds |
| Billing | Provisioned environment capacity | Per step executed, scales to zero |
| Backfill and re-run of past runs | Yes | No |
| Data passed between steps | XCom, small (48 KB) | Variables, up to 512 KB |

Environment versions: Managed Airflow Gen 3 (Airflow 2 or 3) for new environments; Gen 1 is legacy.

```python
from datetime import datetime, timedelta
from airflow import DAG
from airflow.providers.google.cloud.sensors.gcs import GCSObjectExistenceSensor
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

with DAG("daily_sales", start_date=datetime(2026, 11, 1), schedule="0 3 * * *",
         catchup=True, default_args={"retries": 2, "retry_delay": timedelta(minutes=5)}) as dag:
    wait_file = GCSObjectExistenceSensor(
        task_id="wait_file", bucket="example-landing",
        object="sales/{{ ds }}/_SUCCESS", mode="reschedule")
    load = BigQueryInsertJobOperator(
        task_id="build_daily", configuration={"query": {
            "query": "CALL `example-data.sales.build_daily`('{{ ds }}')",
            "useLegacySql": False}})
    wait_file >> load
```

Good DAG practice for the exam: idempotent tasks keyed by the logical date (`{{ ds }}`), retries with delay, sensors in `reschedule` mode or deferrable operators so waiting does not hold a worker slot, heavy processing pushed to Dataflow, BigQuery or Spark rather than run inside Airflow workers.

```yaml
main:
  steps:
    - runQuery:
        call: googleapis.bigquery.v2.jobs.query
        args:
          projectId: example-data
          body:
            query: "CALL `example-data.sales.refresh_kpis`()"
            useLegacySql: false
        result: queryResult
    - notify:
        call: http.post
        args:
          url: https://report-refresh-123456789012.europe-west1.run.app/refresh
          auth:
            type: OIDC
```

Workflows features that appear in scenarios: **connectors** to Google Cloud APIs that wait for long-running operations (a BigQuery job, a Dataflow template launch) without polling code; `try`/`retry`/`except` blocks with backoff policies; **parallel** branches and iterations; **callbacks** that pause an execution until an external system calls back (human approval); triggers from Cloud Scheduler, Eventarc or a direct API call; the workflow runs as a service account that holds only the roles its steps need.

Airflow tasks typically start work in other services rather than doing it:

| Work | Operator family (Google provider) |
| --- | --- |
| Run SQL or a procedure in BigQuery | `BigQueryInsertJobOperator` |
| Launch a Dataflow Flex Template | `DataflowStartFlexTemplateOperator` |
| Create an ephemeral Spark cluster, submit a job, delete the cluster | `DataprocCreateClusterOperator`, `DataprocSubmitJobOperator`, `DataprocDeleteClusterOperator` (trigger rule `all_done` on the delete task) |
| Run a serverless Spark batch | `DataprocCreateBatchOperator` |
| Wait for a file | `GCSObjectExistenceSensor` |

The operator names keep the former Dataproc name even though the product is now Managed Service for Apache Spark.

> **Exam trap.** Running a full Managed Airflow environment just to trigger one daily query adds cost and operations: a scheduled query, a Dataform workflow configuration or Cloud Scheduler is enough. Conversely, ten dependent steps across BigQuery, Dataflow and Spark with backfills call for Airflow, not chained Cloud Scheduler jobs.

> **Exam tip.** "Start processing as soon as a file lands in Cloud Storage" is event-driven: an Eventarc trigger (or a Pub/Sub notification) on the bucket, not a DAG polling every minute.

<!-- section: cicd | objectives: 2.3.2 -->
## CI/CD for data pipelines

The same principles as application code apply: everything in Git, automated tests, build once, promote the same artifact from development to production, and infrastructure as code.

| Asset | Build and test | Deploy |
| --- | --- | --- |
| Airflow DAGs | Cloud Build runs unit tests and a DAG import test (no syntax or import errors, no cycles) | Copy the DAG files to the `dags/` folder of the environment's Cloud Storage bucket (`gcloud composer environments storage dags import`); separate development and production environments |
| Dataflow pipeline | Unit tests with `TestPipeline` and assertions; build a **Flex Template** (container image in Artifact Registry plus a template spec file in Cloud Storage) | Launch the template with environment-specific parameters; no build tools on the launching side |
| Dataform project | Compile on each commit; assertions and unit tests | Release configurations compile a Git branch or tag (with compilation overrides such as a schema suffix per environment); workflow configurations schedule execution |
| Infrastructure (datasets, topics, buckets, environments, IAM) | Plan in the pipeline | Terraform applied by Cloud Build with a dedicated service account |

```bash
gcloud dataflow flex-template build gs://example-templates/orders.json \
  --image-gcr-path=europe-west1-docker.pkg.dev/example-ci/dataflow/orders:1.4.0 \
  --sdk-language=PYTHON --flex-template-base-image=PYTHON3 \
  --py-path=. --env=FLEX_TEMPLATE_PYTHON_PY_FILE=orders.py

gcloud dataflow flex-template run orders-20261130 \
  --template-file-gcs-location=gs://example-templates/orders.json \
  --region=europe-west1 --parameters=input_subscription=projects/example-prod/subscriptions/orders
```

**Releasing a new version of a streaming Dataflow job** is the classic exam topic:

| Action | Effect | Use when |
| --- | --- | --- |
| Update (`--update`, same job name, `--transform_name_mapping` for renamed steps) | Replaces the running job in place, keeps in-flight data and state after a compatibility check | Code change compatible with the existing state (same windowing, compatible coders) |
| Drain | Stops reading new data, processes buffered data, closes open windows and emits their (possibly incomplete) results | Incompatible change: drain the old job, then start the new one |
| Cancel | Stops immediately; buffered and in-flight data is lost | Stop a job whose data does not matter, or after replaying from the source |
| Snapshot | Saves the state of a streaming job to start a new job from it | Back up state before a risky change, or restart with the saved state |

```bash
python orders.py --runner=DataflowRunner --region=europe-west1 \
  --job_name=orders-stream --update \
  --transform_name_mapping='{"ParseOrders":"ParseAndValidateOrders"}'

gcloud dataflow jobs drain 2026-11-30_02_15_10-1234567890 --region=europe-west1
```

Promotion between environments:

- Separate projects for development, test and production; the CI/CD service account deploys to production, people do not.
- Parameterize project IDs, datasets, buckets and subscriptions; never hard-code them in DAGs or pipelines.
- Run integration tests on a small sample in a test project, with data validation (row counts, Dataform assertions) before promotion.

> **Exam trap.** Cancelling a streaming job to deploy new code loses buffered data; prefer update, or drain when the change is incompatible. Draining a job with incompatible windows is not an update: the new job starts with empty state.

> **Exam trap.** Deployment Manager reached end of support on 2026-03-31; for infrastructure as code use Terraform (or Infrastructure Manager, which runs Terraform).

<!-- section: key-points -->
## Key points

- Managed Airflow for data-driven DAGs with dependencies, retries and backfills; Workflows for low-latency, serverless service orchestration billed per step.
- Scheduled queries, Dataform workflow configurations or Cloud Scheduler for a single recurring action; Eventarc for file-arrival triggers.
- DAGs: idempotent tasks keyed by logical date, retries, reschedule sensors or deferrable operators, processing pushed to the data services.
- CI/CD: Git, Cloud Build tests, DAGs synced to the environment bucket, Dataflow Flex Templates in Artifact Registry, Dataform release and workflow configurations, Terraform for infrastructure.
- Streaming Dataflow changes: update when compatible, drain then restart when not, never cancel when buffered data matters; snapshots save state.
