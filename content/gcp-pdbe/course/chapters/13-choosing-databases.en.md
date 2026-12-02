Choosing the database is the decision behind most design questions. Google Cloud offers a range from a database you install yourself to fully managed and serverless services, relational and NoSQL, single-region and global. The exam gives a workload and its constraints (data shape, scale, consistency, compliance, cost, existing licenses and dependencies) and expects the product and the deployment model that meet them with the least effort. This chapter compares the options, their costs, the policies that constrain them, the patterns that combine several databases and the databases that serve generative AI applications.

<!-- section: managed-unmanaged | objectives: 1.4.1 -->
## Managed, unmanaged and partner database offerings

| Model | Examples | You manage | Choose it when |
| --- | --- | --- | --- |
| **Self-managed on Compute Engine or GKE** | Any engine and version (Oracle, Db2, PostgreSQL with any extension, MongoDB) | OS, engine, patching, HA, backups, replication | OS or superuser access, an unsupported engine, version or extension, or a lift-and-shift with no change |
| **AlloyDB Omni** | AlloyDB engine downloaded and run on your own Linux servers, VMs or Kubernetes, on premises or in other clouds | Everything around the engine | PostgreSQL-compatible engine with AlloyDB performance where a managed service can't run (on premises, edge, other cloud) |
| **Bare Metal Solution** | Dedicated servers in regional extensions next to Google Cloud regions | OS and database | Existing customers only: availability is moving to an allowlist-only model |
| **Oracle Database@Google Cloud** | Exadata Database Service, Autonomous AI Database, Base Database Service, Exadata on Exascale Infrastructure, GoldenGate, run on Oracle Cloud Infrastructure hardware in Google data centers | Databases and schemas; Oracle operates the database service | Oracle features (RAC, Exadata) with low latency to Google Cloud applications; ordered through Google Cloud Marketplace and billed on the Google Cloud invoice |
| **Google-managed engines** | Cloud SQL (MySQL, PostgreSQL, SQL Server), AlloyDB for PostgreSQL, Memorystore (Valkey, Redis) | Schema, queries, users, sizing | Standard engines without operating servers: patching, backups, HA and replicas are settings |
| **Google Cloud native** | Spanner, Bigtable, Firestore | Schema, keys, capacity (or nothing for Firestore) | Scale, availability or global consistency that no single-server engine provides |
| **Partner offerings** | Third-party database services bought in Google Cloud Marketplace | Depends on the vendor | The vendor's product is a requirement and the team wants a managed service |

Managed engines remove operational work but restrict access: no OS login, no `SUPERUSER` in Cloud SQL for PostgreSQL (the `cloudsqlsuperuser` role has reduced privileges), only supported extensions and flags, and Google-scheduled maintenance.

> **Exam trap.** "Oracle database using RAC, minimal changes, low latency to applications on Google Cloud" points to Oracle Database@Google Cloud, not to Bare Metal Solution for a new project, and not to Cloud SQL or AlloyDB, which would require a heterogeneous migration.

<!-- section: sql-nosql | objectives: 1.4.2 -->
## SQL and NoSQL requirements

| Requirement | Product |
| --- | --- |
| Relational, ACID, standard engine, up to one machine of writes | Cloud SQL |
| PostgreSQL with high transactional performance, analytics on the same data (columnar engine), vectors | AlloyDB |
| Relational, strong consistency, horizontal write scale, multi-region, 99.999 % | Spanner |
| Semi-structured documents, mobile and web SDKs, offline sync, serverless | Firestore (Native mode) |
| Existing MongoDB application, managed and serverless | Firestore with MongoDB compatibility (Enterprise edition) |
| Existing Datastore application | Firestore in Datastore mode |
| Wide-column, time series, IoT, very high write throughput, single-row lookups and range scans by key | Bigtable |
| Sub-millisecond cache, sessions, leaderboards, rate limits | Memorystore for Valkey or Redis |
| Analytical SQL over large datasets | BigQuery (not an operational database) |
| Unstructured objects (images, documents, video) | Cloud Storage, with metadata in a database |

Structured data has a fixed schema enforced by the database; semi-structured data (JSON) also fits relational engines through `JSONB` in PostgreSQL and the `JSON` type in Spanner when it is queried alongside relational data. Choose NoSQL when the access pattern is by key, the scale exceeds a single machine or the schema varies per record, not merely because the data is JSON.

Key limits to remember: Bigtable has atomic single-row operations only and no joins, and its only secondary indexes are asynchronous ones built with continuous materialized views (GA since April 2026); Firestore documents are limited to 1 MiB (16 MiB with MongoDB compatibility); a Firestore database's mode is chosen at creation and can't be changed.

> **Exam trap.** "Global inventory with strongly consistent transactions across continents" is Spanner, not Bigtable: Bigtable replication is eventually consistent and has no multi-row transactions. "Billions of sensor readings per day, queried by device and time range" is Bigtable, not Spanner or Cloud SQL.

<!-- section: cost-analysis | objectives: 1.4.3 -->
## Comparing the cost of database solutions

| Product | What you pay for | Cost levers |
| --- | --- | --- |
| Cloud SQL | vCPUs and memory per hour, provisioned storage, backups, network egress, SQL Server licenses | HA doubles compute and storage; right-size; cap automatic storage increase; stop idle development instances (storage still billed) |
| AlloyDB | vCPUs and memory of each node, storage actually used, backups, egress | Read pool nodes sized to load; basic instances for non-production |
| Spanner | Compute capacity (processing units) at the edition's rate, storage, backups, Data Boost usage | Start at 100 PU; managed autoscaler (Enterprise and Enterprise Plus only, minimum 1 node); edition matching the features used; CUDs 20 % (1 year) and 40 % (3 years) on compute only |
| Bigtable | Nodes per cluster, storage (SSD, HDD), replication traffic between regions | Autoscaling; HDD for cold, rarely read data |
| Firestore | Reads, writes and deletes (Standard: documents; Enterprise: bytes), storage, egress | Fewer, larger reads; avoid unnecessary indexes |
| Memorystore | Provisioned capacity (node type and count) | Replicas only where HA or read scale is needed |
| Self-managed on Compute Engine | VMs, disks, licenses, and the team's operating time | Hidden cost: HA, backups and patching become your work |

**Committed use discounts** (CUDs) reduce the price of a steady baseline in exchange for a 1-year or 3-year commitment in a region. For Cloud SQL they are spend-based: 25 % for 1 year, 52 % for 3 years, on vCPUs and memory of Enterprise and Enterprise Plus instances (not shared-core machines, storage, backups, egress or licenses); they can't be cancelled. Firestore CUDs give 20 % (1 year) and 40 % (3 years).

A comparative analysis counts the total cost of each design for the same requirement: a Cloud SQL HA instance plus a cross-region replica versus a Spanner regional instance; self-managed VMs plus administrator time versus a managed service; on-demand capacity sized for the peak versus autoscaling.

> **Exam tip.** For "reduce cost of a production database that runs 24/7 at a stable size", the answer is committed use discounts. For "development instances used only during office hours", it is stopping them (or scheduling it) and using smaller, non-HA configurations, not CUDs.

<!-- section: dependencies | objectives: 1.4.4 -->
## Assessing application and database dependencies

Before choosing a target, inventory what the application expects from the database. Each dependency can rule a product out:

| Dependency | Question to ask | Impact on the choice |
| --- | --- | --- |
| Engine and version | Is the version supported by Cloud SQL or AlloyDB? | An unsupported version means an upgrade first or self-managed |
| Extensions, plugins, flags | Are they in the supported list? | Missing extension: self-managed, or rewrite |
| Stored procedures, triggers, proprietary SQL (PL/SQL, T-SQL) | Is the target the same engine? | Different engine means a heterogeneous migration with schema and code conversion |
| Cross-database queries, linked servers, `dblink` | Do they all move together? | Move dependent databases together or replace with federation |
| Scheduled jobs (SQL Server Agent, `cron`) | Where will they run? | Cloud Scheduler with Cloud Run jobs or workflows when the managed service doesn't host them |
| OS and file system access, superuser | Does the application read server files or need superuser? | Rules out managed engines |
| Latency between application and database | Are queries chatty (many small round trips)? | Keep application and database in the same region; move them together |
| Downstream consumers (ETL, CDC, reporting) | Who reads the database? | Plan Datastream, replicas or exports for them |
| Connection strings and authentication | Hard-coded IPs, Windows authentication? | Plan connectors, DNS names, IAM or Managed Microsoft AD for SQL Server |

Dependencies also decide the migration order: databases that share transactions or joins move in the same wave, and applications that make many round trips move with their database so that latency doesn't rise.

> **Exam trap.** Migrating only the database to Google Cloud while a chatty application stays on premises often makes the application slower even if the database is faster. When the stem mentions "many small queries per page" and "latency-sensitive", move the application and database together or keep them co-located.

<!-- section: compliance | objectives: 1.4.5 -->
## Regulatory and compliance requirements

| Requirement | Solution |
| --- | --- |
| Data must stay in a country or region | Regional (or dual-region in one country) configurations; organization policy `constraints/gcp.resourceLocations`; Cloud SQL custom backup location (default backups go to the nearest multi-region) |
| Sovereign or regulated workloads (government, health, finance) | Assured Workloads: control packages that restrict locations, personnel access and products |
| Keys under customer control, crypto-shredding | CMEK with Cloud KMS; Cloud EKM when keys must stay outside Google |
| Visibility and approval of Google staff access | Access Transparency logs; Access Approval |
| Proof of who read or changed data | Data Access audit logs, pgAudit, MySQL audit plugin, SQL Server Audit, exported to locked log buckets |
| Personal data discovery and masking | Sensitive Data Protection (discovery, de-identification) |
| Keep records for a fixed period, prevent deletion | Backup retention settings, log buckets with retention and bucket lock, Cloud Storage retention policies for exports |
| Payment card or health data | Products covered by the relevant compliance programs, signed agreements (for example a HIPAA BAA), least-privilege IAM and private connectivity |

> **Exam trap.** A regional instance doesn't by itself keep every copy in the region: Cloud SQL automated backups default to a multi-region location and cross-region replicas copy data elsewhere. For strict residency, set the backup location and enforce `gcp.resourceLocations` with an organization policy.

<!-- section: org-policies | objectives: 1.4.6 -->
## Organization policies and database strategy

Organization policies are guardrails set at the organization, folder or project level and inherited downward. They are evaluated when resources are created or updated; database teams must design within them.

| Constraint | Effect on databases |
| --- | --- |
| `constraints/sql.restrictPublicIp` | Cloud SQL instances can't have public IP: plan private services access or Private Service Connect, and connectors from outside |
| `constraints/sql.restrictAuthorizedNetworks` | Blocks authorized networks: internet clients must use Cloud SQL connectors |
| `constraints/gcp.restrictNonCmekServices` | Services in the deny list (for example `sqladmin.googleapis.com`, `spanner.googleapis.com`) must use CMEK at creation |
| `constraints/gcp.restrictCmekCryptoKeyProjects` | CMEK keys must come from approved key projects |
| `constraints/gcp.resourceLocations` | Instances, replicas and backups only in allowed locations: limits DR region choices |
| `constraints/iam.allowedPolicyMemberDomains` | Only identities from allowed domains can be granted access |

**Custom constraints** check fields of Cloud SQL resources (`sqladmin.googleapis.com/Instance` and `sqladmin.googleapis.com/BackupRun`) with a CEL condition:

```yaml
name: organizations/ORGANIZATION_ID/customConstraints/custom.edition
resourceTypes:
- sqladmin.googleapis.com/Instance
methodTypes:
- CREATE
- UPDATE
condition: "resource.settings.edition == 'ENTERPRISE_PLUS'"
actionType: ALLOW
displayName: Instances must be Enterprise Plus.
description: Cloud SQL instances must be Enterprise Plus.
```

> **Exam trap.** When a stem says creation of an instance fails with a policy violation, the fix is to comply (private IP, a CMEK key from the approved project, an allowed region) or to ask the policy owner for an exception at the right level, not to grant the database team broader IAM roles: IAM can't override an organization policy.

<!-- section: multi-technology | objectives: 1.4.7 -->
## Solutions that span several database technologies

Most organizations run several databases. The exam tests how to make them work together:

| Pattern | Technology | Use it when |
| --- | --- | --- |
| **Federation** | BigQuery federated queries with `EXTERNAL_QUERY` to Cloud SQL, AlloyDB and Spanner | Occasional analytics joining operational and warehouse data without copying; read-only, same location, slower than native BigQuery storage |
| Federation without load on the primary | Spanner **Data Boost** (`roles/spanner.databaseReaderWithDataBoost`) | Analytics or exports on Spanner with near-zero impact on the provisioned instance; billed in processing units used |
| **Change data capture** | Datastream from MySQL, PostgreSQL, SQL Server, Oracle (and AlloyDB) to BigQuery or Cloud Storage | Near real-time replication of operational changes for analytics |
| **Exports** | Cloud SQL export to Cloud Storage (SQL dump or CSV), Spanner export (Avro through Dataflow), Bigtable exports | Periodic hand-off to other systems, archive, portability |
| External tables | BigQuery external tables over Bigtable or Cloud Storage | Query data in place from BigQuery |
| **Hybrid deployments** | AlloyDB Omni on premises, Cloud SQL replicating from or to an external server, Oracle Database@Google Cloud next to Google Cloud workloads | Part of the estate stays on premises or in another cloud |
| Caching | Memorystore in front of Cloud SQL, AlloyDB or Spanner | Read-heavy, latency-sensitive access to hot keys |

```text
SELECT o.customer_id, SUM(o.total) AS revenue, c.segment
FROM EXTERNAL_QUERY("my-project.europe-west1.orders-conn",
  "SELECT customer_id, total FROM orders WHERE order_date = CURRENT_DATE") AS o
JOIN crm.customers AS c USING (customer_id)
GROUP BY o.customer_id, c.segment
```

Federated queries run inside the source database: query a read replica to protect the primary, and remember that results are limited by the source's performance and quotas.

> **Exam trap.** "Daily dashboards in BigQuery that must reflect Cloud SQL changes within minutes, without slowing the database" is Datastream to BigQuery. Federated queries would run against the operational database on every dashboard refresh; nightly exports wouldn't be within minutes.

<!-- section: genai-databases | objectives: 1.4.8 -->
## Databases for generative AI and LLM applications

Generative AI applications use databases for **retrieval-augmented generation** (RAG): documents are split, turned into **embeddings** (vectors) by a model, stored with their source rows, and the nearest vectors to the question's embedding are retrieved and passed to the LLM as context. The exam asks where to store and search the vectors.

| Product | Vector capabilities | Choose it when |
| --- | --- | --- |
| **AlloyDB AI** | `vector` (pgvector), ScaNN index (`alloydb_scann`), embeddings and predictions from SQL with `google_ml_integration` (`google_ml.embedding()`) | PostgreSQL application that needs high-performance vector search next to its operational data |
| Cloud SQL for PostgreSQL | pgvector (HNSW, IVFFlat) | Existing Cloud SQL PostgreSQL, moderate vector volumes |
| Cloud SQL for MySQL | `VECTOR` type, KNN with `vector_distance`, ANN with a ScaNN-based index and `approx_distance` | Existing MySQL application |
| Spanner | KNN and ANN vector search (Enterprise edition and above) | Vectors with global scale and strong consistency |
| Firestore | KNN search with a flat vector index, up to 2,048 dimensions | Document and mobile applications on Firestore |
| Memorystore for Valkey | Vector search with HNSW (approximate) or FLAT (exact) indexes | In-memory, very low latency: semantic caching of LLM responses, real-time recommendations |
| BigQuery | Vector search over warehouse tables | Analytical or batch similarity over large datasets |
| Vector Search (Gemini Enterprise Agent Platform) | Dedicated approximate nearest-neighbor service | Very large vector collections served independently of an operational database |

**KNN** (exact) compares the query with every vector: perfect recall, cost grows with the data, fine for small sets. **ANN** (ScaNN, HNSW, IVF) searches an index: much faster at scale, at a small recall cost that you tune. Keeping vectors in the operational database lets one query combine similarity with SQL filters and access control on the same rows and avoids synchronizing a separate vector store.

> **Exam trap.** AlloyDB AI natural language (`alloydb_ai_nl`, natural language to SQL) is a Preview offering in November 2026: it can be explored but never meets a production requirement in an exam answer. For "add semantic search to an existing AlloyDB application with the least new infrastructure", the answer is vector embeddings and a ScaNN index in AlloyDB, not a new vector service.

<!-- section: key-points -->
## Key points

- From most to least control: self-managed on Compute Engine or GKE, AlloyDB Omni, Bare Metal Solution (allowlist only), Oracle Database@Google Cloud, Cloud SQL and AlloyDB, Spanner, Bigtable and Firestore.
- Relational within one machine of writes: Cloud SQL or AlloyDB. Global relational scale and consistency: Spanner. Key-based, massive throughput: Bigtable. Documents and mobile: Firestore. Cache: Memorystore.
- Cloud SQL CUDs: 25 % (1 year), 52 % (3 years) on vCPUs and memory only. HA doubles Cloud SQL cost.
- Inventory engine versions, extensions, procedural code, cross-database links, jobs and latency before choosing; move chatty applications with their database.
- Residency: regional resources, `gcp.resourceLocations`, backup location, Assured Workloads. Keys: CMEK or Cloud EKM.
- Organization policies (`sql.restrictPublicIp`, `gcp.restrictNonCmekServices`, custom constraints on `sqladmin.googleapis.com/Instance`) shape every design and override IAM.
- Combine databases with BigQuery federation, Spanner Data Boost, Datastream CDC, exports and hybrid deployments.
- Vectors: AlloyDB AI with ScaNN, pgvector, Cloud SQL for MySQL vectors, Spanner, Firestore KNN, Memorystore for Valkey; ANN for scale, KNN for exactness.
