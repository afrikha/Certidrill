Once a pipeline works, it has to run on time, in the right order, when the right event happens, and someone has to know when it fails. Cloud Composer is now **Managed Service for Apache Airflow** (Managed Airflow) and Cloud Functions are now **Cloud Run functions**; the exam guide uses the old names.

<!-- section: scheduled-queries | objectives: 3.2.1 -->
## Creating and managing scheduled queries

**BigQuery scheduled queries** run a GoogleSQL statement on a recurring schedule. They are a feature of the **BigQuery Data Transfer Service** (enable its API first), and each scheduled query is a transfer configuration.

| Setting | What to know |
| --- | --- |
| Schedule | Console presets (daily by default) or custom syntax such as `every 6 hours`, `every monday 09:03`; minimum interval **5 minutes**; `bq` default is every 24 hours |
| Destination | For `SELECT` queries: a destination table, with write preference `WRITE_TRUNCATE` (overwrite) or `WRITE_APPEND` (append). Not used for DDL/DML statements, which name their own target |
| Parameters | `@run_time` (TIMESTAMP, UTC) and `@run_date` (DATE) in the query; templates like `sales_{run_date}` in the destination table name |
| Identity | Runs as your user credentials or as a **service account** (recommended so the job keeps running if the author leaves; required for federated identities) |
| Location | The destination dataset is in the same project; processing location is required for DDL/DML that creates the table |
| Notifications | Email on run failure and/or a Pub/Sub topic for run notifications |
| Backfill | Run the query for past dates (console **Schedule backfill**, or `bq mk --transfer_run` with start and end times) |
| Permissions | To create: `bigquery.jobs.create` on the project and `bigquery.datasets.get` on the target dataset; to update or delete: `bigquery.transfers.update`; BigQuery Admin has them all |

```sql
-- Query of a daily scheduled query: append yesterday's totals
SELECT
  DATE_SUB(@run_date, INTERVAL 1 DAY) AS sales_date,
  store_id,
  SUM(amount) AS revenue
FROM `northwind_raw.orders`
WHERE DATE(order_ts) = DATE_SUB(@run_date, INTERVAL 1 DAY)
GROUP BY store_id;
```

```bash
bq mk --transfer_config \
  --data_source=scheduled_query \
  --target_dataset=northwind_curated \
  --display_name='daily store revenue' \
  --schedule='every 24 hours' \
  --service_account_name=sq-runner@northwind-prod.iam.gserviceaccount.com \
  --params='{"query":"SELECT ...","destination_table_name_template":"daily_revenue","write_disposition":"WRITE_APPEND"}'

bq ls --transfer_config --transfer_location=us     # list scheduled queries
```

A schedule that starts exactly on the hour can run more than once and duplicate `INSERT` results; Google suggests a time slightly off the hour (08:58, 09:03).

**Cloud Scheduler** is managed cron: on a unix-cron schedule and time zone, it calls an **HTTP** endpoint, publishes to **Pub/Sub** or calls App Engine, with retries. Use it to start non-SQL work: a Workflows execution, a Dataflow template launch, a Dataform run.

```bash
gcloud scheduler jobs create http nightly-ingest \
  --location=us-central1 \
  --schedule="30 1 * * *" --time-zone="Europe/Paris" \
  --uri="https://workflowexecutions.googleapis.com/v1/projects/northwind-prod/locations/us-central1/workflows/nightly-ingest/executions" \
  --http-method=POST \
  --oauth-service-account-email=scheduler-sa@northwind-prod.iam.gserviceaccount.com
```

**Managed Airflow** schedules whole DAGs: operators such as `BigQueryInsertJobOperator` run queries as tasks with dependencies, retries and backfills.

```python
from datetime import datetime
from airflow import DAG
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

with DAG("daily_revenue", schedule="0 2 * * *", start_date=datetime(2026, 11, 1), catchup=False) as dag:
    build = BigQueryInsertJobOperator(
        task_id="build_daily_revenue",
        configuration={"query": {"query": "CALL northwind_curated.build_daily_revenue()",
                                 "useLegacySql": False}},
    )
```

> **Exam trap.** A single SQL statement that must run every night needs a **scheduled query**, not a Managed Airflow environment: the environment is always running and billed, and adds operations for one query.

<!-- section: orchestration-choice | objectives: 3.2.4 -->
## Selecting a data orchestration solution

| Tool | Best for | Definition | Cost and operations |
| --- | --- | --- | --- |
| **BigQuery scheduled queries** | One SQL statement or script on a schedule | SQL + schedule | Pay for queries only; nothing to run |
| **Dataform workflow configurations** | A graph of dependent SQL transformations in BigQuery | SQLX, `ref()` dependencies | Serverless |
| **Workflows** | Serverless sequence of API and service calls (BigQuery, Dataflow, Cloud Run, any HTTP API) with conditions, retries and waits | YAML or JSON steps, connectors for Google Cloud APIs | Serverless, nothing to pay while idle; can wait up to a year |
| **Managed Service for Apache Airflow** (formerly Cloud Composer) | Complex DAGs across many systems (including other clouds and on-premises), many operators, backfills, existing Airflow code | Python DAGs | An environment runs all the time; most powerful and most expensive |
| **Managed Service for Apache Spark Workflow Templates** (formerly Dataproc) | A DAG of Spark/Hadoop jobs, optionally on an ephemeral managed cluster created for the run and deleted after | YAML template, parameters | Pay for the cluster during the run only |
| **Cloud Scheduler** | A cron trigger for one target | Cron + target | Trigger only, no dependencies |
| **Eventarc** | Start processing when an event happens (file uploaded, job completed) | Trigger with event filters | Trigger only |

Decision shortcuts:

- "Run these five SQL transformations in dependency order, with tests" → Dataform.
- "Call a few Google Cloud APIs in sequence with low cost and no infrastructure" → Workflows (started by Cloud Scheduler or Eventarc).
- "Hundreds of tasks, cross-system dependencies, team already writes Airflow DAGs, needs backfills" → Managed Airflow.
- "Run three Spark jobs in order on a cluster that exists only during the run" → Workflow Template with a managed cluster.

Workflow Template kinds: **managed cluster** (ephemeral, deleted at the end), **cluster selector** (runs on an existing cluster chosen by labels), **parameterized**, **inline** (no stored template).

```yaml
# Workflows: load a file, then run a query
main:
  steps:
    - load:
        call: googleapis.bigquery.v2.jobs.insert
        args:
          projectId: northwind-prod
          body:
            configuration:
              load:
                sourceUris: ["gs://northwind-raw/orders/*.csv"]
                destinationTable: {projectId: northwind-prod, datasetId: northwind_raw, tableId: orders}
                sourceFormat: CSV
                skipLeadingRows: 1
                autodetect: true
    - transform:
        call: googleapis.bigquery.v2.jobs.query
        args:
          projectId: northwind-prod
          body:
            query: "CALL northwind_curated.build_daily_revenue()"
            useLegacySql: false
```

> **Exam tip.** Pick the lightest tool that meets the requirement. The exam rewards scheduled queries or Workflows over Managed Airflow when there are only a few steps, and Managed Airflow when the question stresses complex dependencies, many systems or existing Airflow DAGs.

<!-- section: dataflow-monitoring | objectives: 3.2.2 -->
## Monitoring Dataflow pipelines in the job UI

Open **Dataflow > Jobs** in the console: the list shows running jobs and jobs from the last 30 days with status, region and elapsed time. A job page has these views:

| View | Shows | Use it to |
| --- | --- | --- |
| **Job graph** | The pipeline as boxes (steps) with status, wall time, data lag and maximum operation latency; warning icons on steps where Dataflow detects a bottleneck | Find the slow or failed step; sort the table view by wall time |
| **Execution details** | Stages over time; data freshness per stage (streaming); worker progress (batch) | See which stage holds the pipeline back, spot stragglers |
| **Job metrics** | Autoscaling (workers), **data freshness**, **system latency**, **throughput** per step, worker error log count, backlog (streaming), CPU and memory utilization, Pub/Sub request and error rates | Check whether a streaming job keeps up |
| **Recommendations** | Suggestions for performance, cost and errors | Act on detected issues |
| **Logs** | Job logs (Dataflow service) and worker logs (your code) | Read error stack traces |
| **Data sampling** | Sampled elements and exceptions at each step (Data Sampling tab of the Logs panel); exception sampling is on by default from Beam SDK 2.51 (Java, Python) | Inspect data that causes errors |

Step statuses: Running, Queued (FlexRS), Succeeded, Stopped, Failed, Unknown.

Reading the metrics:

- **Data freshness** (how old the newest fully processed data is) and **system latency** (how long an element waits to be processed) rising steadily means the streaming job is falling behind: check backlog, autoscaling (maximum workers reached?) and the bottleneck step.
- **Throughput** dropping to zero on a step with a growing backlog points to a stuck or failing step; worker logs show the exceptions.

> **Exam trap.** A streaming Dataflow job that shows "Running" can still be failing its purpose: status only says the job is up. Data freshness, system latency and backlog tell you whether it keeps up with the input.

<!-- section: logs-monitoring | objectives: 3.2.3 -->
## Reviewing logs in Cloud Logging and metrics in Cloud Monitoring

**Cloud Logging** collects logs from BigQuery, Dataflow, Managed Airflow, Cloud Run, Cloud Storage and audit logs. Use **Logs Explorer** with the Logging query language:

```text
resource.type="dataflow_step"
resource.labels.job_name="clickstream-to-bq"
severity>=ERROR
timestamp>="2026-11-30T00:00:00Z"
```

```text
protoPayload.serviceName="bigquery.googleapis.com"
protoPayload.methodName="google.cloud.bigquery.v2.JobService.InsertJob"
severity=ERROR
```

| Need | Feature |
| --- | --- |
| Find error entries of a job | Logs Explorer query by resource, severity, time, text (`textPayload:"timeout"`) |
| Query logs with SQL, chart results | **Observability Analytics** (formerly Log Analytics) on an upgraded log bucket; link a BigQuery dataset to join logs with other tables |
| Count occurrences of a log pattern as a metric | **Log-based metric**, then chart it or alert on it |
| Keep logs longer or analyze them in BigQuery | **Sink** that routes logs to BigQuery, Cloud Storage or Pub/Sub |
| Who changed or read data | Cloud Audit Logs: Admin Activity (always on), Data Access (off by default except BigQuery) |

**Cloud Monitoring** stores metrics and sends alerts. Build a dashboard or an **alerting policy** on a metric (for example Dataflow system lag or data freshness, Pub/Sub undelivered messages, BigQuery slot usage, Data Transfer Service run failures through notifications) with a **notification channel** (email, SMS, Slack, PagerDuty, Pub/Sub, webhook).

> **Exam tip.** "Be notified when a pipeline logs an error" is a log-based alert (or a log-based metric with an alerting policy). "Be notified when the streaming job lags" is a metric alert on data freshness or system lag.

<!-- section: pubsub-to-bigquery | objectives: 3.2.5 -->
## Event-driven ingestion from Pub/Sub to BigQuery

A **BigQuery subscription** is a Pub/Sub export subscription that writes each message into an existing BigQuery table as it arrives, with no subscriber code and no Dataflow job.

| Option | Effect |
| --- | --- |
| **Use topic schema** | Message fields (Avro or Protocol Buffer topic schema) map to table columns of the same name |
| **Use table schema** | JSON message fields map to the table's columns |
| Neither | The whole message goes into a `data` column |
| **Write metadata** | Adds message ID, publish time, attributes and so on as extra columns |
| **Drop unknown fields** | Fields absent from the table are dropped instead of blocking the message |
| **Dead-letter topic** | Messages that cannot be written go there with the failure reason |

Only one of *use topic schema* and *use table schema* can be selected. The Pub/Sub service agent (or the custom service account you set) needs **BigQuery Data Editor** (`roles/bigquery.dataEditor`) on the table or project. Delivery is **at least once**, so plan for duplicates (deduplicate on `message_id` downstream).

```bash
gcloud pubsub subscriptions create orders-to-bq \
  --topic=orders \
  --bigquery-table=northwind-prod.northwind_raw.orders_stream \
  --use-table-schema \
  --write-metadata
```

| Requirement | Answer |
| --- | --- |
| Land events in BigQuery as they arrive, no transformation, least effort | BigQuery subscription |
| Light per-message change (rename or drop a field) | Single message transform (JavaScript UDF) on the topic, then a BigQuery subscription |
| Aggregate over time windows, join with other data, complex parsing, enrichment | Dataflow streaming (Pub/Sub to BigQuery template or custom pipeline) |
| Files, not messages, arrive every night | Batch load (scheduled load, Data Transfer Service), not Pub/Sub |

Typical use cases: clickstream and app events, IoT telemetry, order and payment events, near-real-time dashboards.

> **Exam trap.** Messages with fields that do not match the table schema stay in the backlog unless you enable **drop unknown fields** or attach a dead-letter topic. A growing backlog on a BigQuery subscription usually means schema mismatch or missing permissions.

<!-- section: eventarc-triggers | objectives: 3.2.6 -->
## Using Eventarc triggers in event-driven pipelines

**Eventarc** routes events from Google Cloud services to targets in **CloudEvents** format. **Eventarc Standard** uses triggers (one source → one destination, filtered by event type and attributes); **Eventarc Advanced** adds a central bus, many-to-many routing and message transformation.

Event sources for data pipelines:

| Source | Event filter example | Typical use |
| --- | --- | --- |
| Cloud Storage (direct event) | `type=google.cloud.storage.object.v1.finalized`, `bucket=northwind-landing` | A file was uploaded: load or process it |
| Cloud Audit Logs | `type=google.cloud.audit.log.v1.written`, `serviceName=bigquery.googleapis.com`, `methodName=google.cloud.bigquery.v2.JobService.InsertJob` | A BigQuery job ran: start the next step |
| Pub/Sub | `type=google.cloud.pubsub.topic.v1.messagePublished` | A message was published to a topic |

Eventarc Standard destinations: **Cloud Run** services, **Cloud Run functions**, **Workflows**, GKE services and internal HTTP endpoints. Other products in the objective are reached through one of them:

| Target product | How the event reaches it |
| --- | --- |
| Cloud Run functions / Cloud Run | Direct trigger destination |
| Workflows | Direct trigger destination; the workflow then calls other APIs |
| Dataflow | Workflows or a Cloud Run function launches a Dataflow (Flex) template job |
| Dataform | Workflows (or a function) calls the Dataform API to compile and run a workflow |
| Managed Airflow (Cloud Composer) | A Cloud Run function triggers the DAG through the Airflow REST API; its service account needs Composer User (`roles/composer.user`); doesn't work with Private IP or VPC Service Controls |

```bash
gcloud eventarc triggers create landing-file-trigger \
  --location=us-central1 \
  --destination-workflow=load-orders \
  --destination-workflow-location=us-central1 \
  --event-filters="type=google.cloud.storage.object.v1.finalized" \
  --event-filters="bucket=northwind-landing" \
  --service-account=eventarc-sa@northwind-prod.iam.gserviceaccount.com
```

Rules to remember:

- The Cloud Storage bucket must be in the same project and the same region or multi-region as the trigger; grant the Cloud Storage service agent the **Pub/Sub Publisher** role for direct Cloud Storage events.
- The trigger's service account needs permission to invoke the target (for example `roles/run.invoker` for an authenticated Cloud Run service, Workflows Invoker for a workflow).
- Audit-log triggers only fire for operations that are logged: Admin Activity is always on, Data Access logs must be enabled for most services.

> **Exam tip.** "Process each file as soon as it lands in the bucket" is an Eventarc trigger on `object.v1.finalized` (or a Cloud Run function with a storage trigger, which Eventarc provides). "Process all files every night" is a schedule, not an event.

<!-- section: key-points -->
## Key points

- Scheduled queries are BigQuery Data Transfer Service configurations: minimum interval 5 minutes, `@run_time` / `@run_date`, `WRITE_TRUNCATE` or `WRITE_APPEND`, run as a service account, backfill for past dates.
- Cloud Scheduler is managed cron for HTTP, Pub/Sub and App Engine targets; Managed Airflow schedules DAGs of tasks.
- Lightest orchestration that works: scheduled query → Dataform → Workflows → Managed Airflow; Spark job DAGs → Workflow Templates with an ephemeral cluster.
- Dataflow job UI: job graph (step status, wall time, bottleneck warnings), execution details, job metrics (data freshness, system latency, throughput, backlog), logs, recommendations.
- Logs Explorer queries, Observability Analytics for SQL on logs, log-based metrics, sinks; Cloud Monitoring alerting policies with notification channels.
- Pub/Sub BigQuery subscription: no code, topic or table schema, write metadata, drop unknown fields, dead-letter topic, BigQuery Data Editor for the service agent, at-least-once delivery.
- Eventarc routes Cloud Storage, audit log and Pub/Sub events to Cloud Run, Cloud Run functions and Workflows; Dataflow, Dataform and Airflow are started through them.
