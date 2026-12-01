A Professional Cloud Developer picks the datastore that fits the data's shape, volume and access pattern, designs keys that scale, knows what replication means for what the application reads, grants temporary access to Cloud Storage objects without sharing credentials, and streams or loads data into BigQuery. Exam stems describe an application team's data and a constraint (strong consistency, single-digit millisecond latency, petabytes, no Google account for the client, exactly-once ingestion) and ask which product, key design or API meets it.

<!-- section: storage-selection | objectives: 1.3.1 -->
## Choosing a storage system by volume and performance

Start from the access pattern, then check volume and latency.

| Requirement in the stem | Product |
| --- | --- |
| Relational, MySQL, PostgreSQL or SQL Server compatibility, one region, moderate scale, minimal code change for an existing app | **Cloud SQL** |
| PostgreSQL-compatible, demanding transactional workload plus fast analytical queries on the same data | **AlloyDB for PostgreSQL** (columnar engine, read pools) |
| Relational with SQL and ACID transactions, horizontal scale beyond one machine, strong consistency, multi-region writes, up to 99.999 % availability | **Spanner** |
| Very high read/write throughput at low latency on key-addressed data: time series, IoT, ad tech, user events, HBase API | **Bigtable** |
| Serverless document database for web, mobile and microservices: hierarchical documents, real-time listeners, offline sync | **Firestore** |
| Analytics with SQL over terabytes to petabytes, ML on warehouse data | **BigQuery** |
| Sub-millisecond cache or session store | **Memorystore** (for Valkey, for Redis Cluster, for Redis) |
| Unstructured objects: images, videos, backups, exports, a data lake; objects up to 5 TiB | **Cloud Storage** |

How the products scale:

- **Cloud SQL** scales up (machine size) and out for reads only (read replicas). Writes go to one primary.
- **AlloyDB** has one primary instance for writes and read pool instances whose nodes are load-balanced for reads.
- **Spanner** scales by adding compute capacity (processing units, 1,000 = 1 node, or nodes); data is split by key range automatically.
- **Bigtable** throughput grows roughly linearly with the number of nodes in a cluster; each table has one index, the row key, so every access pattern must be served by a row key lookup or a row key range scan.
- **Firestore** is serverless, billed per document read, write and delete.
- **BigQuery** is columnar and optimized for scans and aggregations, not for many small single-row reads and updates.

> **Exam trap.** "Millions of sensor writes per second, read by device and time range" is Bigtable, not BigQuery (not a serving store) nor Cloud SQL (one write primary). "Ad hoc SQL over two years of those readings" is BigQuery.

<!-- section: schema-design | objectives: 1.3.2 -->
## Designing schemas for structured and unstructured databases

**Spanner.** Data is distributed by primary key range, so the key decides whether writes spread across servers.

- Never put a monotonically increasing or decreasing value (timestamp, sequential ID) first in the primary key of a high-write table: all inserts hit the end of the key space on one split (a hotspot). Reversing the sort order does not help.
- Hotspot-free keys: a **UUID version 4** (not version 1, which puts a timestamp in its high-order bits), a **bit-reversed sequence** for integer keys, a **hash-based shard ID** as the first key part, or **swapping key order** so a high-cardinality column (user ID) comes before the timestamp.
- **Interleaved tables** store child rows with their parent row (`Orders` under `Customers`), so reading a customer with its orders is local; the child key starts with the parent key, and `ON DELETE CASCADE` removes children with the parent.
- **Secondary indexes** are stored like tables, so an index on a monotonically increasing column has the same hotspot problem; interleave the index in the parent table or add a shard column. The `STORING` clause copies extra columns into the index so a query is answered from the index alone, without a join back to the base table.
- Use `DESC` on a timestamp key part when queries read the most recent rows first.

```text
CREATE TABLE Customers (
  CustomerId STRING(36) NOT NULL,
  Name STRING(MAX)
) PRIMARY KEY (CustomerId);

CREATE TABLE Orders (
  CustomerId STRING(36) NOT NULL,
  OrderId STRING(36) NOT NULL,
  CreatedAt TIMESTAMP NOT NULL,
  Total NUMERIC
) PRIMARY KEY (CustomerId, OrderId),
  INTERLEAVE IN PARENT Customers ON DELETE CASCADE;

CREATE INDEX OrdersByCreatedAt ON Orders(CustomerId, CreatedAt DESC) STORING (Total),
  INTERLEAVE IN Customers;
```

**AlloyDB and Cloud SQL.** Standard relational design applies: normalize, declare primary and foreign keys, and index the columns used in `WHERE` and `JOIN`. AlloyDB adds the **columnar engine**, which keeps selected columns in memory in columnar format to speed up analytical queries on transactional data without a separate warehouse; read pools absorb reporting reads.

**Bigtable.** Design starts from the queries, because the row key is the only index and rows are sorted lexicographically.

| Guideline | Detail |
| --- | --- |
| Row key size | 4 KB maximum; keep keys short |
| Key structure | Delimited segments, high-cardinality prefix first: `device#4711#20261130T0800` |
| Avoid | A timestamp or sequential ID at the start of the key (one node takes all writes); frequently updating one row instead of writing a row per reading |
| Recent-first reads | Reversed timestamp (maximum long value minus the timestamp), never as the first segment |
| Related rows together | Reverse domain names (`com.example.shop`), tenant ID prefix for multi-tenant tables |
| Cell and row size | No more than 10 MB per cell; keep a row under 100 MB (256 MB maximum) |
| Column families | Up to about 100 per table, short names |
| Secondary access patterns | A continuous materialized view with another row key: Google's documented way to build a secondary index, asynchronous and eventually consistent. Don't split similar data into many tables (1,000 tables per instance); use row key prefixes in one table |

**Firestore.** Data is documents (maps of fields, 1 MiB maximum) in collections; a document can hold subcollections. Model for the queries the app runs, and denormalize when a screen needs data from several entities.

- Single-field indexes are created automatically; queries filtering or ordering on several fields need **composite indexes**, now called **manual indexes** in the docs (single-field indexes are now **automatic indexes**); the error message links to create the missing one.
- Do not use monotonically increasing document IDs (`order1`, `order2`); let the client library generate IDs, which are scattered.
- Indexing a sequentially increasing field such as a timestamp caps the collection at 500 writes per second; add an **index exemption** for that field if you don't query on it. Exempt large strings and large arrays or maps you don't query.
- Frequent concurrent updates to one document cause contention: use a sharded counter.
- Paginate with **query cursors**, not offsets: skipped documents still add latency and are billed as reads.

> **Exam trap.** A Bigtable or Spanner key that starts with the event timestamp is always the wrong answer for a high write rate, even if "most queries are by time range". Put the entity ID first and the timestamp second.

<!-- section: consistency-replication | objectives: 1.3.3 -->
## Eventual and strong consistency in replicated datastores

| Product and setup | Replication | What the application reads |
| --- | --- | --- |
| Cloud SQL high availability | Synchronous: writes reach disks in two zones before the commit is reported | Strongly consistent; the standby serves no reads; failover takes about a minute |
| Cloud SQL read replicas (same or cross-region) | Asynchronous | Replicas can lag: a read just after a write may return old data; a replica must be promoted to take writes |
| AlloyDB primary instance (HA) | Active and standby nodes in two zones, automatic failover | Strongly consistent reads on the primary |
| AlloyDB read pools, cross-region secondary clusters | Replication lag exists (secondary clusters are fed asynchronously) | Read pool and secondary cluster reads may be slightly stale; a secondary cluster is read-only until it is promoted |
| Spanner (regional or multi-region) | Synchronous, Paxos-based, TrueTime timestamps | **External consistency**; strong reads by default, see every committed transaction |
| Bigtable with several clusters | Asynchronous, **eventually consistent** by default | Same-cluster reads see the writes; other clusters lag |
| Cloud Storage | Strong global consistency for object and bucket operations | See below |

**Spanner read options.** Strong reads are the default and recommended. When latency matters more than freshness, a **stale read** at a past timestamp can be served by the nearest replica without waiting: **exact staleness** (read at "now minus 15 seconds") or **bounded staleness** (no older than a maximum). The documentation calls 15 seconds a reasonable staleness value. Use a **read-only transaction** for several reads that need one consistent snapshot, and a read-write transaction when a write depends on what was read.

**Bigtable consistency** is set in the **app profile**:

| Need | App profile |
| --- | --- |
| Highest availability, nearest cluster, eventual consistency acceptable | Multi-cluster routing (any cluster) |
| Read-your-writes | Single-cluster routing (or multi-cluster within one region per cluster, until a failover) |
| Strong consistency for every reader | Single-cluster routing for all apps, other clusters used only for failover |
| Single-row transactions (read-modify-write, check-and-mutate) | Single-cluster routing with single-row transactions allowed in the profile |

After a failover, Bigtable falls back to eventual consistency.

**Cloud Storage.** Object read-after-write, read-after-metadata-update and read-after-delete, object listing and bucket listing are **strongly consistent** worldwide, so an app can list a bucket right after an upload. Two cases are not:

- **Access grants and revocations** are eventually consistent: usually about a minute, sometimes longer.
- **Cached public objects**: a publicly readable object served from a cache keeps its old version until its `Cache-Control` lifetime expires (up to 60 minutes when none is set). Set `Cache-Control: no-store` or a short max-age for content that changes.

> **Exam trap.** A user reads a stale profile right after saving it, and reads go to Cloud SQL read replicas: route read-after-write paths to the primary (or tolerate lag); adding replicas makes it worse, not better. The same symptom on Bigtable with multi-cluster routing is fixed with a single-cluster routing app profile.

<!-- section: signed-urls | objectives: 1.3.4 -->
## Granting temporary object access with signed URLs

A **signed URL** gives time-limited access to one object for one HTTP method. Anyone holding the URL can use it until it expires, with or without a Google account, so it fits downloads for customers and direct browser uploads that bypass the application servers.

- Version 4 signing; **maximum expiration 604,800 seconds (7 days)**. The URL also stops working if the signing key is rotated or deleted.
- Works only with the Cloud Storage **XML API** endpoint.
- The signing principal (normally a service account) must itself have permission for the request: for example `storage.objects.get` to download, `storage.objects.create` to upload.
- The URL is bound to the method (`GET`, `PUT`, `POST` for a resumable upload start, `DELETE`) and to any signed headers such as `Content-Type`: the client must send exactly those.

Signing without a key (recommended): code on Cloud Run, GKE or Compute Engine calls the IAM **signBlob** API with its attached service account. That service account needs `iam.serviceAccounts.signBlob`, granted by **Service Account Token Creator** (`roles/iam.serviceAccountTokenCreator`) on itself. With the CLI, impersonate the service account:

```bash
# Download link valid 30 minutes, signed by impersonating a service account
gcloud storage sign-url gs://example-invoices/2026/inv-0042.pdf \
  --duration=30m \
  --impersonate-service-account=signer@example-prod.iam.gserviceaccount.com

# Upload link: the client must PUT with the same Content-Type
gcloud storage sign-url gs://example-uploads/user-17/avatar.png \
  --http-verb=PUT --duration=15m \
  --headers=content-type=image/png \
  --impersonate-service-account=signer@example-prod.iam.gserviceaccount.com
```

`gcloud storage sign-url` defaults to 1 hour and allows at most 12 hours, or 7 days when signing with `--private-key-file` or an account activated with `gcloud auth activate-service-account`. Signing with a downloaded key works but is the least preferred option.

For large browser uploads, a **resumable upload** starts with a `POST` carrying `x-goog-resumable: start` and returns a session URI used for the following `PUT` requests; only the initial request needs signing.

| Requirement | Mechanism |
| --- | --- |
| Temporary access to one object for a user without a Google identity | Signed URL |
| Let a browser upload directly with a form, with conditions such as maximum size or content type | Signed **policy document** (HTML form `POST`) |
| Long-term access for a partner's workload | IAM role on the bucket for the partner's identity (Workload Identity Federation), not a URL |

> **Exam trap.** A signed URL request for 10 days fails: 7 days is the maximum. And distributing a service account key to the clients so they can download objects is never the answer; the server issues short-lived signed URLs instead.

<!-- section: bigquery-writes | objectives: 1.3.5 -->
## Writing data to BigQuery for analytics and AI/ML

| Situation | Method |
| --- | --- |
| Files in Cloud Storage (Avro, Parquet, ORC, CSV, JSON), periodic batch, lowest cost | **Load job** (`bq load` or `LOAD DATA`) |
| Scheduled, managed recurring loads from Cloud Storage or SaaS sources | **BigQuery Data Transfer Service** |
| Application streams rows continuously, low latency to query | **Storage Write API**, default stream |
| Streaming with exactly-once delivery | Storage Write API, **committed** stream with append **offsets** |
| Batch written by the application, all-or-nothing visibility | Storage Write API, **pending** stream, committed atomically |
| Messages already in Pub/Sub, no transformation | **Pub/Sub BigQuery subscription** (no code) |
| Transform, enrich or window a stream before loading | **Dataflow** (Apache Beam BigQuery I/O) |
| Replicate changes from an operational database | **Datastream** (change data capture) |
| Query data in place without loading | External or BigLake tables |

**Storage Write API** (gRPC) is the recommended streaming API: the default stream is at-least-once (retries can duplicate rows); committed streams with offsets are exactly-once because an append succeeds only at the expected offset; the buffered type is for the Beam connector only. New code should use it rather than the legacy `tabledata.insertAll` API.

```bash
bq --location=EU mk --dataset example-prod:analytics
bq load --source_format=PARQUET example-prod:analytics.orders \
  "gs://example-exports/orders/2026-11-30/*.parquet"
gcloud pubsub subscriptions create clicks-to-bq --topic=clicks \
  --bigquery-table=example-prod:analytics.clicks --use-table-schema
```

For the Pub/Sub BigQuery subscription, the Pub/Sub service agent needs write access to the table (BigQuery Data Editor), and messages that can't be written are sent to a dead-letter topic if one is configured.

For AI/ML workloads, write to tables partitioned on a date or timestamp column and clustered on common filter columns, so training queries and BigQuery ML read less data. Writers get BigQuery Data Editor on the dataset, not project-wide BigQuery Admin.

> **Exam trap.** Running one `INSERT` DML statement per event from the application is the wrong way to stream into BigQuery; use the Storage Write API or a Pub/Sub BigQuery subscription. And a requirement for "no duplicate rows after retries" rules out the default stream; it needs committed streams with offsets.

<!-- section: key-points -->
## Key points

- Cloud SQL or AlloyDB for regional relational apps, Spanner for scale-out strongly consistent relational data, Bigtable for high-throughput key access, Firestore for serverless documents, BigQuery for analytics, Cloud Storage for objects.
- Spanner and Bigtable keys: never a timestamp or sequential value first; UUIDv4, bit-reversed sequences, shard prefixes or entity ID first. Spanner interleaving co-locates children; `STORING` avoids base-table lookups.
- Bigtable: one index (row key), 4 KB key, 10 MB per cell; app profile routing decides eventual, read-your-writes or strong consistency.
- Firestore: 1 MiB documents, composite (manual) indexes for multi-field queries, exemptions for sequential fields, cursors not offsets.
- Cloud SQL HA is synchronous, read replicas asynchronous; Spanner is externally consistent with optional stale reads; Cloud Storage object operations are strongly consistent, access changes and cached public objects are not.
- Signed URLs: up to 7 days, XML API, bound to method and headers, signed keylessly with signBlob (Service Account Token Creator).
- BigQuery: load jobs for files, Storage Write API for streaming (default stream at-least-once, committed with offsets exactly-once, pending for atomic batches), Pub/Sub BigQuery subscriptions with no code.
