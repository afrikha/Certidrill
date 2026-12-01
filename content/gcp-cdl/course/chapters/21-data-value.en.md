Data is the raw material of digital transformation and of AI. The exam asks why data creates value, where each kind of data belongs (database, data warehouse or data lake), how to classify data by source and by structure, what happens to data from its creation to its use, why governance matters, and why open, interoperable platforms prevent silos and lock-in.

<!-- section: data-value | objectives: 2.1.1 -->
## Why data is valuable

| Value | Example |
| --- | --- |
| **Real-time business insights** | A retailer sees sales by store as they happen and moves stock before shelves are empty |
| **Identifying trends** | Months of support tickets show which product defect is growing |
| **Informing strategic decisions** | Leaders choose a new market from customer and sales data rather than intuition |
| **Fueling AI** | Historical transactions train a fraud detection model; company documents ground a generative AI assistant |

Data only creates value when it is collected, trusted, accessible to the people who need it and turned into action. Large amounts of data stored in separate systems that nobody can query create cost, not value.

<!-- section: databases-warehouses-lakes | objectives: 2.1.2 -->
## Databases, data warehouses and data lakes

| | Database | Data warehouse | Data lake |
| --- | --- | --- | --- |
| **Purpose** | Run applications: record and read day-to-day transactions (orders, accounts) | Analyze: reporting and business intelligence across the business | Store everything for exploration, data science and machine learning |
| **Data** | Current, structured, usually one application's data | Structured (and semi-structured) data, cleaned and integrated from many sources, often with history | Raw data of every type (structured, semi-structured, unstructured) in its native format |
| **Schema** | Defined before writing | Defined before loading | Applied when the data is read |
| **Typical users** | Applications and their users | Business analysts | Data scientists and engineers |
| **Google Cloud** | Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable | BigQuery | Cloud Storage, with Lakehouse (formerly BigLake) to query it |

A **lakehouse** combines the two analytical models: data stays in open formats in the lake, and warehouse-style SQL analytics and governance apply to it. BigQuery can query data in BigQuery storage and in Cloud Storage.

> **Exam trap.** A transactional database is not a data warehouse. "Thousands of small reads and writes per second from an application" points to a **database**; "analyze years of sales data across departments" points to a **data warehouse**; "keep raw logs, images and files for future analysis" points to a **data lake**.

<!-- section: data-types | objectives: 2.1.3 -->
## Types of data

By **source**:

| Type | Definition | Example |
| --- | --- | --- |
| **First-party** | Data the organization collects directly from its own customers and operations | Purchase history, website behavior, loyalty program |
| **Second-party** | Another organization's first-party data, shared directly with you, usually by a partner | An airline shares booking data with a hotel partner |
| **Third-party** | Data collected and aggregated by an outside organization with no direct relationship to the people concerned, usually bought | Purchased demographic or market datasets |

By **structure**:

| Type | Definition | Example | Typical storage |
| --- | --- | --- | --- |
| **Structured** | Fixed schema of rows and columns | Orders table, spreadsheet | Database, data warehouse |
| **Semi-structured** | Self-describing tags or keys, flexible schema | JSON, XML, log events | Document database, data warehouse, data lake |
| **Unstructured** | No predefined model | Images, videos, audio, emails, PDF files | Object storage (Cloud Storage), data lake |

Most of an organization's data is unstructured, and AI is what makes it usable: models can extract text, entities, sentiment or labels from it.

> **Exam trap.** JSON is **semi-structured**, not unstructured: it has keys but no fixed schema. And data a partner shares with you is **second-party**, not third-party: third-party data comes from an aggregator with no direct relationship to the customers.

<!-- section: data-supply-chain | objectives: 2.1.4 -->
## The data supply chain

| Stage | What happens | Example | Google Cloud |
| --- | --- | --- | --- |
| **Genesis** | Data is created by an event or an action | A customer pays, a sensor takes a reading | Applications, devices |
| **Collection** | Data is captured and ingested, in batches or as a stream | Events are sent as they occur | Pub/Sub, transfer services |
| **Processing** | Data is cleaned, transformed, enriched and joined | Remove duplicates, convert currencies | Dataflow, Managed Service for Apache Spark |
| **Storage** | Data is kept in the right place for its use | Raw files in a lake, curated tables in a warehouse | Cloud Storage, BigQuery, databases |
| **Analysis** | Questions are asked of the data, models are trained | Which stores underperform and why | BigQuery, Looker, BigQuery ML, Agent Platform |
| **Activation** | Insights become action in a system or a decision | Personalized offer sent, stock reordered, alert raised | Looker alerts and workflows, applications, AI agents |

> **Exam tip.** **Activation** is the stage most often missed: analysis alone creates no value until an insight changes a decision, a customer experience or an automated process.

<!-- section: data-governance | objectives: 2.1.5 -->
## Data governance

Data governance is the set of policies, roles and processes that make data **available, usable, accurate and secure** throughout its life, and compliant with the law. A typical process:

1. **Define ownership**: data owners are accountable for a dataset; data stewards maintain its definitions and quality.
2. **Discover and catalog**: know what data exists, where, and what it means (Knowledge Catalog, formerly Dataplex Universal Catalog).
3. **Classify**: identify sensitive data such as personal or payment data (Sensitive Data Protection).
4. **Control access**: grant each person only the access they need (IAM, least privilege).
5. **Monitor quality and lineage**: check completeness and freshness, and trace where data comes from and how it changed.
6. **Manage retention and audit**: keep data as long as required, delete it afterwards, and record who accessed what (Cloud Audit Logs).

Why it matters: decisions and AI models are only as good as the data behind them, regulations such as the GDPR impose rules on personal data, breaches cost money and trust, and a catalog lets people find and reuse data instead of copying it.

> **Exam trap.** Governance is not only security. When a stem says analysts "can't find the right data" or "don't trust the numbers", the answer is about **cataloging, ownership and data quality**, not about encryption or firewalls.

<!-- section: openness-interoperability | objectives: 2.1.6 -->
## Openness, interoperability, silos and lock-in

A **data silo** is data isolated in one department, application or vendor, which others can't see or combine. **Vendor lock-in** is when leaving a provider is too costly or difficult because data and skills are tied to its proprietary formats.

| Open approach | How it helps | Google Cloud example |
| --- | --- | --- |
| Open data formats | Several engines read the same copy of the data; data can leave without conversion | Apache Iceberg tables with Lakehouse |
| Open source engines | Existing skills and code keep working | Managed Service for Apache Spark, PostgreSQL-compatible AlloyDB and Cloud SQL |
| Standard SQL and APIs | Tools from different vendors connect to the same data | BigQuery's SQL, connectors from BI tools |
| Analytics across clouds | Analyze data where it lives without moving it | BigQuery Omni on data in AWS and Azure |
| Sharing without copying | Partners and departments use one governed copy | BigQuery sharing (formerly Analytics Hub) |

> **Exam tip.** When a stem asks how to "avoid lock-in" or "break down silos", prefer the option built on **open formats, open source or cross-cloud access**, not one that copies all the data into another proprietary system.

<!-- section: key-points -->
## Key points

- Data creates value through real-time insights, trends, better decisions and AI, but only once it is trusted, accessible and activated.
- Database = transactions; data warehouse = structured analytics (BigQuery); data lake = raw data of every type (Cloud Storage).
- First-party = your own; second-party = a partner's, shared directly; third-party = aggregated by outsiders. JSON is semi-structured.
- Supply chain: genesis, collection, processing, storage, analysis, activation.
- Governance = ownership, catalog, classification, access, quality, lineage, retention and audit.
- Openness (open formats, open source, cross-cloud analytics) prevents silos and lock-in.
