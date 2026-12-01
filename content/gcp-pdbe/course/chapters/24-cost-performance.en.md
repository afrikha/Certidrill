Performance and cost are two sides of one sizing decision: too small and queries queue, too large and the bill pays for idle vCPUs. The exam asks how each database scales (up or out, manually or automatically, with or without downtime), which replication strategy serves reads, regions or isolation, how to cut the bill without breaking an objective, and how to make queries cheaper before buying more capacity.

<!-- section: scale-up-out | objectives: 2.4.1 -->
## Scaling up and scaling out

| Product | Scale up (bigger) | Scale out (more) | Write scaling |
| --- | --- | --- | --- |
| Cloud SQL | Change machine type: several minutes offline on Enterprise; Enterprise Plus scales vCPUs up with near-zero downtime; storage increases online | Read replicas (asynchronous, own endpoints) or **read pools** (Enterprise Plus, 1–20 nodes behind one read endpoint) | One primary: scale up, or shard in the application |
| AlloyDB | Change the primary's machine type (vertical only for the primary) | Read pool instances: 1–20 nodes per pool, at most 20 read pool nodes per cluster, no downtime to add nodes | One primary |
| Spanner | Not applicable | Add nodes or processing units: 1 node = 1,000 PU; below 1,000 PU in steps of 100 | Scales with nodes: data is split and spread automatically |
| Bigtable | Not applicable | Add nodes per cluster; add clusters for replication | Scales linearly with nodes if row keys spread the load |
| Firestore | Serverless | Automatic | Automatic, if keys and indexes avoid hotspots |
| Memorystore (Valkey, Redis Cluster) | Not the usual path | Add shards; add replicas for reads | Scales with shards |

How to choose:

| Signal in the stem | Answer |
| --- | --- |
| Read-heavy reporting slows the transactional primary | Scale out reads: read replica or read pool (Cloud SQL), read pool (AlloyDB), Data Boost (Spanner, Bigtable) |
| Writes saturate the largest Cloud SQL machine, global growth expected | Move to Spanner (horizontal write scaling) rather than sharding by hand |
| CPU and memory saturated by a mixed workload, one region, moderate growth | Scale up first: simplest, no application change |
| Analytical scans on PostgreSQL data | AlloyDB columnar engine (on the primary or a read pool) before more vCPUs |
| Frequent reads of the same data | A cache: Memorystore in front of the database, or Cloud SQL Enterprise Plus data cache |

> **Exam trap.** Read replicas and read pools don't add write capacity, and an application must send its reads to them explicitly. A read pool serves any healthy node regardless of lag, so a session can read slightly older data; code that must read its own writes keeps using the primary.

<!-- section: workload-scaling | objectives: 2.4.2 -->
## Scaling for current and upcoming workload

**Automatic scaling**

| Product | Mechanism | Settings to know |
| --- | --- | --- |
| Spanner | **Managed autoscaler** (Enterprise and Enterprise Plus; Standard edition has only the open-source Autoscaler) | Min at least 1 node (1,000 PU) and max (max at most 10× min), high-priority CPU target 10–90 %, total CPU target, storage target 10–99 %; scales up fast, down slowly; option to disable downscaling; asymmetric autoscaling for read-only replicas |
| Bigtable | Autoscaling per cluster | Min and max nodes (max at most 10× min), CPU target 10–80 %, storage target (default 50 %: 2.5 TB per SSD node, 8 TB per HDD node); configure each cluster |
| Cloud SQL | **Read pool autoscaling** (Enterprise Plus) | Average CPU target 0.1–0.9 and/or average connections, min and max nodes, default cooldown 600 seconds, scale-in can be disabled |
| Cloud SQL | Automatic storage increase | Grows the disk before it fills; increases are permanent: reducing capacity needs a manual **storage shrink** (all editions, downtime and restart; not on shared-core instances, read pools or cascading replicas, not through Terraform) |
| AlloyDB | Read pool autoscaling on CPU, connections or a schedule | Preview at the time of writing: not a valid answer on the exam |

**Planned events.** For a known peak (a sale, a launch, a month-end batch), scale **before** the event: raise the Spanner autoscaler minimum or the Bigtable minimum nodes, add read pool nodes, resize the Cloud SQL machine during a quiet window, and check quotas first. Spanner capacity changes usually take a few minutes but can take up to an hour, and Bigtable performance can take up to 20 minutes under load to improve after adding nodes; when scaling Bigtable down manually, remove no more than 10 % of the nodes in 10 minutes. Scheduled changes can be automated with Cloud Scheduler calling the API.

```bash
# Spanner: managed autoscaling between 2 and 10 nodes, 65 % high-priority CPU target
gcloud spanner instances update orders-spanner \
  --autoscaling-min-nodes=2 --autoscaling-max-nodes=10 \
  --autoscaling-high-priority-cpu-target=65 --autoscaling-storage-target=95

# Bigtable: autoscaling on one cluster
gcloud bigtable clusters update orders-c1 --instance=orders-bt \
  --autoscaling-min-nodes=3 --autoscaling-max-nodes=30 --autoscaling-cpu-target=60

# AlloyDB: add read pool nodes ahead of a peak
gcloud alloydb instances update reporting-pool --cluster=orders --region=europe-west1 --read-pool-node-count=6
```

Sizing limits that block scaling down: Spanner keeps at least 1 node per 10 TiB of storage (1,024 GiB per 100 PU below 1 node); Bigtable nodes are limited by storage per node (SSD 5 TB, HDD 16 TB).

> **Exam tip.** Autoscaling reacts to load; it doesn't anticipate it, and it can't exceed the maximum you set or the project quota. For a predictable spike, raise the minimum ahead of time.

<!-- section: replication-strategies | objectives: 2.4.3 -->
## Replication strategies

| Goal | Cloud SQL | AlloyDB | Spanner | Bigtable |
| --- | --- | --- | --- | --- |
| Zonal failure, no data loss | High availability: synchronous standby in another zone, automatic failover; the standby serves no reads | Primary instance with standby in another zone | Built in: every configuration has replicas in several zones | Second cluster in another zone with multi-cluster routing |
| Read scaling in the region | Read replicas (up to 10 per primary), read pools | Read pool instances | Read-only replicas (Enterprise) | Additional clusters |
| Region failure (DR) | Cross-region read replica, promoted manually; Enterprise Plus advanced DR with a DR replica, switchover and a write endpoint | Cross-region secondary cluster, promoted | Dual-region or multi-region configuration (Enterprise Plus): synchronous, RPO 0 | Clusters in up to 8 regions, eventual consistency |
| Reads close to distant users | Cross-region replicas | Secondary clusters | Read-only replicas in the users' regions | Clusters near users with routing to the nearest |
| Feed another system | External replica (logical replication), Datastream | Datastream | Change streams | Change streams |

Cloud SQL replication is **asynchronous** except the HA standby. Replicas can cascade (up to 4 levels including the primary), and they count toward the instance quota. Only a DR replica can fail over; promoting a read replica makes it an independent primary and breaks replication.

Bigtable routing decides consistency: **single-cluster routing** gives read-your-writes (and strong consistency when the other clusters are used only for failover) and allows single-row transactions; **multi-cluster routing** sends each request to the nearest available cluster, fails over automatically, and gives eventual consistency, with single-row transactions not allowed. Conflicting writes to the same cell resolve as last write wins.

> **Exam trap.** A Cloud SQL read replica in another zone is not high availability: it has no automatic failover and asynchronous data. "Survive a zone outage with no data loss and automatic failover" is the HA configuration; "survive a region outage" adds a cross-region replica or DR replica.

<!-- section: cost-optimization | objectives: 2.4.4 -->
## Continuously optimizing cost

| Lever | Detail |
| --- | --- |
| Rightsize | Cloud SQL idle, overprovisioned and underprovisioned recommenders; Spanner and Bigtable CPU against the recommended maximums |
| Commit | Committed use discounts: Cloud SQL 25 % (1 year) and 52 % (3 years) on vCPU and memory in a region, not storage, backups, IPs, network or licenses; Spanner 20 % and 40 % on compute only; Bigtable 20 % and 40 %. Commitments can't be canceled |
| Choose the edition | Cloud SQL Enterprise when the 99.99 % SLA, sub-second maintenance and Enterprise Plus features aren't needed; Spanner Standard edition for a regional database without managed autoscaler or Enterprise features |
| Pay for HA only where needed | HA doubles the instance's compute; development and test instances rarely need it |
| Stop idle instances | Stopping a Cloud SQL instance stops compute charges; storage and IP addresses are still billed |
| Storage | Cloud SQL automatic increases never shrink by themselves: set an auto-increase limit (a storage shrink costs downtime); Bigtable HDD for large, latency-tolerant data; Spanner tiered storage (Bigtable tiered storage is Preview) |
| Isolate analytics cheaply | Data Boost bills only the serverless processing used, instead of permanently overprovisioned nodes |
| Backups and logs | Shorter retention, delete old on-demand backups, avoid unnecessary Data Access logs and pgAudit `all` |
| Network | Keep clients and replicas in the same region unless DR requires otherwise: cross-region replication and backup copies incur transfer charges |

Continuous means measured: export billing to BigQuery, label instances by application and environment, set budgets with alerts, and review recommenders and Database Center regularly.

> **Exam trap.** Committed use discounts reward stable baseline usage. For a workload that runs a few hours a day or is about to be migrated, a commitment wastes money: rightsize or stop the instance instead.

<!-- section: query-optimization | objectives: 2.4.5 -->
## Optimizing queries for cost and performance

The cheapest capacity is the one a better query doesn't need.

| Product | Techniques |
| --- | --- |
| Cloud SQL and AlloyDB | Read the plan (`EXPLAIN ANALYZE`); add the index the index advisor recommends; select only needed columns; avoid functions on indexed columns in `WHERE`; batch writes; keep transactions short; vacuum and analyze (PostgreSQL); connection pooling instead of one connection per request |
| AlloyDB | Columnar engine for scans and aggregations (30 % of memory by default; every column of the query fragment must be in the column store); auto-columnarization picks the columns |
| Spanner | Secondary indexes with `STORING` to avoid back joins; `FORCE_INDEX` hint when the optimizer chooses badly; interleaved tables to co-locate parent and child rows; query parameters to reuse plans; read-only or stale reads for reporting; Partitioned DML for bulk updates; primary keys that don't increase monotonically |
| Bigtable | Row key designed for the main read pattern (prefix scans); read filters to return only needed cells; avoid large rows; short scans instead of full-table scans |
| Firestore | Composite indexes for the queries you run; index exemptions for large or unused fields (fewer index writes); avoid sequential document IDs |
| Federation | BigQuery federated queries on Cloud SQL, AlloyDB or Spanner push work to the database; for Spanner use Data Boost so they don't consume the instance |

```text
CREATE INDEX OrdersByCustomer ON Orders(CustomerId, OrderDate DESC) STORING (TotalAmount, Status);

SELECT OrderId, TotalAmount
FROM Orders@{FORCE_INDEX=OrdersByCustomer}
WHERE CustomerId = @customerId AND OrderDate >= @since;
```

> **Exam tip.** Order of operations in performance questions: measure (Query Insights, statistics tables), fix the query or the index, isolate competing workloads (replicas, read pools, Data Boost), and only then add capacity.

<!-- section: key-points -->
## Key points

- Cloud SQL and AlloyDB scale writes up (machine type) and reads out (replicas, read pools); Spanner and Bigtable scale out by nodes; Enterprise Plus scales Cloud SQL vCPUs up with near-zero downtime.
- Spanner managed autoscaler (Enterprise editions) and Bigtable autoscaling use min, max (at most 10× min) and CPU and storage targets; Cloud SQL read pools autoscale on CPU or connections; raise minimums before a known peak.
- Cloud SQL automatic storage increases are permanent; shrinking is a separate manual operation with downtime. Spanner needs 1 node per 10 TiB.
- Replication: HA for zones (synchronous), cross-region replicas, secondary clusters or Spanner multi-region for regions; Bigtable single-cluster routing for consistency, multi-cluster routing for availability.
- Cost: recommenders, committed use discounts on stable compute, the right edition, HA only where needed, stop idle instances, Data Boost for analytics, retention of backups and logs.
- Optimize queries before buying capacity: indexes, plans, `STORING`, interleaving, row key design, columnar engine.
