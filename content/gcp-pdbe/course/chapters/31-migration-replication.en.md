Migration questions give a source (engine, version, where it runs, size, change rate), a downtime budget and a risk constraint, and ask for the strategy, the tool, the order of steps or the fallback. The answer usually turns on four facts: whether source and target engines are the same (homogeneous) or different (heterogeneous, so schema and code conversion), how many minutes of write outage are acceptable, whether the business demands a way back after cutover, and where the source runs.

<!-- section: migration-strategies | objectives: 3.1.1 -->
## Migration strategies: outage, near-zero downtime and fallback

| Strategy | How it works | Write outage | When |
| --- | --- | --- | --- |
| **Offline (extended outage)** | Stop writes, dump (`mysqldump`, `pg_dump`, SQL Server `.bak`), copy to Cloud Storage, import, switch | Whole dump, transfer and load time | Small databases, long maintenance window accepted, simplest plan |
| **One-time migration job** | Database Migration Service (DMS) copies a point-in-time snapshot | Duration of the copy, no writes allowed | Same as offline, with a managed tool and monitoring |
| **Continuous (near-zero downtime)** | Full load, then change data capture (CDC) keeps the target in sync; cutover when lag is zero | Minutes: the cutover only | Production databases with a short outage budget |
| **Zero downtime** | Continuous replication plus application-level techniques (dual writes, proxy, per-feature switch) | None, at the cost of complexity | Only when even minutes are unacceptable |

**Phases of a migration plan** (the same for a small dump or a large production move): assess (inventory, dependencies, compatibility, sizing), prepare the target (network, instance, users, flags), migrate schema, migrate data, validate, cut over, optimize. Validate with row counts and checksums; Google's open-source **Data Validation Tool** compares source and target tables.

**Cutover runbook for a continuous migration:**

1. Wait until the migration job shows replication lag near zero.
2. Stop application writes on the source (read-only mode or application maintenance page).
3. Wait for the last changes to apply; verify data.
4. **Promote** the destination: DMS disconnects it from the source and makes the Cloud SQL or AlloyDB instance a standalone read-write primary; then enable automated backups, PITR and read replicas on it.
5. Repoint applications (connection strings, DNS, secrets) and reopen traffic.
6. If fallback is required, start reverse replication **before** new writes reach the target (next section).

**Fallback plan**: define go/no-go criteria and a rollback deadline in advance; keep the source intact and read-only (not deleted) until the deadline; decide whether changes written on the target after cutover must be preserved. If yes, you need reverse replication; if not, falling back is just repointing applications, and every write made on Google Cloud is lost.

> **Exam trap.** Except in SQL Server DAG migrations, promotion disconnects the destination from the source and marks the job `Completed`; replication never flows back by itself, so the source does not receive the new writes. "Minimal data loss if we must roll back" requires reverse replication configured at cutover, not a second migration job later. Promoting while replication delay is above zero shortens the outage but risks missing changes.

<!-- section: reverse-replication | objectives: 3.1.2 -->
## Reverse replication from Google Cloud to the source

Reverse replication sends writes made on the new Google Cloud database back to the old source after cutover, so the source stays current and the team can fall back with little or no data loss. DMS provides it only for SQL Server: a homogeneous **Distributed Availability Group (DAG)** migration job (GA since October 2026, SQL Server Enterprise Edition on both sides) enters a `FAILBACK` phase after promotion and replicates new Cloud SQL writes back to the source; failback jobs for heterogeneous SQL Server migrations are Preview. For the other engines, each target uses its own mechanism:

| New primary on Google Cloud | Old source | Reverse replication mechanism |
| --- | --- | --- |
| Cloud SQL for MySQL | MySQL on premises or other cloud | **External replica**: the source becomes a replica of the Cloud SQL primary (binary logging, `binlog-format=ROW`, GTID on, a replication user with `REPLICATION SLAVE`) |
| Cloud SQL for PostgreSQL | PostgreSQL | **Logical replication** from Cloud SQL (publisher) to the external server (subscriber): flags `cloudsql.logical_decoding=on` (and `cloudsql.enable_pglogical=on` for pglogical), a user with the `REPLICATION` attribute |
| Spanner | MySQL (also Cassandra with the Spanner migration tool) | **`Spanner_to_SourceDb` Dataflow template**: reads Spanner **change streams**, converts rows to the source schema with the Spanner migration tool session file, writes to MySQL |
| Cloud SQL for PostgreSQL or AlloyDB after an Oracle migration | Oracle | No Google migration service writes back to Oracle: plan a third-party CDC product (for example Oracle GoldenGate) or accept fallback with data loss |

**Cloud SQL for MySQL external replica** facts: the source of replication must be a Cloud SQL primary or standalone instance (not a read replica); the external server is seeded from an export; `gtid_mode` must stay `ON` on all external replicas; the external server must reach the Cloud SQL primary (add its IP address to the primary's authorized networks, or use private connectivity). The same feature also works the other way: **demote** a Cloud SQL primary (`demoteMaster` API) to make it a replica of an external primary, for a planned move out.

```text
-- On the external MySQL server, after seeding it from a Cloud SQL export
CHANGE MASTER TO MASTER_HOST='10.20.0.5', MASTER_USER='repl', MASTER_PASSWORD='...',
  MASTER_AUTO_POSITION=1;
START SLAVE;
SHOW SLAVE STATUS\G
```

**PostgreSQL logical replication from Cloud SQL**: changing the decoding flags restarts the instance, so set them before cutover. Inactive replication slots make WAL accumulate and fill the disk: drop the slot when fallback is no longer needed. On Cloud SQL for PostgreSQL 16 and later, a read replica can be the publisher (the primary must also have the logical flags), which keeps the decoding load off the primary; set the flags on each replica first and then on the primary to control restarts, and note that a vacuum or row deletion on the primary can invalidate the replica's slot.

**Spanner to MySQL**: the template keeps **shadow tables** in Spanner that record the last commit timestamp per primary key, so an older change never overwrites newer data on MySQL. Retryable errors go to a `retry/` dead-letter folder and are retried automatically; severe errors go to `severe/` and must be fixed and replayed before a rollback, otherwise MySQL is missing data. Dataflow workers need network access to MySQL and a MySQL user with `INSERT`, `UPDATE` and `DELETE`.

> **Exam tip.** Reverse replication is asynchronous: falling back still needs a short outage (stop writes on Google Cloud, wait for lag zero, repoint). Keep the old source read-only for applications while it receives reverse replication, otherwise local writes conflict with replicated ones.

<!-- section: schema-conversion | objectives: 3.1.3 -->
## Planning the migration: DDL and DML conversion and fallback

**Homogeneous migrations (same engine)** need no conversion, but the plan must cover what CDC does not carry:

- A standard continuous DMS job for PostgreSQL uses **pglogical**: the extension in every source database, `wal_level=logical`, enough replication slots, WAL senders and worker processes, and a migration user with the replication role (on a Cloud SQL source, flags `cloudsql.logical_decoding` and `cloudsql.enable_pglogical`; on RDS, `rds.logical_replication=1`).
- On PostgreSQL sources, **only DML** is replicated during a continuous migration: freeze DDL, or run it on both sides yourself (`pglogical.replicate_ddl_command`). On MySQL sources, no DDL is allowed during the full dump (risk of a metadata deadlock), but DDL changes are allowed during CDC.
- Tables **without primary keys**: with pglogical, only the initial snapshot and later `INSERT` statements are migrated; `UPDATE` and `DELETE` are not. Add primary keys before migrating.
- **Users and roles are not migrated**: create them on the destination. Migrated objects are owned by `cloudsqlexternalsync`; reassign ownership with `REASSIGN OWNED BY cloudsqlexternalsync TO app_owner` after promotion.
- SQL Server to Cloud SQL for SQL Server uses **backup files** in Cloud Storage: a full backup (an optional differential), then transaction log backups uploaded continuously; to cut over, stop writes, upload the final log (a file ending `.trn.final` ends the continuous load), wait for "Ready to promote", promote.

**Heterogeneous migrations (Oracle or SQL Server to PostgreSQL)** use a DMS **conversion workspace**:

1. Create the conversion workspace: DMS converts the source schema and code automatically when it is created.
2. Review conversion issues; fix them in the interactive SQL editor, with **customization directives** that override conversion rules, and with Gemini-assisted code conversion.
3. Apply the converted schema to the destination (Cloud SQL for PostgreSQL or AlloyDB).
4. Run the migration job (full load plus CDC) using that workspace.
5. Convert application SQL and stored procedure calls (PL/SQL or T-SQL to PL/pgSQL), test, cut over.

Typical DDL and DML conversions: data types (Oracle `NUMBER`, `VARCHAR2`, `DATE` with time; SQL Server `DATETIME`, `NVARCHAR`), sequences and identity columns, packages and procedures, triggers, outer join syntax, `ROWNUM` or `TOP` to `LIMIT`, empty string versus `NULL` semantics in Oracle, case sensitivity of identifiers.

**Migrations to Spanner** change the data model, not just the dialect: the **Spanner migration tool** (open source) assesses and converts MySQL or PostgreSQL schemas from dump files or live connections. Redesign keys: monotonically increasing primary keys (auto-increment, timestamps) create write **hotspots**, so use UUIDv4 or bit-reversed sequences; use interleaved tables for parent-child locality; replace features Spanner lacks (stored procedures, triggers) in the application.

> **Exam trap.** DMS migrates schema objects automatically only in homogeneous jobs. "Oracle to AlloyDB with stored procedures" always involves a conversion workspace and application testing; picking a homogeneous migration job or Datastream alone leaves the PL/SQL unconverted.

<!-- section: migration-tools | objectives: 3.1.4 -->
## Choosing the migration tool

| Source | Target | Tool |
| --- | --- | --- |
| MySQL (self-managed, Amazon RDS or Aurora, Azure Database for MySQL, Cloud SQL) | Cloud SQL for MySQL | DMS homogeneous, one-time or continuous; no DMS charge |
| PostgreSQL (self-managed, RDS, Aurora, Azure Flexible Server, Cloud SQL) | Cloud SQL for PostgreSQL | DMS homogeneous; no DMS charge |
| PostgreSQL (self-managed, RDS, Aurora, Cloud SQL) | AlloyDB for PostgreSQL | DMS homogeneous; no DMS charge |
| SQL Server (self-managed, RDS, Cloud SQL) | Cloud SQL for SQL Server | DMS with backup and transaction log files |
| Oracle (self-managed incl. RAC, Exadata, Data Guard; Amazon RDS for Oracle) | Cloud SQL for PostgreSQL or AlloyDB | DMS heterogeneous with conversion workspace; billed per GiB (backfill free up to 500 GiB a month, CDC charged); Oracle Autonomous Database not supported as a source |
| SQL Server (incl. Azure SQL Managed Instance, Azure SQL Database S3 and above) | Cloud SQL for PostgreSQL or AlloyDB | DMS heterogeneous with conversion workspace |
| Oracle that must stay Oracle (RAC, Exadata features, Oracle licensing) | Oracle Database@Google Cloud (Exadata Database Service, Autonomous AI Database, Base Database Service) | Oracle tools; Bare Metal Solution is moving to allowlist-only |
| MySQL or PostgreSQL | Spanner | Spanner migration tool; minimal-downtime path with Datastream and Dataflow; bulk `sourcedb-to-spanner` Dataflow template |
| MongoDB 4.0.21+, 4.2.10+ or 4.4.2+ (replica set or sharded cluster, for change streams) | Firestore with MongoDB compatibility | Datastream to Cloud Storage, Dataflow into Firestore |
| HBase 1.x or 2.x | Bigtable | Offline: HBase snapshots exported to Cloud Storage, imported with the `importsnapshot` Dataflow job of the `bigtable-beam-import` JAR, validated with HBase `HashTable` and the `sync-table` job. Live: the Bigtable HBase replication library |
| Operational databases (CDC for analytics) | BigQuery or Cloud Storage | Datastream (sources include MySQL, PostgreSQL, AlloyDB, Oracle, SQL Server, MongoDB, Spanner) |

**DMS connectivity to the source**: IP allowlist (simplest; source exposed publicly, use TLS and firewall rules), reverse SSH tunnel (source not exposed, but a tunnel VM to run for the whole migration), VPC peering (private IP reachable through Cloud VPN or Cloud Interconnect), **Private Service Connect interfaces** (recommended private method, no peering quota, needs a PSC-enabled existing destination).

**Datastream versus DMS**: DMS migrates into Cloud SQL and AlloyDB and promotes the destination; Datastream is a serverless CDC stream into BigQuery or Cloud Storage (and, with Dataflow templates, into Cloud SQL or Spanner), for analytics or custom pipelines. Neither is a backup tool.

**Large dumps and files**: `gcloud storage cp` for small transfers, Storage Transfer Service for large or recurring transfers, Transfer Appliance when network bandwidth would take weeks.

```bash
gcloud database-migration migration-jobs create orders-to-cloudsql \
  --region=europe-west1 --type=CONTINUOUS \
  --source=onprem-pg-profile --destination=cloudsql-orders-profile \
  --peer-vpc=projects/example-prod/global/networks/prod-vpc
gcloud database-migration migration-jobs start orders-to-cloudsql --region=europe-west1
gcloud database-migration migration-jobs promote orders-to-cloudsql --region=europe-west1
```

> **Exam tip.** "Lowest cost, PostgreSQL on premises to AlloyDB, minimal downtime" → DMS continuous (homogeneous jobs carry no DMS charge). "Keep Oracle RAC and existing licenses" → Oracle Database@Google Cloud, not DMS. "Stream changes into BigQuery" → Datastream.

<!-- section: key-points -->
## Key points

- Offline or one-time: whole copy is the outage. Continuous CDC: outage = cutover only. Zero downtime needs application-level design.
- Cutover: lag near zero, stop writes, verify, promote, repoint, start reverse replication before new writes.
- Promotion disconnects the destination from the source (SQL Server DAG jobs excepted); fallback without reverse replication loses every write made after cutover.
- Reverse replication: DMS DAG migrations for SQL Server (`FAILBACK` phase), Cloud SQL MySQL external replica (GTID, ROW binlog), Cloud SQL PostgreSQL logical replication to an external subscriber, Spanner `Spanner_to_SourceDb` template on change streams. Nothing in Google's services writes back to Oracle.
- Homogeneous DMS: DML only during CDC on PostgreSQL (MySQL allows DDL during CDC, not during the full dump), pglogical on PostgreSQL sources, users not migrated, primary keys needed; free of DMS charges.
- Heterogeneous DMS: conversion workspace, customization directives, Gemini-assisted conversion; billed per GiB.
- Spanner migrations: Spanner migration tool, avoid monotonically increasing keys, Datastream and Dataflow for minimal downtime.
- Private Service Connect interfaces are the recommended private DMS connectivity.
