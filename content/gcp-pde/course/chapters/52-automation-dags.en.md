Chapter 23 chose the orchestrator; this chapter writes the automation. The exam shows Airflow DAG code and asks what it does, why a task runs twice or never, and how to make a schedule safe to rerun. It covers authoring directed acyclic graphs (DAGs) for **Managed Service for Apache Airflow** (formerly Cloud Composer, "Managed Airflow"), and scheduling jobs in a repeatable way with Airflow, BigQuery scheduled queries, Dataform, Workflows and Cloud Scheduler. The exam guide uses the name Cloud Composer; the `gcloud composer` commands keep it.

<!-- section: dag-structure | objectives: 5.2.1 -->
## Anatomy of an Airflow DAG

A DAG is a Python file in the `dags/` folder of the environment's Cloud Storage bucket. The scheduler parses it, creates a **DAG run** for each schedule interval, and runs **tasks** (operator instances) in dependency order on the workers.

```python
import datetime
from airflow import models
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator
from airflow.providers.google.cloud.operators.dataproc import DataprocSubmitJobOperator
from airflow.providers.google.cloud.sensors.gcs import GCSObjectExistenceSensor

default_args = {
    "owner": "data-eng",
    "retries": 2,
    "retry_delay": datetime.timedelta(minutes=5),
    "email_on_failure": True,
    "email": ["data-oncall@tailspin.example"],
}

with models.DAG(
    dag_id="daily_sales",
    schedule="0 3 * * *",                       # every day at 03:00
    start_date=datetime.datetime(2026, 11, 1),  # fixed, never datetime.now()
    catchup=False,                              # do not create runs for missed past intervals
    max_active_runs=1,
    default_args=default_args,
) as dag:

    wait_for_file = GCSObjectExistenceSensor(
        task_id="wait_for_file",
        bucket="tailspin-landing",
        object="sales/{{ ds }}/_SUCCESS",
        mode="reschedule",                      # frees the worker slot between checks
        timeout=60 * 60 * 3,
    )

    clean = DataprocSubmitJobOperator(
        task_id="clean_sales",
        region="europe-west1",
        project_id="tailspin-prod",
        job={
            "placement": {"cluster_name": "etl-cluster"},
            "pyspark_job": {"main_python_file_uri": "gs://tailspin-code/clean.py",
                            "args": ["--date", "{{ ds }}"]},
        },
    )

    load = BigQueryInsertJobOperator(
        task_id="build_daily_sales",
        configuration={"query": {
            "query": "CALL `tailspin-prod.sales.build_daily`(DATE '{{ ds }}')",
            "useLegacySql": False,
        }},
        location="EU",
    )

    wait_for_file >> clean >> load
```

| Element | What to know |
| --- | --- |
| `schedule` | Cron expression, preset (`@daily`, `@hourly`), `timedelta`, or `None` (manual or externally triggered only). Older code uses `schedule_interval` |
| `start_date` | Fixed date; a dynamic value (`datetime.now()`) is re-evaluated at every parse and breaks scheduling |
| Logical date | A run covers an interval; for a daily schedule, the run for day D starts after the interval ends. Template `{{ ds }}` is the logical date (`YYYY-MM-DD`) |
| `catchup` | `True` creates runs for every missed interval since `start_date`; `False` runs only the latest |
| `retries`, `retry_delay` | Per task; set in `default_args` to apply to all tasks |
| `max_active_runs` | Limits concurrent runs of the DAG (avoid overlapping loads) |
| Dependencies | `a >> b` (b after a), `a << b`, lists: `a >> [b, c] >> d` |
| Trigger rules | Default `all_success`; `all_done` for cleanup tasks that must run even after a failure; `one_failed` for alerts |

Operators for Google Cloud work (Google provider package):

| Need | Operator |
| --- | --- |
| Run a BigQuery query, load or extract job | `BigQueryInsertJobOperator` |
| Run a Spark job on Managed Service for Apache Spark | `DataprocSubmitJobOperator` (with `DataprocCreateClusterOperator` / `DataprocDeleteClusterOperator` for a job-based cluster) |
| Start a Dataflow job from a Flex Template | `DataflowStartFlexTemplateOperator` |
| Wait for a file in Cloud Storage | `GCSObjectExistenceSensor` |
| Run a container with heavy CPU, memory or GPU needs | `KubernetesPodOperator` or `GKEStartPodOperator` on a separate GKE cluster, not the environment's own |
| Run a shell command (`gcloud`, `bq`) or a Python function | `BashOperator`, `PythonOperator` |

DAG authoring practices from the Managed Airflow guide:

- One DAG object per Python module; few DAG files; keep parse time low (no heavy top-level code, no API calls at import).
- Each task is an **idempotent** unit of work; do not pack a multi-step workflow into one task.
- No SubDAGs: use task groups. Avoid `DockerOperator`.
- Files needed at parse time go in `dags/`; custom libraries in a nested folder or ZIP, not at the top level of `dags/`.
- Use sensors in `reschedule` mode or deferrable operators (run by the **triggerer**) for long waits, so they do not hold worker slots.

```bash
gcloud composer environments storage dags import \
  --environment=tailspin-airflow --location=europe-west1 \
  --source=dags/daily_sales.py
```

> **Exam trap.** A DAG with `catchup=True` and a `start_date` months in the past launches one run for every missed interval as soon as it is deployed, flooding BigQuery or the cluster. If history should not be reprocessed, set `catchup=False`; if it should, run a controlled **backfill** with `max_active_runs` limited.

> **Exam tip.** Heavy processing does not belong on Airflow workers. Airflow orchestrates; BigQuery, Dataflow, Spark or a pod on a separate GKE cluster do the work.

<!-- section: dag-runtime | objectives: 5.2.1 -->
## Passing data, branching and handling failures in DAGs

| Need | Feature |
| --- | --- |
| Pass a small value (a row count, a file name) between tasks | **XCom**; never pass datasets, write them to Cloud Storage or BigQuery and pass the path |
| Values that differ by environment (bucket, project) | **Airflow variables** or environment variables; templated with `{{ var.value.name }}` |
| Credentials for external systems | **Connections**, backed by Secret Manager (backend `airflow.providers.google.cloud.secrets.secret_manager.CloudSecretManagerBackend`, secrets prefixed `airflow-connections-` or `airflow-variables-`; lookup order Secret Manager, then environment variables, then the Airflow database) |
| Choose one path at run time | `BranchPythonOperator` (or `@task.branch`) |
| Start a DAG when another DAG updates data | Data-aware scheduling with assets (datasets in Airflow 2) or `TriggerDagRunOperator` |
| Group related tasks visually | Task groups |
| Alert on failure | `email_on_failure`, an `on_failure_callback`, or Cloud Monitoring alerts on task failure metrics |
| Stop a task that runs too long | `execution_timeout` on the task |

Rerunning a failed task: clear it in the Airflow UI (with downstream tasks) and the scheduler runs it again for the same logical date. This is safe only if the task is idempotent: `WRITE_TRUNCATE` into a date partition, `MERGE` on a key, or delete-then-insert of the date's rows. An `INSERT` that appends rows duplicates them on every retry.

```sql
-- Idempotent daily load: rerunning the same date replaces the same rows
MERGE `tailspin-prod.sales.daily` T
USING (
  SELECT store_id, DATE '2026-11-29' AS sales_date, SUM(amount) AS revenue
  FROM `tailspin-prod.sales.orders_clean`
  WHERE DATE(order_ts) = '2026-11-29'
  GROUP BY store_id
) S
ON T.store_id = S.store_id AND T.sales_date = S.sales_date
WHEN MATCHED THEN UPDATE SET revenue = S.revenue
WHEN NOT MATCHED THEN INSERT (store_id, sales_date, revenue) VALUES (S.store_id, S.sales_date, S.revenue);
```

> **Exam trap.** Retries hide non-idempotent tasks until the first transient failure: the retry succeeds and the totals double. "Tasks must be safely retried" means writing by partition or key, not appending.

<!-- section: repeatable-scheduling | objectives: 5.2.2 -->
## Scheduling and orchestrating jobs in a repeatable way

Repeatable means: the same input and logical date always give the same result, a run can be retried or backfilled without manual cleanup, and the definition lives in version control and is deployed by CI/CD, not edited in a console.

| Scheduling need | Tool | Repeatability features |
| --- | --- | --- |
| One SQL statement every N hours | **BigQuery scheduled query** | `@run_date` / `@run_time` parameters, destination write disposition, backfill for past dates, service account |
| Graph of SQL transformations in BigQuery | **Dataform** workflow configuration (or release configuration + schedule) | Dependencies with `ref()`, assertions, incremental tables, compiled from Git |
| A few API calls (load, query, launch Dataflow) | **Workflows**, started by **Cloud Scheduler** or Eventarc | Retries with backoff in steps, runtime arguments |
| Many tasks, many systems, backfills, existing Airflow code | **Managed Airflow** DAG | Logical dates, retries, catchup and backfill, clear and rerun |
| A Spark job DAG on a temporary cluster | **Workflow template** with a managed cluster | Parameterized, cluster deleted at the end |
| Trigger on a cron | **Cloud Scheduler** (HTTP, Pub/Sub, App Engine targets) | Retries, time zone |
| Start when a file lands | **Eventarc** trigger on Cloud Storage `object.v1.finalized` | Event-driven, one run per object |

Rules that make a schedule repeatable:

- **Parameterize by date** instead of reading "today" at run time: `{{ ds }}` in Airflow, `@run_date` in scheduled queries, workflow arguments in Workflows. A backfill of 2026-11-15 must process 2026-11-15, not the day it runs.
- **Write per partition** (`table$20261115` with `WRITE_TRUNCATE`, or `MERGE`) so reruns replace data.
- **Run as a service account** with least privilege, never a person's credentials.
- **Wait for inputs** (sensor, `_SUCCESS` marker, event trigger) rather than assuming a file arrived by a given hour.
- **Store DAGs, SQLX, workflows and templates in Git**; deploy through Cloud Build to the environment bucket or the Dataform repository; promote dev → test → prod with variables for project IDs.
- **Monitor and alert** on failures and on runs that did not happen (chapter 53).

```bash
# Trigger one run manually (Airflow CLI through gcloud)
gcloud composer environments run tailspin-airflow --location=europe-west1 \
  dags trigger -- daily_sales
```

A backfill (runs for a past range of logical dates) is started with the Airflow CLI (through `gcloud composer environments run`); its syntax differs between Airflow 2 and Airflow 3, so know the concept rather than one command.

| Requirement | Answer |
| --- | --- |
| Reprocess last week after a bug fix | Airflow backfill (or scheduled query backfill) for those dates; idempotent writes |
| Nightly job sometimes starts before the upstream file exists | Sensor or event trigger instead of a fixed time |
| A nightly scheduled query sometimes runs twice and duplicates rows | Schedule slightly off the hour and make the statement idempotent (`MERGE`, partition overwrite) |
| Same pipeline in dev and prod | One DAG file, environment-specific variables, CI/CD deployment |
| Single nightly SQL, no other steps | Scheduled query, not an Airflow environment |

> **Exam tip.** "Lowest operational overhead" with only SQL in BigQuery points to scheduled queries or Dataform; "complex dependencies across services with retries and backfills" points to Managed Airflow; "serverless sequence of API calls" points to Workflows with Cloud Scheduler.

<!-- section: key-points -->
## Key points

- A DAG: fixed `start_date`, `schedule` (cron, preset, `None`), `catchup`, `default_args` with retries, `max_active_runs`, dependencies with `>>`.
- Google operators: `BigQueryInsertJobOperator`, `DataprocSubmitJobOperator`, `DataflowStartFlexTemplateOperator`, `GCSObjectExistenceSensor`, `KubernetesPodOperator` on a separate cluster.
- Authoring: one DAG per file, light parsing, idempotent tasks, task groups not SubDAGs, sensors in reschedule mode or deferrable operators.
- XCom for small values only; variables and connections (Secret Manager) for configuration; trigger rules for cleanup and alerts.
- Repeatable = parameterized by logical date, partition overwrite or `MERGE`, service accounts, wait for inputs, Git and CI/CD, backfill without side effects.
- Lightest scheduler that fits: scheduled query → Dataform → Workflows + Cloud Scheduler → Managed Airflow.
