Snowflake separates storage, compute and coordination into three layers, and sells the same platform in four editions. Many questions of the exam are solved here: which layer does the work, which edition is needed, where an object lives, which tool fits, and which parameter value wins.

<!-- section: three-layers | objectives: 1.1.1 -->
## Three layers, three jobs

Snowflake is a self-managed service that runs only on public cloud infrastructure (AWS, Microsoft Azure, Google Cloud). You can't install it on your own servers. Its architecture is a hybrid: all compute reads one central copy of the data, as in a shared-disk system, while each warehouse processes queries in parallel on several nodes, as in a shared-nothing system.

| Layer | What it does | How it is billed |
| --- | --- | --- |
| Database storage | Keeps table data in compressed, columnar micro-partitions in cloud storage. Snowflake decides file size, structure and compression | Average amount stored |
| Compute | Virtual warehouses run queries, loads and other DML, and Snowpark code. Each one is an independent cluster | Credits while a warehouse runs |
| Cloud services | Sign-in, access control, metadata, query parsing and optimization, infrastructure management | Credits, only for the part above 10 % of the daily warehouse usage |

Place a task in its layer:

| Task | Layer | Warehouse needed? |
| --- | --- | --- |
| Check a password, evaluate privileges | Cloud services | No |
| Compile a query and choose the partitions to scan | Cloud services | No |
| `CREATE TABLE`, `SHOW TABLES`, zero-copy `CLONE` | Cloud services (metadata only) | No |
| Return a result that is still in the result cache | Cloud services | No |
| Query a view of `INFORMATION_SCHEMA` | Cloud services | No |
| Join two tables, run `COPY INTO`, `UPDATE` or `MERGE` | Compute | Yes |
| Query a view of `SNOWFLAKE.ACCOUNT_USAGE` | Compute | Yes |
| Keep micro-partitions, Time Travel and Fail-safe data | Storage | No |

Two consequences come back all the time. Storage and compute **scale and are paid independently**: suspending all warehouses stops their credits, but storage is still billed. And warehouses **don't compete with one another**: a load on one doesn't slow the reports on another, although both read the same tables.

> **Exam trap.** The query optimizer belongs to cloud services, not to the warehouse. The warehouse executes the plan that it receives.

<!-- section: editions | objectives: 1.1.2 -->
## Choosing the lowest edition

Each edition contains everything in the one before. The edition also sets the price of a credit and of storage, together with the region and the type of contract (On Demand or Capacity), so the right answer is the **lowest** edition that has the feature.

| Edition | What it adds |
| --- | --- |
| Standard | The full core: warehouses, resource monitors, Time Travel up to 1 day, Fail-safe, encryption, network policies, SSO, OAuth and MFA, Snowpipe, streams, tasks, dynamic tables, clustering keys, external, Iceberg and hybrid tables, Snowpark, Cortex, data sharing, database and share replication |
| Enterprise | Multi-cluster warehouses, Time Travel up to 90 days, materialized views, search optimization, query acceleration, masking and row access policies, aggregation and projection policies, data classification, `ACCESS_HISTORY`, data metric functions, periodic rekeying, 24-hour early access to releases |
| Business Critical | Tri-Secret Secure (customer-managed key), private connectivity to the service, to internal stages and outbound, failover and failback, client redirect, support for HIPAA, HITRUST and PCI DSS workloads, and for public sector standards such as FedRAMP |
| Virtual Private Snowflake (VPS) | A separate environment that shares no hardware with other accounts, with its own metadata store and compute pool |

Practice on needs:

| Need | Lowest edition |
| --- | --- |
| Restore a table as it was 30 days ago | Enterprise |
| Encrypt data at rest | Standard: always on |
| Restrict sign-in to the office IP addresses | Standard (network policy) |
| Hide salaries from some roles with a masking policy | Enterprise |
| Reach Snowflake through AWS PrivateLink | Business Critical |
| Copy a database to another account of the organization | Standard |
| Fail over the account to another region | Business Critical |
| Store protected health information | Business Critical, with a signed business associate agreement |

An organization administrator changes the edition with `ALTER ACCOUNT ... SET EDITION`. To downgrade, first remove what the lower edition doesn't have, for example every masking policy before going to Standard. Moving to VPS goes through Snowflake Support.

> **Exam trap.** Replicating a database or a share works in every edition. **Failover**, failback and client redirect need Business Critical. Likewise, automatic clustering is in Standard, but search optimization, materialized views and query acceleration need Enterprise.

> **Exam trap.** The Marketplace and public listings aren't available to VPS accounts. The highest edition isn't always a superset for collaboration.

<!-- section: regions-releases | objectives: 1.1.3 -->
## Cloud, region and releases

An account lives in **one region of one cloud provider**, chosen at creation. The region decides where data is stored and where warehouses run. To work in several regions or clouds, create one account in each; all of them belong to the same organization and appear on one bill. Snowgrid is the name of the technology that links them, for replication and for sharing across regions. The China region is separate, with its own domain and operator.

The provider that hosts the account doesn't limit your sources: an account on Azure can load files from Amazon S3 or Google Cloud Storage. Transfers between regions or clouds can add charges.

Snowflake updates itself, without downtime and without action from you:

| Event | Rhythm | What to know |
| --- | --- | --- |
| Full release | Every week | New features, improvements, fixes. Rolled out in stages over several days |
| Patch release | As needed | Fixes only; all accounts on the same day |
| Behavior change bundle | Monthly, except November and December | Changes that can alter existing results, named `YYYY_NN` |

The stages of a full release depend on the edition: first the Enterprise (or higher) accounts that asked for **early access**, then Standard accounts, then the other Enterprise and higher accounts. At least 48 hours usually separate the first stage from the last, so a company can test a release on a development account before production receives it.

A behavior change bundle has two periods of about four weeks each:

1. **Testing period**: disabled by default. An administrator can enable it, typically in a test account.
2. **Opt-out period**: enabled by default. An administrator can still disable it.

After that it is generally enabled, and you can no longer switch it off. The setting concerns the **whole bundle**, not one change in it, and Snowflake doesn't override your explicit choice during the two periods.

```sql
SELECT SYSTEM$SHOW_ACTIVE_BEHAVIOR_CHANGE_BUNDLES();
SELECT SYSTEM$BEHAVIOR_CHANGE_BUNDLE_STATUS('2026_08');
SELECT SYSTEM$ENABLE_BEHAVIOR_CHANGE_BUNDLE('2026_08');
```

> **Exam trap.** You can't postpone or refuse a weekly release. What you can control, for a limited time, is a behavior change bundle.

<!-- section: hierarchy | objectives: 1.1.4 -->
## From the organization to the column

```text
Organization
└── Account                 one cloud, one region, one edition
    ├── Users, roles, warehouses, resource monitors, integrations
    └── Database
        └── Schema          PUBLIC and INFORMATION_SCHEMA exist by default
            └── Tables, views, stages, file formats, sequences,
                pipes, streams, tasks, functions, procedures
```

- The **organization** links the accounts of a company. Its administrators create accounts, view usage for all of them and enable replication. In an organization with several accounts, they work with the GLOBALORGADMIN role in the **organization account**, a special account that requires Enterprise. The older ORGADMIN role in a regular account is being phased out there.
- Users, roles and warehouses belong to the **account**, not to a database.
- A stage, a pipe or a file format belongs to a **schema**, so its name has three parts, like a table's.

**Account identifiers.** The preferred form is the organization name plus the account name:

| Where | Form | Example |
| --- | --- | --- |
| URL, driver, Snowflake CLI | `orgname-account_name` | `acmeorg-sales_eu` |
| SQL statement, data sharing identifier | `orgname.account_name` | `acmeorg.sales_eu` |
| Legacy form | Account locator, often with region and cloud | `xy12345.us-east-2.aws` |

An account name is unique only within its organization. It can contain underscores but not hyphens, and an organization administrator can change it. A locator is assigned at creation and never changes. In a URL, Snowflake also accepts hyphens in place of the underscores, for tools that refuse underscores.

```sql
SELECT CURRENT_ORGANIZATION_NAME() || '-' || CURRENT_ACCOUNT_NAME();
```

**Object names.** The full name is `database.schema.object`. A shorter name is completed from the session:

| You write | Snowflake looks in |
| --- | --- |
| `sales.eu.orders` | Exactly there |
| `eu.orders` | Schema `EU` of the current database |
| `orders` in a query | The search path: by default the current schema, then `PUBLIC` |
| `orders` in a DDL or DML statement | The current schema only |
| `orders` inside a view definition | The schema of the **view**, whatever the session's schema |
| `sales..orders` | Schema `PUBLIC` of `SALES` (allowed, not advised) |

Without quotes, names are stored and compared in **uppercase**: `Orders`, `orders` and `"ORDERS"` are the same table. In double quotes, case and spaces are kept, so `"orders"` is a different table, and you must quote it every time.

> **Exam trap.** `CREATE TABLE "orders" (...)` followed by `SELECT * FROM orders` fails: the second name resolves to `ORDERS`.

<!-- section: interfaces | objectives: 1.1.5 -->
## Picking an interface

| Need | Interface |
| --- | --- |
| Write and organize SQL and Python files in the browser, share them or link them to a Git repository | **Workspaces** in Snowsight |
| Explore objects, look at query history, warehouses and costs | **Snowsight** |
| Run scripts from a terminal, move files to a stage, deploy Streamlit apps, Snowpark code or Native Apps, automate in CI/CD | **Snowflake CLI** (`snow`) |
| Connect a BI tool or an application | A **driver**: JDBC, ODBC, Python, Node.js, Go, .NET, PHP |
| Create and manage objects from Python code | Snowflake Python APIs |
| Send SQL over HTTPS without installing a driver | **SQL API** (REST) |
| Diagnose the network connection of a client | SnowCD |

Points that decide questions:

- **Workspaces** has replaced Legacy Worksheets. Your default workspace, *My Workspace*, is private; for teamwork, create a shared workspace. The role chosen in an open SQL file applies to that file's statements only.
- **Snowflake CLI** is open source and the preferred command-line client. **SnowSQL** still works but receives no new features.
- `PUT` and `GET` move files between a local machine and an internal stage, so they need a client on that machine. You can't run `PUT` in a Snowsight worksheet, but Snowsight has a dialog to upload files to a named internal stage.
- The **SQL API** (`/api/v2/statements`) submits statements, checks their status and cancels them. It doesn't support `PUT` or `GET`, and it accepts `USE`, `ALTER SESSION` and explicit transactions only in a request that holds several statements.

```bash
snow sql -q "SELECT CURRENT_VERSION();"
snow sql -f deploy.sql
snow stage copy ./orders.csv @load_stage/2026/
```

> **Exam tip.** The interface never widens your rights. The same roles, privileges and network policies apply in Snowsight, in the CLI, through a driver and through the SQL API.

<!-- section: parameters | objectives: 1.1.6 -->
## Which parameter value applies

There are three types of parameters. Each has a default, and a value set lower down overrides the one above.

| Type | Levels, from general to specific | Examples |
| --- | --- | --- |
| Account | Account only | `MIN_DATA_RETENTION_TIME_IN_DAYS`, `PERIODIC_DATA_REKEYING` |
| Session | Account, then user, then session | `TIMEZONE`, `DATE_OUTPUT_FORMAT`, `QUERY_TAG`, `USE_CACHED_RESULT` |
| Object | Account, then the object and its containers | `DATA_RETENTION_TIME_IN_DAYS` (account, database, schema, table), `MAX_CONCURRENCY_LEVEL` (account, warehouse) |

```sql
ALTER ACCOUNT SET TIMEZONE = 'Europe/Paris';
ALTER USER ana SET TIMEZONE = 'Asia/Tokyo';
ALTER SESSION SET TIMEZONE = 'UTC';
SHOW PARAMETERS LIKE 'TIMEZONE' IN SESSION;
```

If Ana runs all four statements with the necessary role, her current session uses `UTC`, her next session starts in `Asia/Tokyo`, and other users get `Europe/Paris` unless they have their own value.

Three rules prevent mistakes:

1. **The closest level wins**, not the strictest. A table with a retention of 5 days keeps 5 days even if its database says 30.
2. **Two exceptions compare values.** `STATEMENT_TIMEOUT_IN_SECONDS` and `STATEMENT_QUEUED_TIMEOUT_IN_SECONDS` exist for the session and for the warehouse: the **lowest** non-zero value applies. And `MIN_DATA_RETENTION_TIME_IN_DAYS` sets a floor: permanent tables keep the **greater** of that value and their own.
3. **`UNSET` returns to the inherited value**, so the parameter follows the level above again.

`SHOW PARAMETERS` alone lists session parameters. Add `IN ACCOUNT` to see all types, or `IN WAREHOUSE`, `IN DATABASE` or `IN TABLE` with a name for one object. The `level` column says where the value was set; empty means that it is the default.

> **Exam trap.** A value set on the account is a default for users, not a lock. A user can override a session parameter for their own sessions with `ALTER SESSION`.

<!-- section: key-points -->
## Key points

- Storage keeps the data, warehouses execute, cloud services authenticate, optimize and hold the metadata.
- Enterprise: multi-cluster, 90-day Time Travel, policies, materialized views, search optimization. Business Critical: customer-managed key, private connectivity, failover.
- One account, one region, one cloud. Weekly releases are automatic; behavior change bundles can be tested, then refused for a time.
- `orgname-account_name` to connect, `orgname.account_name` in SQL; unquoted names are uppercase.
- Workspaces in the browser, Snowflake CLI in the terminal, drivers for applications, SQL API for REST.
- The most specific parameter level wins, except statement timeouts (lowest) and minimum retention (greatest).
