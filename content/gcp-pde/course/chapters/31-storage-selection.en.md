Storage selection starts from how data is read and written, not from the product list. A workload that scans billions of rows for aggregates, one that fetches a single row by key in milliseconds, and one that updates account balances across continents need three different services. Exam questions give volume, latency, consistency, query style and budget, and expect the service, the configuration (storage class, editions, node type) and the lifecycle rules that meet them at the lowest cost.

<!-- section: access-patterns | objectives: 3.1.1 -->
## Analyzing data access patterns

Questions to ask about every dataset:

| Dimension | Values that change the answer |
| --- | --- |
| Read shape | Full scans and aggregations (analytics), point lookups or short range scans by key, complex relational queries with joins, full-text or document queries |
| Write shape | Bulk loads, high-throughput appends (time series, events), transactional updates of individual rows |
| Latency | Seconds acceptable (analytics), single-digit milliseconds (serving), sub-millisecond (cache) |
| Consistency and transactions | Eventually consistent acceptable, strong consistency, multi-row ACID transactions, global transactions |
| Structure | Relational schema, wide sparse columns, semi-structured documents, unstructured files |
| Scale | Gigabytes to a few terabytes in one database, petabytes, millions of operations per second |
| Geography | One region, multi-region availability, global writes |

Mapping patterns to services:

| Access pattern | Service |
| --- | --- |
| SQL analytics on large datasets, ad hoc queries, BI | BigQuery |
| Very high write and read throughput by row key, time series, IoT, ad tech, low latency at petabyte scale | Bigtable |
| Relational OLTP, global scale, strong consistency, horizontal scaling, 99.999 % availability in multi-region configurations | Spanner |
| Relational OLTP in a region with standard engines (MySQL, PostgreSQL, SQL Server), lift-and-shift | Cloud SQL |
| PostgreSQL-compatible OLTP with high performance and fast analytical queries on operational data (columnar engine) | AlloyDB |
| Documents for mobile and web apps, offline sync, real-time listeners, serverless | Firestore |
| Sub-millisecond cache, session store, leaderboards | Memorystore (for Valkey, for Redis Cluster, for Redis) |
| Files, images, video, backups, data lake raw zone, ML training data | Cloud Storage |
| Open table formats on Cloud Storage queried with fine-grained security from several engines | Lakehouse (BigLake tables, Apache Iceberg tables) |

**Bigtable row key design** follows the access pattern: only the row key is indexed and rows are sorted by it, so put the most-queried attribute first and avoid monotonically increasing keys (a timestamp first sends all writes to one node). Use field promotion (`device_id#reverse_timestamp`), salting or hashing for even distribution.

> **Exam trap.** Bigtable has no SQL joins, no secondary indexes and no multi-row transactions; it is the wrong answer for "ad hoc analytical queries" or "transfer between accounts". BigQuery is the wrong answer for "serve 10,000 single-row reads per second at 5 ms".

> **Exam trap.** A row key starting with a timestamp or a sequential ID creates hotspotting in Bigtable. Spanner has the same issue with monotonically increasing primary keys: use a UUID v4 or a bit-reversed sequence.

<!-- section: managed-services | objectives: 3.1.2 -->
## Choosing managed services

Discriminating details between services that look alike:

| Pair | How to decide |
| --- | --- |
| Spanner or Cloud SQL | Cloud SQL scales vertically and with read replicas in one primary region; Spanner scales writes horizontally and replicates synchronously across regions. Choose Spanner for global users, writes beyond one machine or a 99.999 % availability target |
| Cloud SQL or AlloyDB | Both are managed relational databases; AlloyDB is PostgreSQL only, with higher transactional throughput, read pools and a columnar engine for hybrid transactional and analytical work |
| Bigtable or BigQuery | Bigtable serves known keys with low latency; BigQuery scans and aggregates. Many architectures write to both, or export from Bigtable to BigQuery for analysis |
| Bigtable or Firestore | Bigtable for massive throughput and analytics-style time series (provisioned nodes); Firestore for application documents with queries on fields, transactions and client SDKs (serverless) |
| Memorystore or a database | Memorystore is an in-memory cache in front of a database, not the system of record |
| BigQuery native tables or Lakehouse tables | Native storage for the best BigQuery performance and features; BigLake tables when data must stay in open formats on Cloud Storage for Spark and other engines, with row-level and column-level security through a connection's service account |

Key configuration choices:

- **BigQuery**: dataset location (region or multi-region `US`/`EU`) is fixed at creation; compute on-demand or by edition reservations; partitioning and clustering are covered in the data warehouse chapter.
- **Bigtable**: clusters (one per zone) with nodes; SSD storage for low latency, HDD only for large (more than about 10 TB), latency-insensitive batch workloads; replication with additional clusters and app profiles (single-cluster routing for consistency, multi-cluster routing for availability).
- **Spanner**: regional, dual-region or multi-region instance configuration; capacity in processing units (1,000 = 1 node) or autoscaling.
- **Cloud SQL**: high availability (regional instance with a standby in another zone) for availability, read replicas for read scaling, cross-region replicas for disaster recovery.
- **Memorystore**: Memorystore for Memcached is deprecated (no new instances in new projects after February 1, 2027; shut down on January 31, 2029); choose Memorystore for Valkey or the Redis offerings.

```bash
gcloud bigtable instances create telemetry \
  --display-name="Telemetry" \
  --cluster-config=id=telemetry-c1,zone=europe-west1-b,nodes=3 \
  --cluster-storage-type=SSD
```

> **Exam tip.** "Lift and shift an existing MySQL application with minimal changes" is Cloud SQL. "Global inventory with strong consistency and unlimited write scale" is Spanner. "Analytics directly on operational PostgreSQL data without exporting" points to AlloyDB's columnar engine.

<!-- section: cost-performance | objectives: 3.1.3 -->
## Planning for storage costs and performance

**Cloud Storage classes** trade storage price against access cost:

| Class | Minimum storage duration | Retrieval fee | Typical access |
| --- | --- | --- | --- |
| Standard | None | None | Hot data, frequent reads |
| Nearline | 30 days | Yes | About once a month |
| Coldline | 90 days | Yes | About once a quarter |
| Archive | 365 days | Yes | Less than once a year, compliance archives |

All classes offer millisecond first-byte latency and the same durability. Deleting or rewriting an object before its minimum duration is billed as if it had stayed. **Autoclass** moves each object between classes based on its access, with no retrieval fees or early deletion charges, for buckets with unknown or mixed access patterns. Location also drives cost and performance: a regional bucket next to the compute is cheapest for processing; dual-region or multi-region adds availability.

**BigQuery storage**:

- **Active and long-term storage**: a table or partition not modified for 90 consecutive days is billed at the long-term rate (about half), with no performance difference. Partitioning keeps old partitions long-term while new ones are written.
- **Logical or physical (compressed) billing model**, chosen per dataset. Physical billing is usually cheaper for well-compressed data but also charges for time travel and fail-safe bytes.
- **Time travel** window configurable from 2 to 7 days (default 7), then a fail-safe period of 7 days for recovery by Google support.
- Query cost depends on bytes scanned (on-demand) or slots (editions): select only the needed columns, filter on partitioning columns, and cluster on frequent filters.

**Databases**: size Bigtable nodes and Spanner processing units for the throughput needed and enable autoscaling; choose Bigtable HDD only for cold, batch-read data; use committed use discounts for steady capacity; avoid storing large blobs in databases (keep them in Cloud Storage with a reference).

> **Exam trap.** Moving data read weekly to Archive to "save money" increases cost: retrieval fees and the 365-day minimum outweigh the lower storage price. Autoclass or Standard fits unpredictable access.

> **Exam trap.** Exporting old BigQuery data to Cloud Storage just to save storage cost is often unnecessary: unmodified partitions already drop to the long-term price automatically.

<!-- section: lifecycle | objectives: 3.1.4 -->
## Lifecycle management of data

Each service has its own expiry and retention controls:

| Service | Lifecycle controls |
| --- | --- |
| Cloud Storage | Object Lifecycle Management rules (`Delete`, `SetStorageClass`, `AbortIncompleteMultipartUpload`) with conditions such as `age`, `createdBefore`, `matchesStorageClass`, `matchesPrefix`, `numNewerVersions`, `isLive`, `daysSinceNoncurrentTime`; Object Versioning; soft delete (default 7 days); retention policies with Bucket Lock; object holds |
| BigQuery | Default table expiration on a dataset, table expiration, partition expiration (`partition_expiration_days`), time travel window |
| Bigtable | Garbage collection policies per column family: maximum age, maximum number of versions, or a union or intersection |
| Spanner | Time to live with a row deletion policy on a timestamp column |
| Firestore | TTL policies on a timestamp field |
| Pub/Sub | Subscription message retention (up to 7 days) and topic retention for replay |

```json
{
  "lifecycle": {
    "rule": [
      {"action": {"type": "SetStorageClass", "storageClass": "COLDLINE"},
       "condition": {"age": 90, "matchesStorageClass": ["STANDARD"]}},
      {"action": {"type": "Delete"},
       "condition": {"age": 2555}},
      {"action": {"type": "Delete"},
       "condition": {"isLive": false, "numNewerVersions": 3}}
    ]
  }
}
```

```bash
gcloud storage buckets update gs://example-archive --lifecycle-file=lifecycle.json

bq update --time_partitioning_expiration=34560000 example-data:logs.app_events
```

Compliance retention:

- A **retention policy** prevents deletion or overwrite of objects until they reach the retention period; **locking** it (Bucket Lock) makes it irreversible: it can no longer be reduced or removed, only increased. Use it for WORM requirements such as financial records.
- **Event-based and temporary holds** block deletion of specific objects, for example during litigation.
- Lifecycle rules do not delete objects protected by a retention policy or a hold before they are eligible.

> **Exam trap.** A lifecycle `Delete` rule does not stop a user from deleting data early, and an unlocked retention policy can be removed by an administrator; "nobody, including administrators, may delete records for seven years" requires a locked retention policy.

> **Exam tip.** In BigQuery, partition expiration removes old data automatically and per partition; deleting rows with a scheduled `DELETE` statement costs query processing and rewrites storage.

<!-- section: key-points -->
## Key points

- Decide by access pattern: BigQuery for analytics scans, Bigtable for low-latency key access at scale, Spanner for global strongly consistent OLTP, Cloud SQL or AlloyDB for regional relational OLTP, Firestore for app documents, Memorystore for caching, Cloud Storage for objects.
- Bigtable and Spanner keys must spread writes: no leading timestamp or sequential ID.
- Cloud Storage classes have minimum durations and retrieval fees; Autoclass for unknown access patterns.
- BigQuery long-term storage applies automatically after 90 days without modification; physical billing includes time travel and fail-safe bytes.
- Lifecycle: Object Lifecycle Management, BigQuery table and partition expiration, Bigtable garbage collection, Spanner and Firestore TTL.
- Locked retention policies (Bucket Lock) for WORM compliance.
