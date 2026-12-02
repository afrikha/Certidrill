Storing data creates no value until people act on it. This chapter covers the business intelligence side (Looker on top of BigQuery) and the streaming side (Pub/Sub, Dataflow and Managed Service for Apache Spark). The exam asks what Looker brings to a business, why real-time analytics matters, and which pipeline product plays which role.

<!-- section: looker-democratizes | objectives: 2.3.1 -->
## How Looker democratizes access to data

**Looker** is Google Cloud's enterprise business intelligence (BI) platform. Its core is a **semantic layer**: data teams define dimensions, measures, calculations and relationships once, in the **LookML** modeling language, on top of the database. Everyone then works from the same governed definitions.

| Barrier to data access | How Looker removes it |
| --- | --- |
| Only analysts who write SQL can answer questions | Business users explore governed data and build visualizations without writing SQL; Looker generates the queries |
| Each team calculates "revenue" or "active customer" differently | Metrics are defined once in LookML: a **single source of truth** for people and AI agents |
| Data is copied into extracts that go stale | Looker queries the database **in place** (BigQuery, AlloyDB, Cloud SQL, Spanner and many other SQL databases), without moving the data |
| Questions take days to reach the data team | Conversational Analytics, powered by Gemini, answers natural-language questions and shows the SQL behind the answer |
| Insights stay inside the BI tool | Embedded analytics in applications and portals, scheduled deliveries, and BI connectors that open the semantic layer to other tools: Connected Sheets (Google Sheets), Data Studio, Tableau, Microsoft Power BI and Excel |

**Data Studio** (formerly Looker Studio, renamed in April 2026) is a different tool: free, self-service reporting for personal, ad hoc exploration and quick visualization across Google sources such as BigQuery, Google Sheets and Google Ads. Data Studio Pro adds team features and Google Cloud integration.

> **Exam trap.** "Governed metrics", "consistent definitions across the company", "semantic model" and "embedded analytics" point to **Looker**. A quick, no-cost report built by one person points to Data Studio. Looker democratizes data by **governing** it, not by giving everyone raw database access.

<!-- section: bigquery-looker | objectives: 2.3.2 -->
## BigQuery and Looker: real-time reports, dashboards and workflows

BigQuery stores and processes the data at any scale; Looker turns it into decisions. Because Looker queries BigQuery directly instead of an extract, a dashboard shows recent data: when events stream into BigQuery, reports stay close to real time without any copy. Looker reuses cached query results according to the model's caching policy (one hour by default), which data teams set to match the freshness each dashboard needs.

| Business need | What BigQuery and Looker provide |
| --- | --- |
| Executives want sales, stock and margin figures that are current, not last week's | Dashboards that query BigQuery live, with the same metric definitions everywhere |
| Managers want the report in their inbox every Monday | Scheduled delivery of dashboards and reports |
| A team must react when a figure crosses a threshold | Alerts on dashboard values and actions that trigger downstream steps |
| Customers or partners need analytics inside the company's own portal | Embedded analytics in the application |
| Finance analysts live in spreadsheets | Connected Sheets: governed Looker data inside Google Sheets |
| Staff and AI agents need trusted answers in their tools | The Conversational Analytics API and the semantic layer ground agents in governed data |

The value is speed and trust: decisions use fresh data, every team sees the same numbers, and insights reach the place where work happens (**integrating data into workflows**) instead of staying in a report.

> **Exam tip.** When the scenario combines "data in BigQuery" with "dashboards", "self-service" or "share insights across the organization", the answer is Looker. BigQuery alone analyzes; Looker presents, governs and distributes.

<!-- section: streaming-value | objectives: 2.3.3 -->
## Why real-time streaming analytics matters

**Batch** processing collects data and processes it at intervals (every night, every hour). **Streaming** processes each event continuously as it arrives, within seconds. The value of many events decays quickly: a fraudulent payment must be stopped before it completes, not found in tomorrow's report.

| Business use case | What streaming enables |
| --- | --- |
| Payments and banking | Detect and block fraud during the transaction |
| Retail and e-commerce | Personalized offers while the customer is browsing; live stock levels |
| Manufacturing and IoT | Detect machine anomalies and act before a breakdown |
| Logistics | Track vehicles and parcels, reroute deliveries |
| Media and gaming | Live audience metrics, in-game events, recommendations |
| Operations | Monitor applications and react to incidents immediately |

Benefits for the business: faster decisions, better customer experience, lower risk and losses, and the ability to automate responses. Batch remains the right choice when results are only needed periodically (monthly reporting, payroll).

> **Exam trap.** "Real time" means processing events as they arrive, not running the nightly batch more often. If the scenario needs a reaction within seconds of an event, the answer is a streaming pipeline.

<!-- section: pipeline-products | objectives: 2.3.4 -->
## Products that modernize data pipelines

| Product | Role in the pipeline | Choose it when |
| --- | --- | --- |
| **Pub/Sub** | **Ingest** and distribute: an asynchronous, scalable messaging service; **publishers** send events, **subscribers** receive them, so producers and consumers are decoupled | Collecting events from apps, devices or services at any volume; delivering the same events to several systems |
| **Dataflow** | **Process**: a fully managed service for **unified batch and streaming** processing, based on open-source **Apache Beam**; autoscales its workers; ready-made templates | Transforming, enriching and aggregating streams or batches (ETL) before loading them into BigQuery; real-time ML on streams |
| **Managed Service for Apache Spark** (formerly Dataproc) | **Process** with open-source **Spark and Hadoop**, on managed clusters or serverless Spark batches | Migrating existing on-premises Spark or Hadoop jobs with minimal changes; teams with Spark skills |

A typical modern streaming pipeline:

```text
Apps and devices -> Pub/Sub   -> Dataflow   -> BigQuery          -> Looker
(events)            (ingest)     (process)     (store, analyze)     (visualize, act)
```

These services are managed: the organization doesn't size or patch servers, capacity follows the load, and it pays for what it uses. Managed Service for Apache Spark clusters can be shut down when idle to save money.

> **Exam trap.** Pub/Sub moves messages; it does not transform them. Dataflow processes them. Between the two processing services: existing Spark or Hadoop code goes to Managed Service for Apache Spark; a new pipeline that must handle both batch and streaming with one programming model and no cluster to manage goes to Dataflow.

<!-- section: key-points -->
## Key points

- Looker: enterprise BI on a LookML semantic layer; one governed definition of each metric; self-service without SQL; in-database queries; embedded analytics; Conversational Analytics with Gemini.
- Data Studio (formerly Looker Studio): free, personal, ad hoc reporting.
- BigQuery plus Looker: live dashboards, scheduled reports, alerts and actions, data in workflows.
- Streaming processes events as they arrive: fraud, personalization, IoT, logistics.
- Pub/Sub ingests (publishers, subscribers). Dataflow processes batch and streaming (Apache Beam). Managed Service for Apache Spark runs Spark and Hadoop.
