Once the database is sized and placed, you decide how applications reach it and how that path is protected. The exam asks you to choose between private services access and Private Service Connect, between direct connections and Cloud SQL connectors, between default encryption and CMEK, to justify a connection pooler, and to say which audit logs show who read or changed data. Most of these choices are made at creation and can't be undone, which is why the exam treats them as design decisions.

<!-- section: network-connectivity | objectives: 1.3.1 -->
## Network paths to the database

Cloud SQL and AlloyDB instances live in a Google-managed producer network. Your clients reach them in one of three ways:

| Path | How it works | Choose it when |
| --- | --- | --- |
| **Private services access** (private IP) | VPC Network Peering between your VPC network and the service producer network, using an IP range you allocate | One VPC network (or a Shared VPC) consumes the database; simple private connectivity |
| **Private Service Connect** | An endpoint (internal IP) that you create in each consumer VPC network, allowed by a list of projects on the instance | Several VPC networks, projects or organizations must connect; overlapping ranges; no peering wanted. Default private option for new Cloud SQL projects |
| **Public IP** | Internet-reachable address; direct connections need **authorized networks** (CIDR allow list) | Clients outside Google Cloud without private connectivity, ideally through a Cloud SQL connector |

Rules the exam relies on:

- VPC Network Peering is **not transitive**. On-premises clients reaching a private services access instance over Cloud VPN or Cloud Interconnect need the peering to export custom routes and the Cloud Router to advertise the allocated range.
- The allocated range assigned to an instance can't be modified afterwards; to change the private IP address, the instance is moved to a temporary VPC network and back.
- Cloud Run and other serverless clients reach private IP with Direct VPC egress or a Serverless VPC Access connector; for public IP, Cloud Run and App Engine use the built-in connector.
- Spanner, Bigtable and Firestore have no instance IP: clients call Google APIs, kept private with Private Google Access or a Private Service Connect endpoint for Google APIs, and protected against exfiltration with **VPC Service Controls**.

**Cloud SQL connectors** are the Cloud SQL Auth Proxy and the Language Connectors (Java, Python, Go, Node.js). They authorize each connection with IAM (the caller needs the **Cloud SQL Client** role, `roles/cloudsql.client`), encrypt it with TLS and verify both identities without certificates to manage, refresh IAM tokens and work with dynamic client IPs, so public IP needs no authorized networks. AlloyDB has its own Auth Proxy and Language Connectors.

```bash
# Allow only connections made through the Auth Proxy or a Language Connector (no restart)
gcloud sql instances patch orders-db --connector-enforcement=REQUIRED

# Auth Proxy to an instance that has private IP
./cloud-sql-proxy --private-ip --port 5432 my-project:europe-west1:orders-db
```

> **Exam trap.** Authorized networks with `0.0.0.0/0` is never the answer for "clients with changing IP addresses". The answer is a Cloud SQL connector, which needs no authorized network, or private connectivity. To forbid public IP everywhere, use the organization policy `constraints/sql.restrictPublicIp`.

<!-- section: encryption-security | objectives: 1.3.1 -->
## Encryption in transit and at rest

**In transit.** Connectors always use TLS. For direct connections, the instance's SSL mode decides what the server accepts:

| `--ssl-mode` | Effect |
| --- | --- |
| `ALLOW_UNENCRYPTED_AND_ENCRYPTED` | Default; plain and TLS connections accepted |
| `ENCRYPTED_ONLY` | TLS required, client certificate not checked |
| `TRUSTED_CLIENT_CERTIFICATE_REQUIRED` | TLS with a valid client certificate (mutual TLS); IAM database authentication users must then use connectors |

Changing the SSL mode needs no restart but applies only to new connections. The server CA mode can be per-instance CA (certificates valid 10 years), shared CA or customer-managed CA through Certificate Authority Service (certificates generally valid 1 year, hostname verification).

**At rest.** Data is always encrypted with Google-managed keys. **CMEK** puts a Cloud KMS key that you control in front of it:

| CMEK rule (Cloud SQL) | Consequence |
| --- | --- |
| Chosen at creation only | An existing instance must be recreated (export and import, or migration) to use CMEK |
| Key ring in the instance's region | Multi-region and global keys are refused; a cross-region replica needs a key in its own region |
| Cloud SQL service agent needs `roles/cloudkms.cryptoKeyEncrypterDecrypter` on the key | Grant it to the service agent, not to users |
| Key version disabled | Instance suspended, resumes when the key is re-enabled |
| Key version destroyed | Data and backups unrecoverable |
| Key rotated | Existing data isn't re-encrypted automatically: run `gcloud sql instances reencrypt` on the primary and on each replica separately (zero downtime on Persistent Disk, downtime on Hyperdisk Balanced); backups aren't re-encrypted |

AlloyDB applies CMEK at cluster creation, backups included. Spanner applies it per database, at creation or later: an existing database can switch from Google default encryption to CMEK, change keys or revert, in place and without downtime (re-encryption can take several hours; existing backups keep their old key). Two organization policies enforce the choice: `constraints/gcp.restrictNonCmekServices` (list `sqladmin.googleapis.com` to require CMEK) and `constraints/gcp.restrictCmekCryptoKeyProjects` (only keys from a central key project).

**Authentication.** Prefer **IAM database authentication** (IAM users, service accounts and groups with short-lived tokens) over built-in database passwords; chapter 21 covers users and roles.

> **Exam trap.** "Encrypt the existing Cloud SQL database with our own key" can't be done in place. The plan is a new CMEK instance in the same region, then data moved into it. Destroying the key version is crypto-shredding: backups become unreadable too.

<!-- section: session-pooling | objectives: 1.3.2 -->
## Session poolers and connection management

Every PostgreSQL connection is a server process with its own memory, and Cloud SQL sets `max_connections` from the instance's memory. Thousands of short-lived connections (microservices, Cloud Run scaling out, functions) waste CPU on connection setup and hit the limit long before the database runs out of capacity. A **pooler** keeps a small set of server connections and multiplexes many client connections onto them.

| Option | Where it runs | When to choose it |
| --- | --- | --- |
| Client-side pool (HikariCP, SQLAlchemy pool) | In each application instance | A few long-running application servers; total = instances × pool size, so it doesn't fix serverless fan-out |
| Self-managed PgBouncer | On Compute Engine or as a GKE sidecar or service | Full control of the pooler; you run, patch and make it highly available |
| **Cloud SQL Managed Connection Pooling** | Managed pool cluster next to the instance (one pooler per 4 vCPUs) | Enterprise Plus instances with connection bursts or many short connections; no pooler to operate |
| **AlloyDB managed connection pooling** | On the primary and read pool instances | AlloyDB with the same needs; port 6432, private connectivity only |

Cloud SQL Managed Connection Pooling (PostgreSQL and MySQL, Enterprise Plus edition only):

- PostgreSQL modes: **transaction** (default; the server connection returns to the pool after each transaction, best for short connections) and **session** (one server connection per client session, less efficient).
- Defaults include `max_pool_size` 50 server connections per database and user pair and `max_client_connections` 5,000 per pooler.
- Clients connect on port 6432 directly, or on 3307 through the Auth Proxy (2.15.2 or later); port 5432 still bypasses the pool.
- Enabling it on an existing instance restarts the database.
- Transaction mode doesn't support session state: `SET`/`RESET`, `LISTEN`, `PREPARE`/`DEALLOCATE`, `WITH HOLD` cursors, session-level advisory locks.

Spanner, Bigtable and Firestore client libraries manage their own sessions and gRPC channels: no external pooler is needed.

> **Exam trap.** Raising `max_connections` or buying a larger machine to absorb a connection storm treats the symptom. When the stem says "Cloud Run", "spikes of short-lived connections" and "minimize operational overhead" on an Enterprise Plus instance, the answer is Managed Connection Pooling. If the application relies on session state (`SET`, advisory locks), use session mode or a direct connection.

<!-- section: auditing | objectives: 1.3.3 -->
## Auditing policies for managed databases

**Cloud Audit Logs** record calls to Google Cloud APIs:

| Log type | Default | Typical database content |
| --- | --- | --- |
| Admin Activity | Always on, can't be disabled, `_Required` bucket (400 days, no charge) | Create, patch, delete an instance; Cloud SQL `failover`, `promoteReplica`, `connect`; `SetIamPolicy`; Spanner DDL (`UpdateDatabaseDdl`) |
| Data Access | Off by default (except BigQuery); enable per service with `ADMIN_READ`, `DATA_READ`, `DATA_WRITE`; billed; `_Default` bucket (30 days) | Cloud SQL `instances.get` (`ADMIN_READ`), `instances.export` (`DATA_READ`), `instances.import`, user and database changes, IAM logins (`DATA_WRITE`); Spanner `ExecuteSql`, `Read`, `Commit`; Bigtable reads and writes; Firestore document access |
| System Event | Always on | Google-initiated actions such as automatic failover or maintenance |
| Policy Denied | On, can be excluded | Requests blocked by VPC Service Controls |

SQL statements sent over a Cloud SQL or AlloyDB connection don't go through a Google API, so Cloud Audit Logs alone don't record them. **Database auditing** fills that gap:

| Engine | Mechanism | Output |
| --- | --- | --- |
| Cloud SQL for PostgreSQL, AlloyDB | pgAudit extension: flag `cloudsql.enable_pgaudit=on` (AlloyDB: `alloydb.enable_pgaudit=on`), which restarts the instance, then `CREATE EXTENSION pgaudit` and `pgaudit.log` (`read`, `write`, `ddl`, `role`, `all`) per instance, database or role | Cloud SQL: Data Access audit logs in Cloud Logging, which must be enabled |
| Cloud SQL for MySQL | Audit plugin `cloudsql_mysql_audit` with audit rules (user, database, object, operation) | Data Access audit logs |
| Cloud SQL for SQL Server | SQL Server Audit (`CREATE SERVER AUDIT`) after setting `--audit-bucket-path` | Audit files uploaded to a Cloud Storage bucket (every 10 minutes by default, kept 1 to 7 days on the instance) |

Audit records are buffered on the instance disk before upload (about 4 MB per second for Cloud SQL), so a verbose policy consumes storage and can lose records if the disk fills: audit only what the requirement asks for, keep automatic storage increase on and alert on disk utilization.

For long retention, route audit logs with a sink to a log bucket with a custom retention period (and bucket lock), to BigQuery for analysis or to Cloud Storage with a retention policy. Access Transparency adds logs of actions taken by Google staff.

> **Exam trap.** "Record which users read the `salaries` table in Cloud SQL for PostgreSQL" is pgAudit plus Data Access audit logs. Enabling Data Access audit logs alone records Cloud SQL Admin API calls, not the SQL inside the connection; pgAudit alone writes nothing visible until Data Access audit logs are enabled.

<!-- section: key-points -->
## Key points

- Private services access = peering, one VPC network, non-transitive; Private Service Connect = endpoints in many VPC networks and projects, overlapping ranges allowed.
- Cloud SQL connectors give IAM-authorized, TLS-encrypted connections without authorized networks; enforce them with `--connector-enforcement=REQUIRED`; callers need `roles/cloudsql.client`.
- SSL modes: allow both, `ENCRYPTED_ONLY`, `TRUSTED_CLIENT_CERTIFICATE_REQUIRED`.
- Cloud SQL CMEK is chosen at creation, key in the same region, service agent holds the Encrypter/Decrypter role; disabled key suspends, destroyed key loses data and backups; re-encrypt after rotation. Spanner can change a database's encryption in place.
- Pool connections for serverless and bursty clients: Managed Connection Pooling (Cloud SQL Enterprise Plus, transaction mode by default, port 6432 or 3307) or AlloyDB managed connection pooling.
- Admin Activity logs are always on; Data Access logs are off by default and billed. SQL-level auditing needs pgAudit, the MySQL audit plugin or SQL Server Audit.
