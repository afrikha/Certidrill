The Professional Cloud Database Engineer exam checks that you can design, operate, migrate and deploy databases on Google Cloud. Questions rarely ask what a product is: they describe a workload (engine, size, growth, RPO and RTO, regions, compliance, budget) and offer several configurations that would all run. The right one meets the requirement stated in the stem with the least cost, downtime or operational effort. This chapter explains the format, a reading method, the product names in use in November 2026 and the pairs of options the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice (one answer) and multiple select ("Choose two.") |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD; online proctored or at a Pearson VUE test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years; renewal through a renewal learning path on Google Skills, completed during the last year of validity |
| Prerequisites | None; 5+ years of database and IT experience, including 2 years hands-on with Google Cloud database solutions, recommended |

The four sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Design innovative, scalable, and highly available cloud database solutions | about 32 % | 11 to 13 |
| 2. Manage a solution that can span multiple database technologies | about 25 % | 21 to 25 |
| 3. Migrate data solutions | about 23 % | 31 |
| 4. Deploy scalable and highly available databases in Google Cloud | about 20 % | 41 |

The exam guide names almost no product: it lists skills such as "evaluate tradeoffs between multi-regional, regional, and zonal database deployment strategies". The products behind those skills are Cloud SQL (MySQL, PostgreSQL, SQL Server), AlloyDB for PostgreSQL, Spanner, Bigtable, Firestore, Memorystore, BigQuery as a federation target, Database Migration Service, Datastream and Oracle Database@Google Cloud.

Multiple choice questions have four options. Multiple select questions end with "Choose two." and offer five options. Google doesn't publish partial credit, so Certidrill scores them all or nothing. There are no labs and no drag and drop.

> **Exam tip.** Two hours for up to 60 questions gives two minutes each. Most stems are short, so the time goes into comparing two options that both work. Answer every question on the first pass, flag the doubtful ones and keep 15 minutes to return to them: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes an organization in two to five sentences, its current database, a constraint and a goal, then asks "What should you do?". Read it in this order:

1. Read the last sentence and its qualifier first: least operational overhead, minimize cost, minimize downtime, without changing the application, Google-recommended practice.
2. Note the numbers that decide the product: data size and growth, read and write rates, RPO and RTO, the number of regions, the acceptable maintenance downtime.
3. Note the engine and the dependencies: MySQL, PostgreSQL, SQL Server or Oracle; extensions, stored procedures, licenses.
4. Eliminate each option that breaks a constraint, then apply the qualifier to the survivors.

| Words in the stem | What they usually select |
| --- | --- |
| "zonal outage", "automatic failover within the region" | Cloud SQL high availability (regional instance), AlloyDB HA primary, Spanner regional |
| "regional outage", "disaster recovery in another region" | Cross-region replica (Cloud SQL, AlloyDB secondary cluster), Spanner dual-region or multi-region, Bigtable multi-cluster replication |
| "RPO of zero across regions", "global writes", "99.999 %" | Spanner multi-region (Enterprise Plus edition) |
| "scale reads", "reporting queries slow down the primary" | Read replicas, Cloud SQL read pools, AlloyDB read pool instances |
| "planned maintenance must cause under a second of downtime" | Cloud SQL Enterprise Plus, AlloyDB, or Spanner (no maintenance downtime) |
| "thousands of short-lived connections", "serverless clients" | Managed Connection Pooling, Cloud SQL connectors |
| "no public IP", "private connectivity from several VPC networks" | Private Service Connect |
| "customer-managed keys" | CMEK with Cloud KMS, chosen at creation |
| "time series", "IoT", "millions of writes per second, single-row lookups" | Bigtable |
| "least privilege" | A predefined role on the narrowest resource, never a basic role |

> **Exam trap.** Several options often meet the functional need. A self-managed database on Compute Engine can do almost anything, but it loses to a managed service as soon as the stem says "minimize operational overhead". Conversely, a managed service loses when the stem requires something it can't do (OS access, an unsupported engine version or extension, Oracle RAC).

<!-- section: product-names -->
## Product names and stages in November 2026

Older study material uses names that have changed. The exam guide and Certidrill use the current ones:

| Older name | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform; Vector Search keeps its name |
| Cloud Functions | Cloud Run functions |
| Cloud Composer | Managed Service for Apache Airflow |
| Log Analytics | Observability Analytics |
| Dataplex Universal Catalog | Knowledge Catalog |
| Memorystore for Memcached | Deprecated: no new projects after February 1, 2027, shutdown January 31, 2029; use Memorystore for Valkey |
| Bare Metal Solution | Moving to an allowlist-only model; Oracle Database@Google Cloud is the recommended path for Oracle |

A feature in **Preview** is never the correct answer in Certidrill questions. In November 2026 this includes AlloyDB cross-region failover and write endpoints, AlloyDB AI natural language, Gemini Cloud Assist investigations and Spanner instance-partition autoscaling.

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Cloud SQL high availability | Read replica | HA: synchronous standby in another zone, automatic failover, no reads from the standby. Replica: asynchronous copy for reads, no automatic failover |
| Read replica in the same region | Cross-region replica | Same region scales reads; another region protects against a regional outage and must be promoted |
| Cloud SQL | AlloyDB | Both are managed relational databases with vertical scaling for writes. AlloyDB is PostgreSQL only, with disaggregated storage that grows automatically, a columnar engine, read pools and AI features |
| Cloud SQL or AlloyDB | Spanner | One writable primary in one region; versus horizontally scalable relational database with strong consistency across regions |
| Spanner | Bigtable | Relational, SQL, multi-row ACID transactions; versus wide-column NoSQL, single-row atomicity, very high throughput, key-based access |
| Bigtable | BigQuery | Low-latency operational reads and writes by row key; versus analytical SQL over large datasets |
| Private services access | Private Service Connect | VPC Network Peering to one VPC network with an allocated range; versus an endpoint you place in any consumer VPC network, across projects and organizations |
| Backup | Export | Backup restores a whole instance and enables point-in-time recovery; export writes a logical dump (SQL or CSV) to Cloud Storage, portable to other engines and versions |
| Automatic storage increase | Storage shrink | Automatic increases are permanent; reducing Cloud SQL storage is a separate manual operation that restarts the instance |
| Admin Activity audit logs | Data Access audit logs | Always on, stored in the `_Required` bucket at no charge; versus off by default (except BigQuery), billed, required by pgAudit and the MySQL audit plugin |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: chapters 11 to 13 build the vocabulary (editions, HA, replicas, connectivity, product choice) that the other sections reuse.
2. Open a Google Cloud project and create, then delete, a small Cloud SQL for PostgreSQL instance with HA and a read replica, an AlloyDB basic cluster, a 100 processing unit Spanner instance and a one-node Bigtable instance. Run a failover and read the operation in the logs.
3. Read each product's "choose your configuration" pages: Cloud SQL editions, Spanner editions and instance configurations, Bigtable replication and app profiles.
4. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
