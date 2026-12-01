Sharing is where a data platform pays off, and where governance mistakes cost the most. The Professional Data Engineer exam asks how to give other teams, partners or the public access to data without copying it, without losing control of who sees which rows and columns, and with the right party paying for the queries. This chapter covers the rules that decide what can be shared, publishing datasets, publishing reports in Data Studio (formerly Looker Studio) and Looker, and **BigQuery sharing** (formerly Analytics Hub), including data clean rooms. The exam guide uses the old names Analytics Hub and Looker Studio.

<!-- section: sharing-rules | objectives: 4.3.1 -->
## Defining rules to share data

A sharing rule answers three questions: **who** may read, **what** they may read (dataset, table, rows, columns, aggregates only), and **what they may do** with it (query only, or also copy and export). BigQuery offers one control per level; the exam expects the narrowest one that meets the requirement.

| Requirement | Control |
| --- | --- |
| A team reads every table of a dataset | IAM: BigQuery Data Viewer (`roles/bigquery.dataViewer`) on the dataset, granted to a group |
| A team reads one table only | IAM on the table (table-level allow policy) |
| Consumers see a filtered or aggregated result, never the source table | **Authorized view** in a separate dataset, authorized on the source dataset |
| All views of a reporting dataset must read the source | **Authorized dataset** |
| A SQL function or procedure reads data the caller cannot | **Authorized routine** |
| Each region sees only its rows | **Row-level access policy** (`CREATE ROW ACCESS POLICY ... FILTER USING (...)`) |
| Only some users see a sensitive column | **Column-level access control** with policy tags (Fine-Grained Reader on the tag) |
| Users may query the column but see a hash, null or partial value | **Dynamic data masking** (data policy on the policy tag, Masked Reader role) |
| Partners must not copy or export what they read | **BigQuery sharing** listing with **data egress controls** |
| Only aggregates over enough individuals may leave the dataset | **Analysis rules** (aggregation threshold, differential privacy) in a data clean room |
| Data must not leave a security perimeter | **VPC Service Controls** perimeter around the projects, with ingress and egress rules for authorized consumers |
| Data must never be shared with accounts outside the company | Organization policy **Domain restricted sharing** (legacy `constraints/iam.allowedPolicyMemberDomains` or managed `constraints/iam.managed.allowedPolicyMembers`); `allUsers` and `allAuthenticatedUsers` are blocked unless a custom policy makes an exception |

To run a query, a consumer also needs `bigquery.jobs.create` on a project where the job runs (BigQuery Job User or BigQuery User). The project that runs the job pays for it: this is how "consumers pay for their own queries" works with any sharing method.

```sql
-- Authorized view: EU managers see EU orders without customer e-mail addresses
CREATE VIEW `fabrikam-share.eu_reporting.orders_eu` AS
SELECT order_id, order_date, country, amount
FROM `fabrikam-prod.sales.orders`
WHERE region = 'EU';
-- Then authorize the view on the source dataset (console: Sharing > Authorize views,
-- or add it to the dataset's access list) and grant Data Viewer on eu_reporting.

CREATE ROW ACCESS POLICY apac_only
ON `fabrikam-prod.sales.orders`
GRANT TO ('group:apac-sales@fabrikam.example')
FILTER USING (region = 'APAC');
```

Order of operations for an authorized view: create the view in a **different dataset** from the source, authorize the view (or its dataset) on the source dataset, then grant users access to the view's dataset only. Users never get a role on the source dataset.

> **Exam trap.** A view alone does not hide the source. Without the authorization step, querying the view fails unless the user also has access to the source table, and granting that access defeats the purpose. "Share a subset without granting access to the underlying table" means **authorized view**.

> **Exam tip.** When a rule must hold for every consumer, including future views and tools, put it on the data (row access policy, policy tag, masking). When it is a curated subset for one audience, an authorized view is simpler.

<!-- section: publishing-datasets | objectives: 4.3.2 -->
## Publishing datasets

Publishing means making a dataset discoverable and usable by a wider audience: other business units, partners, customers or the public. Pick the channel from the audience and the format they consume.

| Audience and need | Publishing method |
| --- | --- |
| Internal teams in the same organization, self-service discovery, no copies | BigQuery sharing **private exchange** with listings; entries are also discoverable in Knowledge Catalog |
| A few named partners on Google Cloud, read-only, always current | BigQuery sharing private listing shared with the partners' groups |
| Anyone on Google Cloud, free | BigQuery sharing **public exchange** listing (visible to `allAuthenticatedUsers`) |
| Sell data to other organizations | **Commercial listing** integrated with **Google Cloud Marketplace** |
| Consumers that do not use BigQuery (files for Spark, pandas, another cloud) | `EXPORT DATA` to Cloud Storage in Parquet or Avro, shared with IAM or signed URLs |
| Large public files where downloaders pay network egress | Cloud Storage bucket with **Requester Pays** |
| A stream of events, not tables | BigQuery sharing listing of a **Pub/Sub topic** (subscribers get their own subscription) |

Prepare a dataset before publishing it:

- Curate it in a dedicated **sharing project and dataset**, separate from raw and working data, so that IAM on the sharing dataset cannot leak anything else.
- Document it: dataset and column descriptions, a listing description, a contact, update frequency; register business metadata in Knowledge Catalog.
- Remove or protect personal data first (Sensitive Data Protection inspection and de-identification, masking, aggregation).
- Choose the location deliberately: subscribers query the data where it is stored, and data residency rules apply to the shared dataset.

```sql
-- Export a curated table for non-BigQuery consumers
EXPORT DATA OPTIONS (
  uri = 'gs://fabrikam-published/orders_daily/*.parquet',
  format = 'PARQUET',
  overwrite = true
) AS
SELECT order_date, country, SUM(amount) AS revenue
FROM `fabrikam-share.eu_reporting.orders_eu`
GROUP BY order_date, country;
```

> **Exam trap.** Copying a dataset into each consumer's project, or exporting it every night, creates stale copies, duplicated storage costs and lost control over revocation. When consumers use BigQuery and the stem says "always up to date", "no copies" or "revoke access centrally", publish through BigQuery sharing.

<!-- section: publishing-reports | objectives: 4.3.3 -->
## Publishing reports and visualizations

**Data Studio** (formerly Looker Studio; Data Studio Pro adds team workspaces and enterprise management) builds dashboards on data sources such as BigQuery. **Looker** is the governed BI platform: a semantic model in **LookML** defines dimensions, measures and joins once, and every Explore, Look and dashboard reuses them.

Who can see the data behind a Data Studio report is decided by the **data source credentials**:

| Credential | Effect | Use when |
| --- | --- | --- |
| **Owner's credentials** | Queries run as the data source owner; viewers need no access to BigQuery | Publishing an aggregated dashboard to people who must not query the source |
| **Viewer's credentials** | Each viewer's own access is checked; row-level security and masking apply per viewer | Each viewer must see only the data they are entitled to |
| **Service account credentials** | Queries run as a service account, not a person | The report must not depend on an employee's account, for example one who leaves the company |

Sharing the report itself is separate from data access: share with users or groups as viewer or editor, or by link. Reports can be **scheduled for email delivery** and **embedded** in web pages. Cost follows the credentials: with owner's or service account credentials, BigQuery queries run in the project of the data source, so busy public dashboards consume that project's slots or on-demand bytes; caching and BI Engine reduce it.

| Requirement | Answer |
| --- | --- |
| Self-service dashboards on a few BigQuery tables, low cost | Data Studio |
| One governed definition of metrics ("revenue", "active customer") reused across many dashboards and teams | Looker with LookML |
| Each manager sees only their own region in the same dashboard | Viewer's credentials with a BigQuery row access policy (Data Studio), or Looker access filters / user attributes |
| Dashboard stays working when its author leaves | Service account credentials, or ownership transferred to a team or shared drive |
| Interactive dashboards on BigQuery are slow and repetitive | BI Engine reservation, materialized views, pre-aggregated tables (chapter 41) |
| Executives get the dashboard by e-mail every Monday | Scheduled delivery (Data Studio email schedule or Looker schedule) |

> **Exam trap.** Owner's credentials share the **owner's** access with everyone who can open the report. Row-level security defined for individual users does not filter anything in that case, because BigQuery sees only the owner. Per-user filtering needs viewer's credentials.

<!-- section: bigquery-sharing | objectives: 4.3.4 -->
## BigQuery sharing (formerly Analytics Hub)

**BigQuery sharing** is the managed exchange for sharing BigQuery datasets and Pub/Sub topics across projects and organizations **without copying data**.

| Concept | Meaning |
| --- | --- |
| **Data exchange** | Container of listings. **Private** by default (only principals you grant can view and subscribe); **public** exchanges are visible to all authenticated Google Cloud users |
| **Listing** | A reference to one shared dataset or Pub/Sub topic, with description, documentation and contact. Private (specific users or groups) or public; public listings can be free or commercial |
| **Subscription** | The connection between publisher and subscriber; publishers can list and revoke subscriptions |
| **Linked dataset** | Created in the subscriber's project at subscription: **read-only**, no IAM needed on the source; the data stays in the publisher's storage and is always current |
| **Linked Pub/Sub subscription** | Created when subscribing to a topic listing; messages are not duplicated in the publisher's project |
| **Data egress controls** | Disable copy, clone, export, snapshot, Data Transfer Service, `CREATE TABLE AS SELECT`, `CREATE VIEW AS SELECT` and writing results to destination tables or views, on the shared data or the query results |
| **Usage metrics** | Publishers see jobs run against shared datasets, consumption by subscriber project and organization, rows and bytes processed |

Billing and limits:

- Exchanges and listings: **no additional cost**.
- Datasets: the **publisher pays storage**, the **subscriber pays queries** (on-demand or its own reservation).
- Pub/Sub topics: the publisher pays for data written, the subscriber for data read (plus any egress).
- Up to 1,000 linked datasets per shared dataset, 10,000 Pub/Sub subscriptions per shared topic.
- IAM roles keep the old name: Analytics Hub Admin (`roles/analyticshub.admin`, creates exchanges), Publisher (`roles/analyticshub.publisher`, creates listings), Listing Admin (`roles/analyticshub.listingAdmin`), Subscriber (`roles/analyticshub.subscriber`), Viewer (`roles/analyticshub.viewer`, browses and requests access).
- Shared datasets keep their row-level and column-level security, and can contain authorized views, authorized datasets and authorized routines. IAM in a linked dataset is set on the linked dataset as a whole, not on individual tables.

**Data clean rooms** are exchanges built for joint analysis: several parties contribute data and query it together, while **analysis rules** decide what can come out.

| Analysis rule | Enforces |
| --- | --- |
| **Aggregation threshold** | Each output row aggregates at least N distinct privacy units (for example customers); smaller groups are dropped. Queried with the `AGGREGATION_THRESHOLD` clause |
| **Differential privacy** | Noise and a privacy budget (epsilon, delta) so repeated queries cannot reveal individuals; differential privacy enforcement in clean rooms is GA, parameter-driven privacy budgeting is Preview |
| **List overlap** | Rows are returned only after a join on allowed columns with the other party's data (audience overlap) |
| **Join restriction** | Whether and on which columns a view must be joined (`JOIN_ALL`, `JOIN_ANY`, `JOIN_BLOCKED`, `JOIN_NOT_REQUIRED`) |

Analysis rules are set with the `privacy_policy` option of a view and can be used inside or outside a clean room.

```sql
CREATE OR REPLACE VIEW `fabrikam-share.cleanroom.purchases_v`
OPTIONS (
  privacy_policy = '{"aggregation_threshold_policy": {"threshold": 50, "privacy_unit_column": "customer_id"}}'
) AS
SELECT customer_id, campaign_id, amount FROM `fabrikam-prod.sales.purchases`;

-- What a partner can run
SELECT WITH AGGREGATION_THRESHOLD campaign_id, SUM(amount) AS revenue
FROM `partner-proj.fabrikam_cleanroom.purchases_v`
GROUP BY campaign_id;
```

| Requirement | Answer |
| --- | --- |
| Share curated, always-current datasets with many teams or partners, self-service, consumers pay | BigQuery sharing listing |
| Prevent subscribers from copying or exporting the shared data | Listing with data egress controls |
| Two companies measure campaign overlap without seeing each other's customer rows | Data clean room with list overlap or aggregation threshold rules |
| Sell a dataset | Public commercial listing with Google Cloud Marketplace |
| Share a real-time event stream with a partner | Listing of a Pub/Sub topic |
| Know which subscribers query the data and how much | Sharing usage metrics |

> **Exam trap.** A linked dataset is not a copy and cannot be written to. Subscribers who need to enrich the data write their results to their own datasets (unless egress controls forbid it). And because the subscriber pays queries, "the publisher must not pay for partners' analysis" is satisfied by sharing, not by granting partners Job User on the publisher's project.

<!-- section: key-points -->
## Key points

- Sharing rules by level: IAM on dataset or table, authorized views, datasets and routines, row access policies, policy tags and dynamic masking, egress controls, analysis rules, VPC Service Controls, domain restricted sharing.
- Authorized view: separate dataset, authorize it on the source, grant access to the view's dataset only.
- Publish curated data from a dedicated sharing project; export to Parquet/Avro only for non-BigQuery consumers; Requester Pays for public files.
- Data Studio credentials: owner's (viewers need no data access, no per-user filtering), viewer's (per-user security), service account (no dependency on a person). Looker = governed LookML metrics.
- BigQuery sharing: exchanges (private by default, or public), listings of datasets and Pub/Sub topics, read-only linked datasets, no copies, publisher pays storage, subscriber pays queries, egress controls, usage metrics, Marketplace for commercial listings; roles still `roles/analyticshub.*`.
- Data clean rooms: joint analysis under aggregation threshold, differential privacy, list overlap and join restriction rules.
