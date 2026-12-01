Data that is kept too long costs money, and data that is lost costs more. This chapter covers both sides of data management on Google Cloud: choosing the Cloud Storage class that matches how often data is read, deleting or downgrading data automatically with lifecycle rules and BigQuery expirations, archiving, and then the Google-managed backup, replication and location options of Cloud Storage, Cloud SQL and BigQuery. Exam questions usually give an access frequency, a retention period or a recovery requirement (RPO, RTO, region outage) and ask for the cheapest or least-effort option that meets it.

<!-- section: storage-classes | objectives: 4.2.1 -->
## Choosing a Cloud Storage class

Every object has a storage class. All classes have the same 11-nines annual durability and millisecond access (Archive data is not "offline" like tape); colder classes have a lower storage price but a **minimum storage duration** and a **retrieval fee** per GB read.

| Class | Minimum storage duration | Retrieval fee | Typical access pattern |
| --- | --- | --- | --- |
| Standard | None | None | Frequently read ("hot") data, data read by analytics or ML jobs, short-lived data |
| Nearline | 30 days | Yes | Read about once a month or less (monthly reports, recent backups) |
| Coldline | 90 days | Yes | Read about once a quarter or less (disaster recovery copies, quarterly audits) |
| Archive | 365 days | Yes | Read less than once a year (legal retention, long-term archives) |

Availability SLA: Standard 99.95 % in a multi-region or dual-region and 99.9 % in a region; Nearline, Coldline and Archive 99.9 % in a multi-region or dual-region and 99.0 % in a region.

Deleting, replacing or moving an object before its minimum duration is billed as if it had been stored for the whole minimum (**early deletion charge**). A Coldline object deleted after 10 days is billed for 90 days.

| Requirement | Answer |
| --- | --- |
| Data read many times a day by dashboards or pipelines | Standard |
| Backups restored about once a month | Nearline |
| Data read once a quarter, kept for years | Coldline |
| Kept 7 years for compliance, read only during an audit | Archive |
| Access pattern unknown or changing per object | Autoclass |
| Temporary files deleted after a few days | Standard (no minimum duration) |

**Autoclass** moves each object according to its own access: after 30 days without access to Nearline, and, if the terminal class is set to Archive, after 90 days to Coldline and 365 days to Archive. Reading an object brings it back to Standard. Autoclass charges a management fee but no retrieval or early deletion fees, and objects smaller than 128 KiB stay in Standard.

```bash
gcloud storage buckets create gs://example-raw-logs --location=us-central1 \
  --default-storage-class=STANDARD
gcloud storage buckets create gs://example-shared-files --location=us-central1 \
  --enable-autoclass --autoclass-terminal-storage-class=ARCHIVE
gcloud storage objects update gs://example-raw-logs/2025/** --storage-class=COLDLINE
```

> **Exam trap.** A colder class is not always cheaper. Data that is read often in Coldline or Archive pays retrieval fees on every read, and data deleted after a few days pays the early deletion charge. Match the class to the access frequency, not to the age of the data alone.

<!-- section: expiration-rules | objectives: 4.2.2 -->
## Deleting data automatically: lifecycle rules and BigQuery expiration

**Cloud Storage Object Lifecycle Management.** A lifecycle configuration is set on the **bucket**. Each rule has one action and one or more conditions; an object must match **all** conditions of a rule.

| Action | Effect |
| --- | --- |
| `Delete` | Deletes matching objects (or noncurrent versions) |
| `SetStorageClass` | Moves matching objects to a colder class, without retrieval or early deletion fees |
| `AbortIncompleteMultipartUpload` | Cancels stalled multipart uploads and deletes their parts |

Common conditions: `age` (days since creation), `createdBefore`, `matchesStorageClass`, `matchesPrefix` and `matchesSuffix`, `isLive`, `numNewerVersions`, `daysSinceNoncurrentTime`, `daysSinceCustomTime`.

```json
{
  "rule": [
    {
      "action": { "type": "SetStorageClass", "storageClass": "COLDLINE" },
      "condition": { "age": 90, "matchesStorageClass": ["STANDARD", "NEARLINE"] }
    },
    {
      "action": { "type": "Delete" },
      "condition": { "age": 2555, "matchesPrefix": ["invoices/"] }
    },
    {
      "action": { "type": "Delete" },
      "condition": { "isLive": false, "daysSinceNoncurrentTime": 30 }
    }
  ]
}
```

```bash
gcloud storage buckets update gs://example-invoices --lifecycle-file=lifecycle.json
gcloud storage buckets describe gs://example-invoices --format="default(lifecycle_config)"
```

Rules to remember:

- `SetStorageClass` goes only colder: Standard to Nearline, Coldline or Archive; Nearline to Coldline or Archive; Coldline to Archive. An invalid transition is not rejected, it simply never happens.
- If several rules match the same object, `Delete` wins over `SetStorageClass`.
- `SetStorageClass` can't be used on a bucket with Autoclass.
- Changes take **up to 24 hours** to apply, and actions run asynchronously.
- `Delete` does not remove an object under a retention policy or an object hold until the policy is met or the hold released.
- A `Delete` before the minimum duration of the class incurs early deletion charges: set `age` at least to the minimum.

**BigQuery expiration.** BigQuery has its own settings to delete data automatically:

| Setting | Scope | How |
| --- | --- | --- |
| Table expiration | Deletes one table at a timestamp | `expiration_timestamp` option, `bq update --expiration SECONDS` |
| Partition expiration | Deletes each partition when its partition date is older than N days | `partition_expiration_days`, `bq update --time_partitioning_expiration SECONDS` |
| Dataset default table expiration | Applies to **new** tables of the dataset | `default_table_expiration_days`, `bq update --default_table_expiration SECONDS` |
| Dataset default partition expiration | Applies to new partitioned tables | `default_partition_expiration_days`, `bq update --default_partition_expiration SECONDS` |

```sql
-- Keep only the last 400 days of a date-partitioned table
ALTER TABLE `example-prj.web.events`
  SET OPTIONS (partition_expiration_days = 400);

-- New tables in the staging dataset disappear after 7 days
ALTER SCHEMA `example-prj.staging`
  SET OPTIONS (default_table_expiration_days = 7);

-- One table that must disappear at a fixed date
ALTER TABLE `example-prj.staging.import_2026`
  SET OPTIONS (expiration_timestamp = TIMESTAMP '2027-01-31 00:00:00 UTC');
```

Precedence: a table expiration beats a partition expiration (the whole table goes first); a table-level partition expiration overrides the dataset default; changing a dataset default does **not** change existing tables.

> **Exam tip.** "Keep only the last N days of rows" in a large table → partition the table by date and set a **partition expiration**: whole partitions are dropped for free. A scheduled `DELETE` query costs bytes processed and rewrites data.

> **Exam trap.** Lifecycle rules belong to Cloud Storage buckets; BigQuery has no lifecycle rules. In BigQuery, use table, partition or dataset default expiration.

<!-- section: archiving | objectives: 4.2.3 -->
## Archiving data

| Requirement | Google Cloud answer |
| --- | --- |
| Files kept for years, rarely or never read, cheapest storage | Cloud Storage **Archive** class (or lifecycle `SetStorageClass` to Archive) |
| Archive must not be deleted or changed before N years (WORM, regulation) | Bucket **retention policy**, locked with **Bucket Lock** |
| Keep one object during a legal investigation | Object hold (event-based or temporary) |
| Old BigQuery rows still queried occasionally | Leave them in BigQuery: tables or partitions not modified for **90 consecutive days** become long-term storage, **automatically cheaper** with the same performance (the pricing page says approximately 50 %; its current rate table shows about 50 % off for physical storage and about 30 % off for logical storage) |
| Old BigQuery data never queried again | Export to Cloud Storage (Avro or Parquet) in an Archive or Coldline bucket, then delete or expire the table |
| Cloud SQL data kept for years | Export (SQL dump or CSV) to a Cloud Storage bucket with lifecycle rules, or enhanced backups with long retention |

BigQuery long-term pricing is automatic. Reading, exporting or copying a table does not reset the 90-day timer; loading, DML or writing query results into it does.

```bash
bq extract --destination_format=PARQUET \
  'example-prj:sales.orders_2019' gs://example-archive/sales/orders_2019/*.parquet
gcloud storage buckets update gs://example-archive --retention-period=P7Y
gcloud storage buckets update gs://example-archive --lock-retention-period
```

> **Exam trap.** Locking a retention policy is irreversible: you can lengthen it but not shorten or remove it, and the bucket can't be deleted while it holds objects that have not met the period. Object Versioning is not a compliance archive, because versions can still be deleted.

<!-- section: backup-recovery | objectives: 4.3.1 -->
## Google-managed backup and recovery

**High availability is not a backup.** HA keeps a database running when a zone fails; a backup or a point-in-time copy recovers data after a bad `DELETE`, a corrupted load or a deleted table. HA replicates the mistake instantly.

| Product | Google-managed protection | Recovers from |
| --- | --- | --- |
| Cloud Storage | **Soft delete** (default 7 days, 3 to 90, 0 = off): restore deleted objects and buckets | Accidental deletion |
| Cloud Storage | **Object Versioning**: overwrite or delete keeps a noncurrent version | Overwrite and deletion |
| BigQuery | **Time travel** (default 7 days, 2 to 7 days): query or copy a table as it was; restore a deleted table or dataset | Bad DML, deleted table or dataset |
| BigQuery | **Fail-safe**: 7 more days after time travel, recovery only through Cloud Customer Care | Last resort |
| BigQuery | **Table snapshots**: read-only copy at a point in time, billed only for changed bytes, optional expiration | Keep a known-good state beyond 7 days |
| Cloud SQL | **Automated backups** (default 7 retained, 1 to 365) and **on-demand backups** | Corruption, deletion, restore to another instance |
| Cloud SQL | **Point-in-time recovery** from transaction logs | Error at a precise time |
| Cloud SQL | **Enhanced backups** with Backup and DR Service: central backup project, enforced retention up to 10 years, other region possible | Centralized, long, tamper-resistant retention |

**BigQuery recovery:**

```sql
-- Read a table as it was one hour ago
SELECT * FROM `example-prj.sales.orders`
  FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR);

-- Keep a monthly known-good copy for 90 days
CREATE SNAPSHOT TABLE `example-prj.backup.orders_2026_11`
  CLONE `example-prj.sales.orders`
  OPTIONS (expiration_timestamp = TIMESTAMP_ADD(CURRENT_TIMESTAMP(), INTERVAL 90 DAY));

-- Restore a dataset deleted within the time travel window
UNDROP SCHEMA `example-prj.sales`;
```

```bash
# Restore a deleted table as it was one hour ago (offset in milliseconds)
bq cp example-prj:sales.orders@-3600000 example-prj:sales.orders_restored
# Shorten the time travel window to 2 days (48 to 168 hours, multiples of 24)
bq update --dataset=true --max_time_travel_hours=48 example-prj:staging
```

**Cloud SQL recovery:**

```bash
gcloud sql backups create --instance=orders-db                      # on-demand backup
gcloud sql instances patch orders-db --retained-backups-count=30     # keep 30 automated backups
gcloud sql instances clone orders-db orders-db-restored \
  --point-in-time='2026-11-28T09:14:00Z'                             # PITR creates a NEW instance
```

Point-in-time recovery needs automated backups and transaction logs (binary logging for MySQL). Log retention: Enterprise edition 1 to 7 days (default 7); Enterprise Plus 1 to 35 days (default 14), and PITR is on by default for Enterprise Plus. Backups are stored by default in a multi-region; use a custom backup location only when a regulation requires it. When an instance is deleted, a **final backup** can be kept (30 days by default).

> **Exam trap.** A PITR or a restore to a new instance never overwrites the source: a clone is created, and the application must be pointed at it. Restoring a backup onto an existing instance overwrites its data.

<!-- section: replication | objectives: 4.3.2 -->
## When to use replication

Replication keeps a second live copy for **availability**, **read scaling** or **regional disaster recovery**. It copies mistakes as well, so it complements backups and never replaces them.

| Requirement | Use |
| --- | --- |
| Cloud SQL must survive a zone failure automatically, same IP | **HA (regional instance)**: primary and standby in two zones, synchronous replication, automatic failover in about a minute; standby not readable; costs about twice a standalone instance |
| Offload reporting queries from a Cloud SQL primary | **Read replica** (asynchronous, read-only) |
| Cloud SQL must recover from a region outage | **Cross-region read replica**, promoted to primary during the outage |
| Planned region move or DR drill without data loss, Enterprise Plus | Advanced DR: **switchover** to the designated DR replica (both instances online); **replica failover** during an outage may lose recent writes |
| Cloud Storage objects must survive a region outage with no change to paths | **Dual-region** or **multi-region** bucket |
| Dual-region with a guaranteed short RPO | **Turbo replication** (15-minute RPO, dual-region only) |
| Copy between two separate buckets (other project, residency, region pair not offered as dual-region) | **Cross-bucket replication** (Storage Transfer Service replication jobs; no RPO, deletions not replicated) |
| BigQuery dataset readable in a second region | **Cross-region dataset replication** (read-only secondary, asynchronous) |
| BigQuery failover during a total region outage | **Managed disaster recovery** (Enterprise Plus reservation, 15-minute RPO target, 5-minute RTO) |

```bash
gcloud sql instances patch orders-db --availability-type=REGIONAL
gcloud sql instances create orders-db-replica-eu --master-instance-name=orders-db \
  --region=europe-west1
gcloud sql instances promote-replica orders-db-replica-eu
```

```sql
ALTER SCHEMA `example-prj.sales` ADD REPLICA `sales_us_east4`
  OPTIONS (location = 'us-east4');
```

Read replicas require automated backups and binary logging on the primary. They do not fail over automatically, and Cloud SQL does not load-balance reads across them. Cross-region dataset replication in BigQuery is not a DR plan on its own: the secondary can't be promoted while the primary region is down; that is what managed disaster recovery adds.

> **Exam trap.** HA standby, read replica and backup answer three different questions: zone failure (HA), read load or region recovery (replica), data corruption or deletion (backup, PITR). A read replica of a corrupted table is corrupted too.

<!-- section: location-types | objectives: 4.3.3 -->
## Location types and data redundancy

| Location type | Example | Redundancy | Use when |
| --- | --- | --- | --- |
| Zone | `us-central1-a` (zonal buckets, Rapid class only) | One zone | Highest throughput next to compute; data can be lost or unavailable with the zone |
| Region | `us-central1`, `europe-west1` | Synchronous, across zones of one region | Data close to compute (Dataflow, Managed Service for Apache Spark, BigQuery in that region), lowest cost, residency in one region |
| Dual-region | `NAM4`, `EUR4`, or a configurable pair such as `EUROPE-WEST1` + `EUROPE-CENTRAL2` | Asynchronous, two specific regions | Region-outage tolerance with known regions; turbo replication possible |
| Multi-region | `US`, `EU`, `ASIA` | Asynchronous, two or more regions in a large area | Content served to users across a continent, highest availability without choosing regions |

Default replication for dual-region and multi-region buckets targets 99.9 % of new objects in 1 hour and 100 % in 12 hours; turbo replication (dual-region only) targets 100 % in 15 minutes.

The **primary** location is where data is written and normally served; the **secondary** location holds the redundant copy used when the primary is unavailable. For Cloud Storage dual-regions and multi-regions, Google manages both and the bucket name and object paths stay the same during an outage. For Cloud SQL and BigQuery, the secondary is a replica you create in another region and promote or fail over to.

The bucket location is chosen at creation; moving data later means copying it to a new bucket (or bucket relocation, which requires Storage Intelligence).

```bash
gcloud storage buckets create gs://example-media --location=EU
gcloud storage buckets create gs://example-trading --location=US \
  --placement=us-east1,us-west1 --rpo=ASYNC_TURBO
```

> **Exam tip.** "Lowest cost, data processed in one region" → regional bucket in the region of the processing jobs. "Survive a region outage, known pair of regions, RPO of 15 minutes" → dual-region with turbo replication. "Data must stay in the EU" → `EU` multi-region or a European region or dual-region, never a global choice.

<!-- section: key-points -->
## Key points

- Standard (no minimum), Nearline 30 days, Coldline 90 days, Archive 365 days; colder classes add retrieval fees and early deletion charges. Unknown access patterns → Autoclass.
- Lifecycle rules are bucket rules: `Delete`, `SetStorageClass` (colder only), `AbortIncompleteMultipartUpload`; all conditions of a rule must match; up to 24 hours to apply.
- BigQuery deletes data with table, partition and dataset default expirations; partition expiration is the cheap way to keep the last N days. Changing a dataset default does not affect existing tables.
- Archiving: Archive class plus a locked retention policy for WORM; BigQuery long-term storage is automatic after 90 days without modification.
- Backups: Cloud Storage soft delete and versioning; BigQuery time travel (2–7 days), fail-safe (7 days, through support) and snapshots; Cloud SQL automated and on-demand backups, PITR (creates a new instance), enhanced backups.
- HA protects against zone failure, replicas against read load and region loss, backups against corruption and deletion.
