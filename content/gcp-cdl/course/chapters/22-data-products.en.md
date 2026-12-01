Google Cloud offers a managed product for each kind of data and access pattern. The exam describes a business need (a mobile app, a global ledger, sensor data, archives) and asks which product fits, which Cloud Storage class costs least for an access frequency, or how an organization can move its existing database to the cloud.

<!-- section: data-concepts | objectives: 2.2.2 -->
## Key data management terms

| Term | Meaning | Google Cloud examples |
| --- | --- | --- |
| **Relational** | Data in **tables** of rows and columns with a fixed schema; tables are linked by keys; **transactions** keep related changes consistent (ACID) | Cloud SQL, AlloyDB for PostgreSQL, Spanner |
| **Non-relational** | Any other data model, with a flexible schema: **document** (JSON-like records), **key-value**, **wide-column** (sparse tables with billions of rows), graph | Firestore (document), Bigtable (wide-column), Memorystore (in-memory key-value) |
| **SQL** (Structured Query Language) | The standard language to define, query and change relational data | Used by Cloud SQL, AlloyDB, Spanner and, for analytics, BigQuery |
| **NoSQL** | Databases that don't use the relational table model; they trade joins and fixed schemas for flexibility, scale or speed | Firestore, Bigtable |
| **Object storage** | Files stored whole as **objects** with metadata, in **buckets**, read and written through an API or a URL; ideal for **unstructured** data | Cloud Storage |

> **Exam trap.** The words in product names mislead. **Bigtable** is a NoSQL wide-column database, not a relational one. **BigQuery** speaks SQL but is a serverless analytics data warehouse, not the database behind an online store's checkout. **Cloud Storage** is object storage, not a database.

<!-- section: choosing-a-product | objectives: 2.2.1 -->
## Choosing a data management product

| Product | What it is | Typical business use cases |
| --- | --- | --- |
| **Cloud Storage** | Object storage for any amount of unstructured data | Images and videos served to users, backups and archives, raw files of a data lake, training data for AI |
| **Cloud SQL** | Fully managed relational database for **MySQL, PostgreSQL and SQL Server** | Web and business applications (CRM, ERP, e-commerce) that need a standard relational engine without managing servers |
| **AlloyDB for PostgreSQL** | Fully managed, **PostgreSQL-compatible** database built by Google for demanding workloads; a columnar engine accelerates analytical queries on live transactional data | High-performance transactional applications, transactional and analytical processing on the same data (HTAP), AI applications with vector search |
| **Spanner** | Relational database with **strong consistency** and virtually unlimited **horizontal** scale, in one region or across regions; also graph, key-value, full-text and vector search | Global financial ledgers, trading and banking, inventory and orders across channels, gaming user data at worldwide scale |
| **Bigtable** | NoSQL **wide-column** database: high read and write throughput at low latency over billions of rows | Time-series and IoT sensor data, financial market data, marketing and ad tech, personalization |
| **Firestore** | Serverless NoSQL **document** database for mobile, web and server apps, with real-time sync and offline support; MongoDB-compatible API available | Mobile and web app back ends, user profiles, game state, product catalogs, content management |
| **BigQuery** | Serverless **data warehouse** for analytics with SQL, at petabyte scale | Business reporting, dashboards, analysis of years of history, machine learning on warehouse data |

Keywords that decide the answer:

| The scenario says | Choose |
| --- | --- |
| Photos, videos, documents, backups, "unstructured files" | Cloud Storage |
| Existing MySQL, PostgreSQL or SQL Server application, regional, managed | Cloud SQL |
| PostgreSQL, highest performance, analytics on live operational data | AlloyDB for PostgreSQL |
| Relational, global users, strong consistency, scales without limits | Spanner |
| Massive throughput, time series, IoT, single-key lookups in milliseconds | Bigtable |
| Mobile or web app, flexible JSON-like records, real-time sync, offline | Firestore |
| Analyze large datasets with SQL, data warehouse, BI | BigQuery |

> **Exam trap.** Cloud SQL and Spanner are both relational. When the scenario adds **global** scale, **horizontal** growth beyond one server or the highest availability for a worldwide transactional system, the answer is Spanner. For a standard business application on MySQL, PostgreSQL or SQL Server, Cloud SQL is simpler and cheaper.

<!-- section: storage-classes | objectives: 2.2.3 -->
## Cloud Storage classes and Autoclass

Every object has a **storage class**. Colder classes cost less to store but more to read, and they have a **minimum storage duration**: deleting or changing an object earlier is billed as if it stayed the full period.

| Class | Best for data accessed | Minimum storage duration | Storage cost | Retrieval fee |
| --- | --- | --- | --- | --- |
| **Standard** | Frequently ("hot" data), or stored only briefly | None | Highest | None |
| **Nearline** | About once a month or less | 30 days | Lower | Yes |
| **Coldline** | At most once a quarter | 90 days | Lower still | Higher |
| **Archive** | Less than once a year: archives, legal or regulatory retention, disaster recovery | 365 days | Lowest | Highest |

- All four classes give access **within milliseconds** through the same API: even Archive data is online, with no restore step.
- A bucket has a **default storage class** (Standard if none is chosen); objects can have their own class.
- Cloud Storage also offers **Rapid**, a zonal class for I/O-intensive workloads. It is outside the exam guide, which tests the four classes above.
- **Object Lifecycle Management** rules move objects to a colder class or delete them by age: the right tool when the access pattern is **known**.
- **Autoclass**, enabled per bucket, moves each object automatically according to its own access: after 30 days without access to Nearline, then, if Archive is chosen as the terminal class, to Coldline after 90 days and Archive after 365 days (the default terminal class is Nearline). An object that is read goes back to Standard. Autoclass charges a management fee but no retrieval or early deletion fees. Google recommends it when access patterns are **unknown or unpredictable**.

> **Exam trap.** Archive in Cloud Storage is not an offline tier: there is no hours-long retrieval. The cost of cold classes is in the retrieval fees and minimum durations. Data read every week belongs in Standard even if it is "old".

<!-- section: database-migration | objectives: 2.2.4 -->
## Migrating and modernizing databases

An organization chooses how much it changes when it moves a database:

| Approach | What happens | Google Cloud option | Trade-off |
| --- | --- | --- | --- |
| **Rehost** (lift and shift) | Same database software installed on cloud virtual machines | Compute Engine; for Oracle, Bare Metal Solution for Oracle or Oracle Database@Google Cloud | Fastest, fewest changes; the organization still administers the database |
| **Replatform** to a managed service, same engine | MySQL, PostgreSQL or SQL Server moved to its managed equivalent (homogeneous migration) | Database Migration Service to Cloud SQL or AlloyDB for PostgreSQL | Google handles patching, backups, replication; little or no application change |
| **Modernize** to a different engine | Oracle or SQL Server converted to PostgreSQL (heterogeneous migration): schema and code conversion | Database Migration Service conversion workspace, with Gemini-assisted conversion, to Cloud SQL for PostgreSQL or AlloyDB | Removes commercial licenses and lock-in; more effort and testing |
| **Refactor** for a cloud-native database | Data model redesigned for global scale or NoSQL | Spanner (for example from sharded MySQL or DynamoDB), Bigtable (HBase applications keep the HBase API through Bigtable's HBase client, with minor differences) | Highest effort; highest scale and availability |

**Database Migration Service** is serverless and uses continuous replication (change data capture): the source keeps running while the destination catches up, and the switch happens when both are in sync, which keeps downtime minimal. **Datastream** replicates changes from operational databases to BigQuery for near real-time analytics without migrating the application.

> **Exam tip.** "Minimal downtime" and "move MySQL, PostgreSQL or SQL Server to a managed service" point to Database Migration Service. "Get rid of Oracle licenses" points to a heterogeneous migration to PostgreSQL (Cloud SQL or AlloyDB).

<!-- section: key-points -->
## Key points

- Relational: tables, schema, SQL, transactions. NoSQL: document, key-value, wide-column. Object storage: files as objects in buckets.
- Cloud Storage: unstructured objects. Cloud SQL: managed MySQL, PostgreSQL, SQL Server. AlloyDB: high-performance PostgreSQL-compatible, HTAP. Spanner: global, strongly consistent, horizontally scalable relational. Bigtable: wide-column, time series and IoT. Firestore: document database for mobile and web apps. BigQuery: analytics warehouse.
- Standard (frequent), Nearline (monthly, 30 days), Coldline (quarterly, 90 days), Archive (yearly, 365 days); all online in milliseconds.
- Known pattern: lifecycle rules. Unknown pattern: Autoclass.
- Rehost on Compute Engine, replatform to Cloud SQL or AlloyDB with Database Migration Service, modernize from Oracle or SQL Server to PostgreSQL, refactor for Spanner or Bigtable.
