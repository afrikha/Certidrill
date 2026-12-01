Access control questions on the Associate Data Practitioner exam are about data: who can query a BigQuery dataset, who can read or write a bucket, how to give the minimum access, how to share data with another team or another company without copying it. This chapter covers least privilege with IAM, the difference between basic roles, predefined roles and permissions for BigQuery and Cloud Storage, the access control methods of Cloud Storage, and data sharing with **BigQuery sharing** (formerly Analytics Hub).

<!-- section: least-privilege | objectives: 4.1.1 -->
## Applying least privilege with IAM

An IAM **allow policy** binds **roles** (sets of permissions) to **principals** (users, groups, service accounts, domains) on a **resource**. Policies are inherited downward: organization → folder → project → dataset or bucket → table or object (for resources that support their own policies). The effective access is the union of all bindings; a grant at a higher level cannot be removed lower down.

Least privilege in practice:

| Principle | How |
| --- | --- |
| Grant the narrowest role | A predefined role for the exact job (`roles/bigquery.dataViewer`), never a basic role in production |
| At the lowest scope | Dataset, table or bucket instead of the project, when only that data is needed |
| To groups, not individuals | `group:finance-analysts@example.com`; membership changes do not require IAM changes |
| One service account per workload | A dedicated service account for each pipeline (Dataflow job, scheduled query, Airflow environment) with only the roles that pipeline needs |
| Time-bound or conditional access | IAM Conditions (`request.time`, resource name), for example access that expires at the end of an audit |
| Remove unused access | Role recommendations from the IAM recommender show permissions that were not used in the last 90 days |
| Restrict rows and columns, not only tables | Authorized views, row-level access policies, column-level access with policy tags |

Fine-grained BigQuery controls:

| Need | Feature |
| --- | --- |
| Analysts see only some columns or aggregated data, without access to the source table | **Authorized view** in a separate dataset, authorized on the source dataset |
| Many views of one team need the source | **Authorized dataset** (authorizes all views of a dataset at once) |
| Each region's managers see only their region's rows | **Row-level access policy** |
| Only HR can read the `salary` column | **Column-level access control** with policy tags (a taxonomy of tags applied to columns; readers need the Fine-Grained Reader role) |

```sql
-- Dataset-level grant with SQL (DCL)
GRANT `roles/bigquery.dataViewer`
ON SCHEMA `northwind-prod.sales_curated`
TO "group:sales-analysts@example.com";

-- Row-level security
CREATE ROW ACCESS POLICY emea_only
ON `northwind-prod.sales_curated.orders`
GRANT TO ("group:emea-managers@example.com")
FILTER USING (region = "EMEA");
```

```bash
# Dataset-level access with the bq CLI: export, edit the "access" section, apply
# (the file replaces all existing access entries of the dataset)
bq show --format=prettyjson northwind-prod:sales_curated > sales_curated.json
bq update --source sales_curated.json northwind-prod:sales_curated
```

A DCL `GRANT` accepts `SCHEMA` (dataset), `TABLE`, `VIEW`, `EXTERNAL TABLE` and `PROJECT` as the resource type.

> **Exam trap.** Granting BigQuery Data Viewer at the **project** level gives read access to every dataset of the project, including future ones. When the question says "only this dataset", grant on the dataset.

<!-- section: roles-permissions | objectives: 4.1.2 -->
## Basic roles, predefined roles and permissions for data services

| Type | Examples | Granularity | Use |
| --- | --- | --- | --- |
| **Permission** | `bigquery.tables.getData`, `bigquery.jobs.create`, `storage.objects.get` | One API action; never granted directly, only through a role | Read to understand what a role allows |
| **Basic role** | **Admin** (`roles/admin`), **Writer** (`roles/writer`), **Reader** (`roles/reader`); legacy **Owner**, **Editor**, **Viewer** (`roles/owner`, `roles/editor`, `roles/viewer`) | Thousands of permissions across all services | Avoid in production; in test environments prefer Admin/Writer/Reader, which support IAM Conditions |
| **Predefined role** | `roles/bigquery.dataViewer`, `roles/storage.objectCreator` | One service, one job | Default choice |
| **Custom role** | Your own list of permissions | Exactly what you choose | When no predefined role fits; you maintain it; defined at organization or project level (not folder) |

BigQuery predefined roles:

| Role | ID | Allows | Grant at |
| --- | --- | --- | --- |
| BigQuery Data Viewer | `roles/bigquery.dataViewer` | Read table data and metadata | Dataset, table, view (or higher) |
| BigQuery Data Editor | `roles/bigquery.dataEditor` | Read, insert, update, delete data; create and update tables and views | Dataset, table (or higher) |
| BigQuery Data Owner | `roles/bigquery.dataOwner` | Full control of a dataset, its tables and its access | Dataset (or higher) |
| BigQuery Metadata Viewer | `roles/bigquery.metadataViewer` | See datasets, tables and schemas, not the data | Dataset (or higher) |
| BigQuery Job User | `roles/bigquery.jobUser` | Run jobs, including queries, in the project | Project, folder, organization only |
| BigQuery User | `roles/bigquery.user` | Run jobs, list datasets, create new datasets | Project (or dataset) |
| BigQuery Read Session User | `roles/bigquery.readSessionUser` | Read through the Storage Read API (Spark, Dataflow connectors) | Project |
| BigQuery Admin | `roles/bigquery.admin` | Everything in BigQuery, including other users' jobs | Project |

**Running a query needs two things**: permission to run a job in a project (`bigquery.jobs.create`, from Job User or User) **and** permission to read the data (`bigquery.tables.getData`, from Data Viewer on the dataset or table). The project that runs the job pays for it.

Cloud Storage predefined roles:

| Role | ID | Allows |
| --- | --- | --- |
| Storage Object Viewer | `roles/storage.objectViewer` | List and read objects (not bucket metadata or ACLs) |
| Storage Object Creator | `roles/storage.objectCreator` | Create objects only: no read, no delete, no overwrite |
| Storage Object User | `roles/storage.objectUser` | Create, read, update and delete objects |
| Storage Object Admin | `roles/storage.objectAdmin` | Full control of objects, including their IAM |
| Storage Admin | `roles/storage.admin` | Full control of buckets and objects |

> **Exam trap.** A partner who must upload files but must never read or delete them gets **Storage Object Creator**. Object User or Object Admin would let them read and delete. The reverse case: a BigQuery export (extract job) into an existing bucket needs `storage.objects.create` **and** `storage.objects.delete`, so Object Creator isn't enough; the export documentation lists Storage Object Admin or Storage Admin.

> **Exam trap.** An analyst with Data Viewer on a dataset who gets "Access Denied: User does not have bigquery.jobs.create permission" is missing **Job User** on a project, not more dataset access.

<!-- section: storage-access | objectives: 4.1.3 -->
## Access control methods for Cloud Storage

| Method | Scope | Use when |
| --- | --- | --- |
| **IAM with uniform bucket-level access** | Bucket (and managed folders) | Default and recommended: one consistent access model, ACLs disabled |
| **Fine-grained access (ACLs)** | Individual objects | Legacy need for per-object permissions, or interoperability with Amazon S3-style ACLs |
| **Signed URL** | One object, for a limited time | Give temporary read or upload access to someone without a Google account (maximum 7 days for V4 signatures) |
| **Public access** (`allUsers` with Storage Object Viewer) | Whole bucket | Static website assets, public datasets; blocked when public access prevention applies |
| **Public access prevention** | Bucket, or project/folder/organization by policy | Guarantee that data can never be made public |
| **IAM Conditions** | Bucket, by object name prefix or time | Restrict a role to `reports/` objects or until a date (needs uniform access) |

Uniform bucket-level access facts:

- ACLs are disabled; only IAM grants access. Requests to set or read ACLs fail with `400 Bad Request`. Existing ACLs are saved and come back if you disable it.
- It can be disabled only within **90 consecutive days** of enabling; after that it is permanent. Disabling also requires that the bucket's IAM policy has no IAM conditions, that the bucket has no managed folders, and that no organization policy requires uniform bucket-level access.
- It is required for IAM Conditions on the bucket, managed folders, hierarchical namespace buckets and workforce or workload identity federation access.
- The organization policy **Require uniform bucket-level access** enforces it on new buckets.

Public access prevention facts:

- Setting **enforced** on a bucket blocks `allUsers` and `allAuthenticatedUsers` through IAM and ACLs. **Inherited** follows the organization policy constraint `storage.publicAccessPrevention`.
- Existing public grants stay in the policy but are overridden while prevention is on.

```bash
# Uniform access and public access prevention on a bucket
gcloud storage buckets update gs://northwind-raw --uniform-bucket-level-access
gcloud storage buckets update gs://northwind-raw --public-access-prevention

# Least-privilege grant to a pipeline's service account
gcloud storage buckets add-iam-policy-binding gs://northwind-raw \
  --member="serviceAccount:loader@northwind-prod.iam.gserviceaccount.com" \
  --role="roles/storage.objectCreator"

# Temporary link for an external auditor (1 hour)
gcloud storage sign-url gs://northwind-reports/q3-summary.pdf \
  --private-key-file=signer-key.json --duration=1h
```

> **Exam trap.** To share one report with an external person who has no Google account, for a few days, use a **signed URL**. Making the object public (`allUsers`) exposes it to everyone, and an IAM grant needs a Google identity.

> **Exam tip.** "Simplify access management" and "consistent permissions across all objects" point to uniform bucket-level access. "Different permissions on individual objects in the same bucket" is the only case that still points to fine-grained ACLs.

<!-- section: data-sharing | objectives: 4.1.4 -->
## Sharing data with BigQuery sharing (formerly Analytics Hub)

**BigQuery sharing** lets a publisher share BigQuery datasets (and Pub/Sub topics) with subscribers inside or outside the organization **without copying the data**.

| Concept | Meaning |
| --- | --- |
| **Data exchange** | A container of listings; **private** by default (you choose who can see and subscribe), or **public** (any authenticated Google Cloud user) |
| **Listing** | A reference to one shared dataset or topic, with its description and documentation |
| **Linked dataset** | Created in the subscriber's project when they subscribe: a **read-only** pointer to the shared dataset; data stays in the publisher's storage and is always current |
| **Data egress controls** | Publisher can prevent copy, export, clone, snapshot and some `CREATE TABLE AS SELECT` on the shared data |
| **Data clean rooms** | Exchanges for joint analysis with partners under privacy rules, without exposing the raw data |

Costs: the **publisher pays for storage**, the **subscriber pays for the queries** it runs (on-demand or capacity). Exchanges and listings have no extra charge.

Roles: Analytics Hub Admin (`roles/analyticshub.admin`, creates exchanges), Publisher (`roles/analyticshub.publisher`, creates listings), Listing Admin, Subscriber (`roles/analyticshub.subscriber`, subscribes and creates linked datasets), Viewer (browses). The role IDs keep the old product name.

When to use which sharing method:

| Requirement | Answer |
| --- | --- |
| Share curated datasets with many internal teams or external partners at scale, self-service discovery, no copies, consumers pay their own queries | **BigQuery sharing** |
| Monetize or publish a dataset to many organizations | BigQuery sharing public or commercial listing |
| Prevent partners from exporting or copying shared data | BigQuery sharing with data egress controls |
| Analyze combined data with a partner without either side seeing the other's raw rows | Data clean room |
| A few colleagues in the same project need read access to one dataset | IAM grant (Data Viewer) on the dataset |
| Expose only some columns or rows of a table | Authorized view (can itself be shared) or row-level and column-level security |
| Share files, not tables | Cloud Storage IAM or signed URLs |

> **Exam trap.** Exporting tables to Cloud Storage or copying datasets into each partner's project creates stale copies, duplicate storage costs and lost control. When the question says "always up to date", "no copies" or "consumers pay for their own queries", the answer is BigQuery sharing with linked datasets.

<!-- section: key-points -->
## Key points

- Least privilege: predefined roles, lowest scope (dataset, table, bucket), groups, one service account per pipeline, IAM Conditions, role recommendations.
- Basic roles are Admin, Writer, Reader (legacy Owner, Editor, Viewer): too broad for production. Permissions are granted only through roles. Custom roles when no predefined role fits.
- Querying BigQuery needs `bigquery.jobs.create` on a project (Job User or User) plus data access (Data Viewer) on the dataset or table.
- Storage Object Creator uploads without read or delete; Object Viewer reads and lists; Object User reads, writes and deletes.
- Cloud Storage: uniform bucket-level access (IAM only, reversible for 90 days), fine-grained ACLs per object, signed URLs for temporary access without a Google account, public access prevention to block `allUsers`.
- Authorized views, row-level access policies and policy tags restrict BigQuery data below the table level.
- BigQuery sharing (formerly Analytics Hub): exchanges, listings, read-only linked datasets, no copies, publisher pays storage, subscriber pays queries, egress controls, data clean rooms.
