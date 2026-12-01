Designing a database on Google Cloud starts with two questions that the exam asks in many forms: how big must it be, and what must it survive? Sizing turns the metrics of the current system into a machine type, a number of nodes or processing units and a storage configuration, with headroom for growth. Availability turns RPO, RTO and the failure you must survive (a zone, a region) into a deployment: zonal, regional or multi-regional. This chapter covers both, then the maintenance settings that decide when planned downtime happens.

<!-- section: sizing-from-metrics | objectives: 1.1.1 -->
## Sizing from current workload metrics

Size from measurements, not from the current server's specification: an on-premises server is often oversized or undersized. Collect at least two weeks that include the business peaks (month-end, campaigns), then size for the peak plus growth over the planning horizon.

| Metric to collect | What it sizes |
| --- | --- |
| CPU utilization at peak, number of cores in use | vCPUs (Cloud SQL, AlloyDB), nodes or processing units (Spanner, Bigtable) |
| Working set (hot data and indexes), buffer cache hit ratio | Memory: the working set should fit in RAM |
| Read and write IOPS, throughput in MiB/s, latency | Storage type and size (Cloud SQL SSD scales with size; Hyperdisk is provisioned) |
| Data size and monthly growth | Storage capacity; Spanner and Bigtable storage per node |
| Peak concurrent connections | Machine size (`max_connections` depends on memory), connection pooling |
| Read/write ratio, reporting queries | Read replicas, read pools, columnar engine, Data Boost |
| Transactions or rows per second | Spanner processing units, Bigtable nodes |

The unit you size depends on the product:

| Product | Sizing unit | Rules that matter for the exam |
| --- | --- | --- |
| Cloud SQL | Machine type (vCPUs and memory) + storage | One primary takes all writes: write capacity scales vertically only. Enterprise up to 96 vCPUs and 640 GB RAM; Enterprise Plus up to 192 vCPUs and 1,512 GB RAM (C4D). Storage up to 64 TB |
| AlloyDB | Machine type of the primary and of each read pool node | Storage is separate, grows automatically and is billed for what you use; read pool instances hold up to 20 nodes |
| Spanner | Nodes or processing units (1 node = 1,000 PU; below 1,000 PU, multiples of 100) | 10 TiB of storage per node (1,024 GiB per 100 PU). Keep high-priority CPU under 65 % (regional) or 45 % per region (multi-region) |
| Bigtable | Nodes per cluster | SSD node: up to about 17,000 reads or 14,000 writes per second (1 KB rows). Storage hard limit per node: 5 TB SSD, 16 TB HDD. CPU at most 60 % for latency-sensitive work, 90 % for throughput |
| Memorystore for Valkey | Shards and node type, 0 to 5 replicas per shard | The whole keyspace must fit in the provisioned shards |

Example: a PostgreSQL database of 3 TB grows 100 GB per month, peaks at 70 % of 16 cores and has a 90 GB working set. For three years, plan about 6.6 TB of storage, at least 16 vCPUs with headroom (a 32-vCPU machine keeps the peak near 35 %) and 128 GB or more of RAM so the working set stays in memory.

> **Exam tip.** When the stem gives growth figures, check where each option will be at the end of the horizon. An option that fits today but needs a second writable primary next year (writes beyond one machine, storage beyond 64 TB) points to Spanner, or to sharding the application, not to a larger Cloud SQL tier.

<!-- section: configuration-tradeoffs | objectives: 1.1.2 -->
## Performance and cost tradeoffs of configurations

**Cloud SQL editions** are the first tradeoff. The edition is a setting of the instance and can be upgraded.

| | Enterprise | Enterprise Plus |
| --- | --- | --- |
| SLA | 99.95 % (maintenance excluded) | 99.99 % (maintenance included) |
| Planned maintenance downtime | About 5 to 10 minutes per instance, connectivity lost for less than 60 seconds on average (the PostgreSQL pages say less than 30 seconds) | Under 1 second |
| Machine series | Shared core, dedicated core, N4 | N2, C4A (Arm), C4, C4D |
| Data cache (local SSD for hot pages) | No | Yes, up to 4x read performance |
| Point-in-time recovery log retention | Up to 7 days | Up to 35 days |
| Exclusive features | None | Read pools, advanced disaster recovery, Managed Connection Pooling, optimized writes, enhanced Query Insights (30 days) |

Shared-core machine types (`db-f1-micro`, `db-g1-small`) have no SLA and suit only development and tests.

**Storage types** in Cloud SQL are chosen at creation and can't be changed afterwards:

| Storage | Performance model | Choose it for |
| --- | --- | --- |
| SSD | IOPS and throughput set by machine type and disk size, not configurable | Default for latency-sensitive OLTP |
| HDD | Much lower read IOPS; Enterprise edition, shared and dedicated core only | Large (over 10 TB), cost-sensitive, batch or archival data; never real-time dashboards |
| Hyperdisk Balanced | IOPS and throughput provisioned independently of capacity (changes once every 4 hours) | N4, C4, C4A, C4D series; pay for performance without buying capacity |

Other tradeoffs the exam uses:

- **Bigtable SSD versus HDD**: SSD is the recommended default; HDD gives about 500 reads per second per node and only suits large, rarely read batch or archive data. The storage type is chosen at creation and can't be changed: moving to the other type means a new instance and a data copy.
- **Spanner editions**: Standard (regional only), Enterprise (adds managed autoscaler, vector and full-text search, graph, columnar engine, tiered storage, incremental backups), Enterprise Plus (adds dual-region and multi-region configurations and geo-partitioning). Changing edition takes about 10 minutes with no downtime.
- **Committed use discounts** lower the cost of a steady baseline (chapter 13); bursts stay on demand.

> **Exam trap.** A slow Cloud SQL instance on SSD with low CPU and high disk wait is limited by IOPS. On SSD, the fix is to **increase the disk size** (IOPS scale with capacity) or move to Hyperdisk-based series where IOPS are provisioned; a bigger machine type alone doesn't raise disk performance.

<!-- section: compute-storage-sizing | objectives: 1.1.3 -->
## Sizing compute and storage for performance

Compute:

- Memory first for OLTP: when the working set doesn't fit in RAM, reads go to disk and latency rises. Enterprise Plus data cache adds a local SSD layer for pages that don't fit in memory.
- Vertical scaling in Cloud SQL Enterprise takes the instance offline for several minutes; Enterprise Plus scales vCPUs with near-zero downtime.
- Read-heavy workloads scale out with read replicas (asynchronous, each with its own IP), Cloud SQL read pools (Enterprise Plus, 1 to 20 nodes behind one read endpoint, autoscaling) or AlloyDB read pool instances.
- Spanner and Bigtable scale horizontally and online. Spanner's managed autoscaler (Enterprise edition and above) and Bigtable autoscaling adjust capacity to a CPU target and a storage target.

Storage:

- **Automatic storage increase** is on by default in Cloud SQL: the instance checks free space every 30 seconds and adds space below a threshold, without downtime. Set an **automatic storage increase limit** to cap cost. Increases are permanent; reducing capacity requires a separate storage shrink operation that restarts the instance.
- A read replica must have at least the primary's storage capacity.
- AlloyDB, Spanner, Bigtable and Firestore storage grows with the data; you size compute only, but Spanner and Bigtable impose storage per node, which can force more nodes than CPU needs.

```bash
# Cloud SQL Enterprise Plus, regional (HA), SSD, with a cap on automatic growth
gcloud sql instances create orders-db \
  --database-version=POSTGRES_16 --edition=ENTERPRISE_PLUS \
  --tier=db-perf-optimized-N-8 --region=europe-west1 \
  --availability-type=REGIONAL --storage-type=SSD --storage-size=500 \
  --storage-auto-increase --storage-auto-increase-limit=2000

# Bigtable: autoscaling between 3 and 30 nodes, CPU target 60 %, storage target 2,560 GiB per node
gcloud bigtable clusters update telemetry-c1 --instance=telemetry \
  --autoscaling-min-nodes=3 --autoscaling-max-nodes=30 \
  --autoscaling-cpu-target=60 --autoscaling-storage-target=2560
```

> **Exam trap.** Bigtable and Spanner throughput comes from spreading load over nodes. Adding nodes doesn't help if the row key or primary key is monotonically increasing (timestamps, sequences): all writes hit one tablet or split. Fix the key design (field promotion, hashing, bit-reversed sequences in Spanner) before adding capacity.

<!-- section: deployment-strategies | objectives: 1.2.1 -->
## Zonal, regional and multi-regional deployments

| Product | Zonal | Regional | Multi-regional |
| --- | --- | --- | --- |
| Cloud SQL | Single-zone instance, no failover (dev and test) | HA instance: primary and standby in two zones, synchronous replication, automatic failover | Cross-region read replica, promoted manually; Enterprise Plus advanced DR |
| AlloyDB | Basic instance (single node, non-production, no SLA) | HA primary: active and standby nodes in two zones, 99.99 % SLA | Secondary cluster in another region, asynchronous, promoted manually |
| Spanner | No zonal option | Regional configuration, three zones, 99.99 % | Dual-region or multi-region (Enterprise Plus), 99.999 % |
| Bigtable | One cluster, 99.9 % | Clusters in several zones of a region, multi-cluster routing, 99.99 % | Clusters in 3 or more regions, multi-cluster routing, 99.999 % |
| Firestore | No zonal option | Regional location, 99.99 % | Multi-region location, 99.999 % |
| Memorystore | Redis Basic tier or Valkey single-zone, no replica | Replicas in other zones with automatic failover | Cross-region secondary instances |

**Cloud SQL HA** writes every transaction synchronously to disks in two zones, so a zonal failure loses no committed data (RPO zero). Failover is triggered by missed heartbeats and takes about 60 seconds; the instance keeps the same IP address, so the application only reconnects. The standby doesn't serve reads, and an HA instance costs twice a standalone one. Test it with `gcloud sql instances failover orders-db`.

**Cross-region protection** is asynchronous for Cloud SQL and AlloyDB: RPO is the replication lag, not zero.

- Legacy Cloud SQL DR: promote the cross-region replica (`gcloud sql instances promote-replica`), repoint clients, then rebuild HA and a new replica. The old primary is out of the topology.
- **Advanced DR** (Enterprise Plus): you designate a DR replica. **Replica failover** promotes it during a regional outage and the old primary rejoins as a replica; **switchover** is the planned, zero-data-loss swap used to return home and to run DR drills. An optional write endpoint (a DNS name managed through Cloud DNS) follows the primary.
- AlloyDB: secondary clusters are promoted manually; AlloyDB cross-region failover and write endpoints are Preview in November 2026.

**Spanner multi-region** keeps read-write replicas in two regions and a witness in a third: writes commit synchronously across regions (RPO zero, regional failure tolerated automatically) at the price of higher write latency and cost. Dual-region configurations keep both regions in one country for residency.

**Bigtable replication** is eventually consistent. App profiles choose routing: **multi-cluster routing** sends requests to the nearest available cluster and fails over automatically; **single-cluster routing** pins traffic to one cluster for read-your-writes consistency and single-row transactions, with manual failover.

> **Exam trap.** A read replica is not an HA solution: read replicas never fail over automatically. "Survive a zone failure automatically" is HA; "survive a region failure" needs a cross-region replica (Cloud SQL, AlloyDB) or a multi-region configuration (Spanner, Bigtable, Firestore). Only Spanner multi-region gives zero RPO and automatic failover across regions for relational data.

<!-- section: maintenance-windows | objectives: 1.2.2 -->
## Maintenance windows and notifications

Cloud SQL and AlloyDB apply updates during maintenance; Spanner, Bigtable and Firestore are updated without maintenance windows or planned downtime.

| Setting (Cloud SQL) | Behaviour |
| --- | --- |
| Maintenance window | Day and hour, one hour long. Without one, maintenance can happen on weekday nights (10 PM to 6 AM) or weekends, local time |
| Maintenance timing | Any, Week 1 (7–14 days after notification), Week 2 (15–21 days), Week 5 (35–42 days): put test instances on an earlier week than production |
| Deny maintenance period | 1 to 90 days, can recur yearly; overrides the window and applies to read replicas; not available if the maintenance version is more than 12 months old |
| Advance notifications | Off by default: opt in (requires a window); email at least one week before, one per instance |
| Reschedule | At least 24 hours ahead: apply now, next available window, or a specific time (up to 28 days later for Week 1 or 2) |
| Self-service maintenance | Apply the latest maintenance version yourself, primary and replicas in one request |

Read replicas are updated before their primary. Expected connectivity loss is under 60 seconds on average for Enterprise and under 1 second for Enterprise Plus. With gcloud, maintenance timing is set with `--maintenance-release-channel`: `preview` is Week 1, `production` is Week 2 and `week5` is Week 5. AlloyDB uses a one-hour window (none is set by default), opt-in email notifications for events scheduled at least a week ahead, and deny periods; maintenance causes no downtime on read pools and under a second on the primary.

```bash
gcloud sql instances patch orders-db \
  --maintenance-window-day=SUN --maintenance-window-hour=2

gcloud sql instances patch orders-db \
  --deny-maintenance-period-start-date=2026-11-20 \
  --deny-maintenance-period-end-date=2027-01-05 \
  --deny-maintenance-period-time=00:00:00
```

Applications must still tolerate the short disconnection: retries with exponential backoff, short transactions and a connection pool.

> **Exam trap.** "No maintenance during the end-of-year sales freeze" is a **deny maintenance period**, not a maintenance window (which only chooses the hour) and not skipping the update. "Maintenance must cause less than a second of downtime" is Enterprise Plus edition, not a better window.

<!-- section: key-points -->
## Key points

- Size from two weeks of peak metrics: CPU, working set, IOPS, connections, data size and growth. Cloud SQL and AlloyDB scale writes vertically; Spanner (1,000 PU per node, 10 TiB per node) and Bigtable (5 TB SSD per node) scale out.
- Cloud SQL Enterprise Plus: 99.99 % SLA including maintenance, under 1 second maintenance downtime, data cache, 35 days of PITR logs, read pools, advanced DR, Managed Connection Pooling.
- Cloud SQL storage type is fixed at creation; SSD performance grows with disk size; Hyperdisk Balanced provisions IOPS and throughput; automatic increases are permanent, cap them with a limit.
- HA = same region, synchronous, automatic failover in about 60 seconds, same IP, double cost. Read replicas = asynchronous, no automatic failover. Cross-region replicas = DR with non-zero RPO.
- Spanner multi-region and dual-region (Enterprise Plus) and Bigtable with 3+ regions reach 99.999 %.
- Maintenance window chooses the hour; maintenance timing chooses the week; deny periods block up to 90 days; notifications are opt-in.
