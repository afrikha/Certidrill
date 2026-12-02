Data workloads fail in predictable ways: a worker dies, a zone or region goes down, a bad deployment writes corrupt rows, a user drops a table. The exam gives one of these events with an RPO, an RTO, a cost limit or a "minimal operational overhead" constraint, and asks which design or recovery action meets it.

<!-- section: fault-tolerant-pipelines | objectives: 5.5.1 -->
## Fault-tolerant pipelines and restarts

**Dataflow** recovers worker failures itself: when a VM fails, its work items are reprocessed by another VM, and Dataflow's exactly-once processing means the retried work does not produce duplicate results inside the pipeline. What changes is how a user-code error is retried:

| Mode | Bundle containing a failing element | Consequence |
| --- | --- | --- |
| Batch | Retried 4 times | The whole job fails when one bundle fails 4 times |
| Streaming | Retried indefinitely | The pipeline stalls on the bad element (the watermark stops) until you fix it |

So a single malformed record can stop a streaming job forever. The fix is the **dead-letter pattern**: catch the exception in the `DoFn`, emit the record to a side output, and write that output to a BigQuery error table, a Cloud Storage path or a Pub/Sub topic for later analysis and replay.

```python
class ParseEvent(beam.DoFn):
    def process(self, element):
        try:
            yield json.loads(element)
        except Exception as err:
            yield beam.pvalue.TaggedOutput("dead_letter", {"raw": element, "error": str(err)})

results = messages | beam.ParDo(ParseEvent()).with_outputs("dead_letter", main="parsed")
results.parsed | "WriteEvents" >> beam.io.WriteToBigQuery("example:analytics.events")
results.dead_letter | "WriteErrors" >> beam.io.WriteToBigQuery("example:analytics.events_errors")
```

**Stopping and restarting a streaming job without losing data:**

| Need | Action |
| --- | --- |
| Deploy compatible new code, keep in-flight state | Update the job (replacement job with the same name, `--update`) |
| Stop and let in-flight data finish (windows closed early) | Drain |
| Stop immediately, discard buffered data | Cancel |
| Save state to start a new or incompatible job later, or roll back | Dataflow snapshot (optionally with Pub/Sub source snapshots), then start the new job from it |

```bash
gcloud dataflow snapshots create --job-id=JOB_ID \
  --region=europe-west1 --snapshot-sources=true --snapshot-ttl=7d
# then launch the new pipeline with --create_from_snapshot=SNAPSHOT_ID --enable_streaming_engine
```

Snapshots expire after 7 days by default (`--snapshot-ttl`, maximum 30 days); Pub/Sub source snapshots expire no later than 7 days. Sinks such as BigQuery are not snapshotted, and a job cannot be updated or drained while a snapshot is in progress.

**Pub/Sub** provides the input side of fault tolerance:

- At-least-once delivery by default: unacknowledged messages are redelivered after the acknowledgement deadline, so subscribers must be idempotent or deduplicate (Dataflow does this for Pub/Sub sources). Exactly-once delivery is a subscription option for pull subscriptions in the same region.
- A **retry policy** with exponential backoff spaces out redeliveries instead of retrying immediately.
- A **dead-letter topic** receives a message after a maximum number of delivery attempts (5 by default, 5 to 100), so a poison message does not loop forever.

**Managed Service for Apache Spark**: a standard cluster has one master; high availability mode (`--num-masters=3`) keeps YARN and HDFS running if a master fails. Restartable jobs (`--max-failures-per-hour`, `--max-failures-total`) resubmit a driver that exits with an error, for example a Spark Streaming job that must keep running. Primary workers hold HDFS data; Spot secondary workers can be reclaimed at any time. Keep data in Cloud Storage, not HDFS, so that a lost or recreated cluster loses nothing.

```bash
gcloud dataproc jobs submit spark --cluster=stream-cluster --region=us-central1 \
  --max-failures-per-hour=5 --class=com.example.ClickStream --jars=gs://example-jars/clicks.jar
```

**Managed Service for Apache Airflow** (DAGs): set `retries` and `retry_delay` in `default_args`, and make every task **idempotent** so that a retry or a backfill gives the same result: write to a date partition with `WRITE_TRUNCATE` or `MERGE`, never append blindly.

> **Exam trap.** Increasing worker count or machine size does not fix a streaming Dataflow job stuck on one record that throws an exception: it is retried indefinitely. Add a dead-letter output and update the job.

> **Exam tip.** "Stop the pipeline without losing data that was already read" is drain. "Replace the code and keep the aggregation state" is update. Cancel is the answer only when losing in-flight data is acceptable.

<!-- section: multi-zone-region-jobs | objectives: 5.5.2 -->
## Running jobs in multiple zones or regions

Zonal resilience is automatic or one setting; regional resilience needs a second copy of data and compute plus a failover procedure.

| Service | Zonal failure | Regional failure |
| --- | --- | --- |
| Dataflow | Regional endpoint; with regional placement (Streaming Engine or Dataflow Shuffle) workers are recreated in other zones. Without it a single-zone job can fail | Restart the job in another region; snapshots cannot be used across regions; rely on sources that survive (Pub/Sub is global, retained messages can be replayed) |
| Managed Service for Apache Spark | A cluster lives in one zone; Auto Zone placement picks a zone with capacity at creation; recreate the cluster elsewhere | Recreate the (ephemeral) cluster in another region from code; data in a dual-region or multi-region bucket |
| Managed Service for Apache Airflow | No zone to choose: the service manages component placement; keep tasks idempotent so retries are safe | Environment snapshots saved to Cloud Storage and loaded into an environment in another region |
| BigQuery | Data is replicated across zones of its location automatically | Cross-region dataset replication; managed disaster recovery (Enterprise Plus) for compute and data |
| Cloud Storage | Regional buckets span zones | Dual-region or multi-region bucket; turbo replication for a 15-minute RPO (dual-region) |
| Spanner, Bigtable | Regional configuration / multi-zone cluster | Multi-region instance configuration / clusters in several regions |

**BigQuery managed disaster recovery** (Enterprise Plus edition only): you create a failover reservation in the primary region with a secondary location, and attach datasets to it. Datasets are replicated with turbo replication, with a target RPO of 15 minutes; standby baseline slots in the secondary region are included at no extra compute charge, and capacity is available about five minutes after failover starts.

| Failover | When | Data loss |
| --- | --- | --- |
| Soft failover | Both regions available (planned move, drill) | None: waits for committed changes to replicate |
| Hard failover | Primary region unavailable | Possible: unreplicated changes are lost |

Limits to remember: paired regions must be in the same geography, scheduled queries must be recreated in the new primary location, job history is not replicated, and only baseline capacity is guaranteed in the secondary. Plain **cross-region dataset replication** (without a failover reservation) gives a read-only replica in a second region; it protects the data but does not provide standby compute.

> **Exam trap.** A BigQuery dataset in the `US` or `EU` multi-region is not a regional disaster recovery solution with automatic failover. If the requirement is "keep querying and loading within minutes if the region fails", the answer is managed disaster recovery with an Enterprise Plus failover reservation.

> **Exam tip.** Dataflow streaming high availability (multi-zone replication of the Streaming Engine backend) is in Preview: it is never the expected answer. Use regional placement (do not pin `--worker_zone`) and design sources and sinks that are themselves regional or multi-regional.

<!-- section: corruption-missing-data | objectives: 5.5.3 -->
## Preparing for data corruption and missing data

Corruption usually comes from people and code, not hardware. Replication copies it to every replica, so recovery needs a point-in-time copy.

**BigQuery:**

| Feature | What it gives | Limits |
| --- | --- | --- |
| Time travel | Query or restore any table state from the window | 7 days by default, configurable 2 to 7 days per dataset |
| Fail-safe | Emergency recovery of deleted data after the time travel window | 7 days, not configurable; needs Cloud Customer Care to grant recovery access |
| Table snapshot | Read-only point-in-time copy, billed only for changed bytes | You create and expire it (schedule it for longer retention) |
| Table clone | Writable copy, billed only for changed bytes | For testing a fix without touching production |

```sql
-- Read the table as it was one hour ago
SELECT * FROM `example.sales.orders`
  FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR);

-- Keep a 90-day point-in-time copy before a risky migration
CREATE SNAPSHOT TABLE `example.backup.orders_20261130`
  CLONE `example.sales.orders`
  OPTIONS (expiration_timestamp = TIMESTAMP_ADD(CURRENT_TIMESTAMP(), INTERVAL 90 DAY));
```

```bash
# Restore a deleted table from one hour ago (relative offset in milliseconds)
bq cp example:sales.orders@-3600000 example:sales.orders_restored
```

A deleted dataset can be undeleted within its time travel window. With the physical storage billing model, time travel and fail-safe bytes are billed; shortening the window reduces that cost.

**Other stores:**

| Store | Point-in-time protection |
| --- | --- |
| Cloud Storage | Soft delete (7 days by default), Object Versioning, retention policies and Bucket Lock |
| Pub/Sub | Seek to a timestamp (needs retained acknowledged messages or topic message retention) or to a snapshot, to replay messages into a fixed pipeline |
| Cloud SQL, AlloyDB | Automated backups and point-in-time recovery to a new instance or cluster |
| Spanner | Point-in-time recovery within the version retention period (1 hour by default, up to 7 days); backups |
| Bigtable | Backups restored to a new table |

**Missing data** is a detection problem: compare row counts per partition with the source, alert on late or empty partitions, and use Knowledge Catalog data quality scans or Dataform assertions. Make loads **idempotent** (overwrite a partition, `MERGE` on a key) so that reprocessing a day after fixing the source does not duplicate rows.

> **Exam trap.** Bigtable replication, Cloud SQL replicas and BigQuery cross-region replication do not protect against a bad write or a `DELETE`: the change is replicated. The answer to "recover the table as it was before last night's faulty job" is time travel, a snapshot, PITR or a backup.

> **Exam tip.** "Replay the last two days of events after fixing a bug in the subscriber" is Pub/Sub seek to a timestamp, which works only if the subscription retains acknowledged messages or the topic has message retention configured beforehand.

<!-- section: replication-failover | objectives: 5.5.4 -->
## Data replication and failover

**Cloud SQL** offers three distinct features; the exam tests which one answers the requirement:

| Feature | Replication | Purpose | Serves reads? |
| --- | --- | --- | --- |
| High availability (regional instance) | Primary and standby in two zones of one region, synchronized through regional persistent disk | Automatic failover on zone or instance failure | No, the standby is not usable for reads |
| Read replica (same region) | Asynchronous | Offload reads, analytics | Yes |
| Cross-region read replica | Asynchronous | Regional DR and local reads in another region | Yes |

For a regional outage without advanced DR, promote a cross-region read replica; it becomes a standalone primary, and you repoint the applications, enable HA on it, back it up right away and create a new cross-region replica in a third region. **Advanced disaster recovery** (Cloud SQL Enterprise Plus edition) adds a designated DR replica, two operations and a write endpoint:

- **Replica failover**: during an outage, the DR replica becomes the primary immediately; possible data loss equal to the replication lag; the old primary later rejoins as a replica.
- **Switchover**: planned, no data loss, used to return to the original region and for DR drills.
- **Write endpoint**: a global DNS name that always points to the current primary, so applications need no connection change.

```bash
gcloud sql instances create orders-db --database-version=POSTGRES_16 \
  --edition=ENTERPRISE_PLUS --tier=db-perf-optimized-N-8 \
  --region=europe-west1 --availability-type=REGIONAL
gcloud sql instances create orders-db-dr --master-instance-name=orders-db \
  --region=europe-west4
```

**AlloyDB**: a primary instance is highly available by default (active and standby nodes in two zones); read pool instances scale reads; a secondary cluster in another region (cross-region replication) can be promoted for regional DR.

**Memorystore:**

| Offering | Resilience |
| --- | --- |
| Memorystore for Redis, Basic tier | Single node, no replica: data lost on failure; cache only |
| Memorystore for Redis, Standard tier | Primary plus replicas in other zones, automatic failover; optional read replicas |
| Memorystore for Redis Cluster (and Memorystore for Valkey) | Data sharded across primaries, each shard with replicas in other zones, automatic failover per shard |
| Cross-region replication (Redis Cluster) | Up to two read-only secondary clusters, asynchronous; switchover reverses roles (works even if the primary is down), detach makes secondaries independent read-write clusters |

**Spanner and Bigtable**: Spanner replicates synchronously across zones (regional configuration) or regions (multi-region configuration) with automatic failover and strong consistency. Bigtable replication between clusters is eventually consistent; an app profile with **multi-cluster routing** fails over automatically, single-cluster routing needs a manual app profile change but gives read-your-writes consistency.

> **Exam trap.** A Cloud SQL read replica is not a high-availability solution for the primary in the same region: it does not fail over automatically. "Survive a zone failure with automatic failover" is `--availability-type=REGIONAL`; "offload reporting queries" is a read replica; "survive a region failure" is a cross-region replica (or advanced DR).

> **Exam tip.** "Failover without changing application connection strings" after a regional failure points to Cloud SQL Enterprise Plus advanced DR with the write endpoint, or to Spanner multi-region when the database can be redesigned.

<!-- section: key-points -->
## Key points

- Dataflow retries a failing bundle 4 times in batch (then fails the job) and indefinitely in streaming: use a dead-letter output for bad records.
- Drain keeps in-flight data, cancel discards it, update keeps state for compatible code, snapshots save state for a later job in the same region.
- Pub/Sub: idempotent subscribers, retry policy with backoff, dead-letter topic after 5 to 100 delivery attempts, seek to replay.
- BigQuery regional DR with standby compute is managed disaster recovery (Enterprise Plus, failover reservation, 15-minute RPO target); soft failover has no data loss, hard failover may.
- Replication copies corruption: recover with BigQuery time travel (2 to 7 days), fail-safe (7 days, via Customer Care), table snapshots, Pub/Sub seek, PITR or backups.
- Cloud SQL: HA standby for zone failure, read replicas for reads, cross-region replica or Enterprise Plus advanced DR (failover, switchover, write endpoint) for region failure.
- Memorystore: Standard tier or Redis Cluster for automatic failover; Basic tier has none; cross-region replication of Redis Cluster for regional DR.
