Before writing a line of Beam or SQL, a data engineer plans four things: where the data comes from and where it lands (sources and sinks), what happens to it on the way and what drives each step (transformation and orchestration logic), how the workers reach the sources privately (networking), and who holds the keys (encryption). Exam questions in this area describe a source system, a latency requirement and a constraint such as "no public IP addresses", "customer-managed keys" or "least operational overhead", and ask which combination of services and settings meets it.

<!-- section: sources-sinks | objectives: 2.1.1 -->
## Defining data sources and sinks

Start by classifying each source:

| Source characteristic | Typical Google Cloud entry point |
| --- | --- |
| Bounded files (CSV, JSON, Avro, Parquet, ORC) on premises or in another cloud | Storage Transfer Service or `gcloud storage` into Cloud Storage, then a load job or a pipeline |
| Unbounded events from applications, devices, logs | Pub/Sub topic (or Managed Service for Apache Kafka when producers already speak the Kafka API) |
| Operational database whose changes must flow continuously | Datastream change data capture (CDC) from sources such as MySQL, PostgreSQL, Oracle or SQL Server into BigQuery or Cloud Storage |
| SaaS application or another warehouse on a schedule | BigQuery Data Transfer Service |
| Data that must stay where it is but be queried | Federated query (Cloud SQL, Spanner, AlloyDB) or a BigLake table over Cloud Storage |

Then choose the sink from how the data will be **consumed**, not from how it arrives:

| Consumer need | Sink |
| --- | --- |
| SQL analytics, BI dashboards, BigQuery ML | BigQuery |
| Low-latency reads and writes by key at very high throughput (time series, IoT, personalization) | Bigtable |
| Relational transactions with global strong consistency | Spanner |
| Relational application database in one region | Cloud SQL or AlloyDB |
| Raw landing zone, archive, files for Spark or ML training | Cloud Storage |
| Downstream services that react to events | Pub/Sub topic |

Properties to define for every source and sink in the plan:

- **Bounded or unbounded**: decides batch versus streaming processing.
- **Format and schema**: self-describing formats (Avro, Parquet, ORC) carry their schema and load faster than CSV or JSON; Pub/Sub topic schemas (Avro or Protocol Buffers) reject messages that do not match.
- **Delivery semantics**: Pub/Sub is at-least-once by default; duplicates must be handled by the pipeline (Dataflow deduplicates Pub/Sub message IDs in exactly-once mode) or by the sink (idempotent writes, `MERGE`).
- **Ordering**: Pub/Sub preserves order only for messages that share an ordering key on a subscription with message ordering enabled.
- **Volume and velocity**: Pub/Sub messages are limited to 10 MB; a subscription retains unacknowledged messages for up to 7 days, and topic retention lets subscribers seek back to replay.

> **Exam trap.** Bigtable is a sink for serving and time-series writes, not for ad hoc SQL analytics with joins; BigQuery is the analytics sink, not a low-latency key-value store for an application.

<!-- section: transformation-orchestration | objectives: 2.1.2 -->
## Defining transformation and orchestration logic

**ETL or ELT.** ETL transforms before loading (Dataflow, Managed Service for Apache Spark, Cloud Data Fusion); ELT loads raw data into BigQuery first and transforms it with SQL (Dataform, scheduled queries, stored procedures). Choose:

| Requirement | Approach |
| --- | --- |
| Data already lands in BigQuery, team knows SQL, least operational overhead | ELT with Dataform (SQLX, dependencies, assertions) |
| Streaming with windows, late data, per-event enrichment | ETL with Dataflow |
| Existing Spark or Hadoop jobs to move with minimal changes | Managed Service for Apache Spark |
| Visual, code-free pipelines built by integration specialists | Cloud Data Fusion |
| PII must be masked before it reaches the warehouse | Transform before loading (Dataflow with Sensitive Data Protection) |

**Orchestration logic** describes what triggers each step and what happens when one fails:

- **Time-based**: a schedule (cron in Managed Service for Apache Airflow, Cloud Scheduler, BigQuery scheduled queries, Dataform workflow configurations).
- **Event-based**: a file lands in Cloud Storage (Eventarc or Pub/Sub notifications), a message arrives, a previous job finishes.
- **Dependency-based**: a DAG where a task runs only when its upstream tasks succeed, with retries, timeouts and backfills.

Plan idempotency: every step must be safe to re-run (write to a partition with `WRITE_TRUNCATE`, use `MERGE` instead of `INSERT`, name outputs by logical date). Choosing between Airflow and Workflows is covered in the deployment chapter.

> **Exam tip.** A streaming Dataflow job is not "orchestrated" every few minutes: it runs continuously. Orchestrators schedule batch jobs, and at most start, update or drain a streaming job.

<!-- section: networking | objectives: 2.1.3 -->
## Networking fundamentals for pipelines

Managed data services run workers in a VPC network of your project (Dataflow, Managed Service for Apache Spark clusters, Cloud Data Fusion pipelines) or behind Google APIs (BigQuery, Pub/Sub, Cloud Storage). The questions test how those workers reach sources and Google APIs without the public internet.

| Requirement | Setting |
| --- | --- |
| Dataflow workers must not have external IP addresses | Python `--no_use_public_ips` (Java `--usePublicIps=false`) and **Private Google Access** on the subnet so workers can still reach Google APIs |
| Workers without external IPs must reach a public endpoint (a third-party API) | Cloud NAT on the subnet's region |
| Run workers in a host project's Shared VPC | `--subnetwork` with the full subnetwork URL; the Dataflow service agent and worker service account need Compute Network User on the subnet |
| Reach an on-premises database | Cloud VPN or Cloud Interconnect to the VPC; routes and firewall rules allow the worker range |
| Dataflow workers communicate with each other | Firewall rule allowing TCP 12345–12346 between workers (the default network has it; custom networks need it) |
| Keep data from leaving a security boundary of Google APIs | VPC Service Controls perimeter around the projects that host BigQuery, Cloud Storage, Pub/Sub and Dataflow |
| Reach Google APIs through a private endpoint in your VPC | Private Service Connect endpoint for Google APIs (on-premises hosts over Cloud VPN or Cloud Interconnect also need the endpoint IP advertised by Cloud Router and DNS forwarding to a Cloud DNS inbound server policy) |

```bash
python pipeline.py \
  --runner=DataflowRunner --project=example-data --region=europe-west1 \
  --subnetwork=https://www.googleapis.com/compute/v1/projects/host-net/regions/europe-west1/subnetworks/data-eu \
  --no_use_public_ips \
  --service_account_email=df-worker@example-data.iam.gserviceaccount.com
```

Other services follow the same pattern: Managed Service for Apache Spark clusters with internal IP only need Private Google Access; Cloud Data Fusion **private instances** peer with your VPC to reach private sources; Managed Service for Apache Airflow environments can be created with private IP networking.

> **Exam trap.** Turning off public IPs without enabling Private Google Access makes workers fail to reach Cloud Storage and BigQuery. Cloud NAT is not needed for Google APIs, only for non-Google internet destinations.

> **Exam trap.** VPC Service Controls protects data at the API level (exfiltration from BigQuery or Cloud Storage to a project outside the perimeter); firewall rules do not control traffic to Google APIs.

<!-- section: encryption | objectives: 2.1.4 -->
## Data encryption in pipelines

Google Cloud encrypts all data at rest and in transit by default. The design choice is **who controls the key**:

| Option | Key holder | Typical requirement |
| --- | --- | --- |
| Google default encryption | Google | No specific requirement; zero overhead |
| Customer-managed encryption keys (CMEK) in Cloud KMS | You (rotation, disable, destroy, audit) | "Must control and rotate keys", "must be able to revoke access to data" |
| Cloud KMS Autokey | You, keys created on demand by a key project | CMEK at scale without creating keys by hand |
| Cloud External Key Manager (Cloud EKM) | You, outside Google Cloud | Key must stay in an external key manager |
| Customer-supplied encryption keys (CSEK) | You, sent with each request | Cloud Storage and Compute Engine only; you manage key storage |

CMEK must be set on **every** place data is stored along the pipeline:

- **Pub/Sub**: CMEK on the topic (messages at rest).
- **Dataflow**: `--dataflow_kms_key` (Java `--dataflowKmsKey`) encrypts the job's state, shuffle and Persistent Disk data; the sources and sinks keep their own keys.
- **BigQuery**: a default CMEK on the dataset (new tables inherit it) or a key per table; query results written to a destination table use that table's key.
- **Cloud Storage**: a default CMEK on the bucket.
- **Managed Service for Apache Spark, Cloud Data Fusion, Managed Service for Apache Airflow**: a CMEK chosen when the cluster, instance or environment is created.

The service agent of each product (for example the BigQuery or Pub/Sub service agent) needs **Cloud KMS CryptoKey Encrypter/Decrypter** on the key, and the key must be in a location compatible with the resource (a `europe-west1` key for a `europe-west1` dataset, a multi-region key for the `EU` multi-region).

```bash
gcloud kms keys add-iam-policy-binding bq-key \
  --keyring=data-eu --location=europe \
  --member=serviceAccount:bq-123456789012@bigquery-encryption.iam.gserviceaccount.com \
  --role=roles/cloudkms.cryptoKeyEncrypterDecrypter

bq mk --dataset \
  --default_kms_key=projects/example-sec/locations/europe/keyRings/data-eu/cryptoKeys/bq-key \
  example-data:sales_eu
```

Beyond storage encryption:

- **In transit**: TLS between clients and Google APIs; use TLS or the Cloud SQL Auth Proxy and connectors for database sources.
- **Field-level protection**: Sensitive Data Protection de-identification (masking, format-preserving encryption, deterministic tokenization) applied in the pipeline before loading; BigQuery AEAD functions encrypt individual values with keysets, and destroying a user's keyset makes their data unreadable (crypto-deletion).

> **Exam trap.** Disabling or destroying a CMEK key makes the data it protects unreadable, including for Google. Rotating a key protects new writes with the new primary version; existing data is not re-encrypted, so earlier key versions must stay enabled.

> **Exam tip.** "Least operational overhead" with no key-control requirement means default encryption. CMEK is the answer only when the scenario requires customer control, rotation policy, revocation or audit of key use.

<!-- section: key-points -->
## Key points

- Classify sources as bounded or unbounded; choose the sink by the consumer's access pattern (BigQuery for analytics, Bigtable for key lookups, Spanner or Cloud SQL for transactions, Cloud Storage for raw files).
- Pub/Sub is at-least-once with optional ordering keys; plan deduplication in Dataflow or in the sink.
- ELT with Dataform when data is already in BigQuery; ETL with Dataflow for streaming or pre-load masking; Managed Service for Apache Spark for existing Spark jobs; Cloud Data Fusion for code-free pipelines.
- Design every step to be idempotent and re-runnable.
- No public IPs on workers requires Private Google Access; Cloud NAT only for non-Google endpoints; VPC Service Controls against exfiltration.
- CMEK on every hop (topic, job, dataset, bucket), with the service agent granted Encrypter/Decrypter on a key in a matching location.
