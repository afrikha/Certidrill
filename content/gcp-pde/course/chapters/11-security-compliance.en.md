Security and governance questions on the Data Engineer exam are about data, not networks: who can query which dataset, which columns a group sees in clear, which key protects a table, where a dataset is stored, how PII is removed before analysts see it, and how projects and datasets are laid out so that access, cost and environments stay under control. The right answer is almost always the narrowest control that meets the requirement, applied at the right level of the resource hierarchy, without copying data.

<!-- section: iam-org-policies | objectives: 1.1.1 -->
## IAM and organization policies for data platforms

IAM allow policies are inherited downward: organization → folder → project → dataset → table or view. Effective access is the union of all grants; a grant made on the project can't be removed on one dataset. Least privilege therefore means a **predefined role**, granted to a **group** or a **dedicated service account**, on the **lowest resource** that covers the need.

| Role | ID | Gives | Typical scope |
| --- | --- | --- | --- |
| BigQuery Data Viewer | `roles/bigquery.dataViewer` | Read tables, views and metadata | Dataset or table |
| BigQuery Data Editor | `roles/bigquery.dataEditor` | Read and modify data, create tables | Dataset |
| BigQuery Data Owner | `roles/bigquery.dataOwner` | Manage the dataset and its access | Dataset |
| BigQuery Job User | `roles/bigquery.jobUser` | Run jobs (queries, loads) in a project | Project |
| BigQuery User | `roles/bigquery.user` | Run jobs, list and create datasets | Project |
| BigQuery Read Session User | `roles/bigquery.readSessionUser` | Read through the Storage Read API (Spark, Dataflow connectors) | Project |
| Dataflow Worker | `roles/dataflow.worker` | Lets the worker service account run Dataflow work items | Project |
| Pub/Sub Subscriber / Publisher | `roles/pubsub.subscriber`, `roles/pubsub.publisher` | Consume or publish on one subscription or topic | Subscription, topic |

Running a query needs two grants: `bigquery.jobs.create` in the project that runs and pays for the job (Job User), and read access to the data (Data Viewer on the dataset or table). This is what makes the **separate compute and storage projects** pattern work: analysts run jobs in their team's project and read data in a central data project.

Each pipeline runs as its own **user-managed service account** (Dataflow worker service account, Managed Service for Apache Spark VM service account, Airflow environment service account) with only the roles that pipeline needs. Avoid the Compute Engine default service account, which often holds Editor.

**Organization policies** restrict what can be configured, whatever IAM allows:

| Constraint | Effect for a data platform |
| --- | --- |
| `constraints/gcp.resourceLocations` | New resources (datasets, buckets, clusters) only in allowed locations, for example `in:eu-locations` |
| `constraints/iam.allowedPolicyMemberDomains` (legacy) or the managed constraint `constraints/iam.managed.allowedPolicyMembers` | Domain restricted sharing: IAM grants only to identities of your own organization; the legacy constraint is enforced by default on organizations created on or after May 3, 2024 |
| `constraints/gcp.restrictNonCmekServices` | Listed services (for example `bigquery.googleapis.com`) must use CMEK |
| `constraints/gcp.restrictCmekCryptoKeyProjects` | CMEK keys may come only from the listed key projects |
| `constraints/storage.publicAccessPrevention` | No bucket can be made public |
| `constraints/iam.disableServiceAccountKeyCreation` | No downloadable service account keys |

**VPC Service Controls** complement IAM: a perimeter around the projects that hold BigQuery, Cloud Storage and Pub/Sub blocks API calls from outside it, even with valid credentials, which stops copying data to a project outside the perimeter.

> **Exam trap.** Granting Data Viewer on the project gives read access to every current and future dataset in it. "Only the `finance_curated` dataset" means a dataset-level grant. And an analyst who gets "User does not have bigquery.jobs.create permission" needs Job User on a project, not more data access.

<!-- section: encryption-keys | objectives: 1.1.2 -->
## Data security: encryption and key management

All data at rest is encrypted by default with Google-managed keys, and all traffic between Google services is encrypted in transit. You add control only when a requirement asks for it:

| Requirement | Answer |
| --- | --- |
| No specific requirement | Google default encryption: nothing to configure |
| Control rotation, disable or destroy the key, audit every key use | **CMEK**: a Cloud KMS key in your project |
| Keys in a FIPS 140-2 Level 3 hardware module | CMEK with protection level `HSM` (Cloud HSM) |
| Keys must stay outside Google Cloud | Cloud External Key Manager (Cloud EKM), with Key Access Justifications |
| Create CMEK keys automatically for every new resource | Cloud KMS Autokey |
| Encrypt individual column values inside BigQuery, per customer | BigQuery AEAD functions with Cloud KMS-wrapped keysets |
| Tokenize identifiers so they can still be joined | Sensitive Data Protection deterministic encryption (see the next section) |

How CMEK works for data services: the **service agent** of each product (BigQuery, Dataflow, Pub/Sub, Cloud Storage, Managed Service for Apache Spark) needs **Cloud KMS CryptoKey Encrypter/Decrypter** (`roles/cloudkms.cryptoKeyEncrypterDecrypter`) on the key. The key's location must match the resource: a dataset in the `EU` multi-region needs a key in `europe`, a dataset in `europe-west3` needs a key in `europe-west3`.

```bash
# Default CMEK key for every new table of a dataset
bq mk --dataset \
  --default_kms_key=projects/kms-prj/locations/europe-west3/keyRings/data/cryptoKeys/bq-sales \
  --location=europe-west3 analytics-prd:sales

# Change the key of an existing table
bq update \
  --destination_kms_key=projects/kms-prj/locations/europe-west3/keyRings/data/cryptoKeys/bq-sales-2 \
  analytics-prd:sales.orders

# Pub/Sub topic and Dataflow job protected by CMEK
gcloud pubsub topics create orders \
  --topic-encryption-key=projects/kms-prj/locations/europe-west3/keyRings/data/cryptoKeys/ps-orders
gcloud dataflow flex-template run orders-stream --region=europe-west3 \
  --template-file-gcs-location=gs://tpl-prd/orders.json \
  --dataflow-kms-key=projects/kms-prj/locations/europe-west3/keyRings/data/cryptoKeys/df-orders
```

Key states matter: **disabling** a key version makes the protected data unreadable until it is re-enabled (in BigQuery, a revoked access takes effect within an hour, and a table whose key stays unavailable for 60 consecutive days may be deleted); **destroying** it makes the data unrecoverable (crypto-shredding). Rotation creates a new primary version for new writes and doesn't re-encrypt existing data. Put keys in a dedicated key project managed by a security team, so data administrators can't also manage the keys.

**Crypto-shredding per customer** in BigQuery: encrypt each customer's sensitive columns with a customer-specific keyset (`AEAD.ENCRYPT`, keysets created with `KEYS.NEW_KEYSET` and wrapped by a Cloud KMS key); deleting that keyset makes that customer's values unreadable everywhere they were copied, including backups. `DETERMINISTIC_ENCRYPT` gives the same ciphertext for the same input, so encrypted columns can still be joined.

> **Exam trap.** Customer-supplied encryption keys (CSEK) exist only for Cloud Storage and Compute Engine; BigQuery, Pub/Sub and Dataflow don't accept them. "We must manage the keys" for a data pipeline means CMEK, not CSEK.

<!-- section: pii-privacy | objectives: 1.1.3 -->
## Privacy: handling personally identifiable information

Three questions decide the design: where is the PII, who may see it in clear, and must it ever be recovered?

**Find it.** Sensitive Data Protection (formerly Cloud DLP) inspects content with built-in and custom **infoTypes** (email address, credit card number, national identifiers). **Discovery** profiles whole BigQuery projects, Cloud SQL instances and Cloud Storage buckets continuously and reports the sensitivity and risk of each table or file; profiles can feed policy tags and alerts.

**Transform it before analysts see it.** De-identification methods:

| Method | Reversible | Joinable | Use when |
| --- | --- | --- | --- |
| Redaction or replacement with the infoType name | No | No | The value is never needed |
| Character masking (`****-****-****-1234`) | No | No | Support staff need the last digits only |
| Cryptographic hash (HMAC-SHA-256) | No | Yes | Count or join users, never recover them |
| Deterministic encryption (AES-SIV) | Yes, with the key | Yes | Pseudonymize and allow a controlled re-identification |
| Format-preserving encryption (FPE-FFX) | Yes, with the key | Yes | A downstream system requires the same length and alphabet |
| Bucketing (ages 30–39) and date shifting | No | Partly | Keep analytical value, remove precision |

Pipelines apply these transformations in flight: a Dataflow pipeline calling the DLP API (Google provides a template) or a Cloud Data Fusion transformation, so raw PII never lands in the analytics dataset. Keys for reversible methods are wrapped by Cloud KMS.

**Restrict it inside BigQuery** when the clear value must stay in the table:

| Need | Feature |
| --- | --- |
| Only HR may read the `salary` column at all | **Column-level access control**: a policy tag on the column; readers need **Fine-Grained Reader** on the tag |
| Analysts see a masked value, HR sees the clear value | **Dynamic data masking**: a data policy on the policy tag with a masking rule; analysts get **Masked Reader**, HR gets Fine-Grained Reader |
| Each country manager sees only their country's rows | **Row-level access policy** |
| Partners see a subset of columns and aggregated rows without access to the base table | **Authorized view** (or an authorized dataset for many views) |

Masking rules include SHA-256 hash (deterministic, joinable), random hash (salted per query, only for data policies set directly on columns), email mask, first four or last four characters, date year mask, default masking value, nullify and custom masking routines. When several data policies apply to the same column for one user, BigQuery applies the highest-ranked rule (custom routine first, nullify last).

```sql
CREATE ROW ACCESS POLICY fr_managers
ON `analytics-prd.sales.orders`
GRANT TO ("group:sales-fr@example.com")
FILTER USING (country = "FR");
```

> **Exam trap.** Creating a de-identified copy of a table for each audience multiplies storage, goes stale and has to be secured again. When the stem says "the same table, different visibility per group", the answer is policy tags with dynamic data masking or row-level security, not copies.

<!-- section: data-sovereignty | objectives: 1.1.4 -->
## Regional considerations and data sovereignty

Location is chosen at creation and drives both residency and what can be combined:

- A **BigQuery dataset** has one location (a region such as `europe-west3` or a multi-region such as `EU`), fixed after creation. A query runs in the location of the datasets it reads; datasets in different locations can't be joined in one query. To move data, export the tables to Cloud Storage, copy the files to a bucket in the target location and load them, or use cross-region dataset replication (read-only secondary); dataset copy through BigQuery Data Transfer Service is Beta.
- A **Cloud Storage bucket** location (region, dual-region, multi-region) is also fixed. Load jobs from a bucket into BigQuery need a compatible location.
- **Pub/Sub** is global; a **message storage policy** on the topic (`--message-storage-policy-allowed-regions`) restricts where messages are stored at rest.
- **Dataflow** and **Managed Service for Apache Spark** jobs run in the region you pass (`--region`); place them next to the data to avoid egress cost and residency issues.
- **Cloud KMS** keys must be in the same location as the data they protect.

Enforcement, from lightest to strongest:

| Requirement | Control |
| --- | --- |
| New resources only in the EU | Organization policy `constraints/gcp.resourceLocations` with `in:eu-locations` (applies to new resources, not existing ones) |
| Data processed and supported only under a regional or regulatory regime, with Google personnel restrictions | **Assured Workloads** folder with the matching control package |
| See when Google staff access your content | Access Transparency logs |
| Google staff must ask before accessing content | Access Approval |
| Keys held outside Google, with a justification on every use | Cloud EKM with Key Access Justifications |

> **Exam tip.** "Data must stay in Germany" points to a regional location (`europe-west3`), not the `EU` multi-region, which spans several countries. Check every component of the option: dataset, bucket, Dataflow region, Pub/Sub storage policy and key location.

<!-- section: regulatory-compliance | objectives: 1.1.5 -->
## Legal and regulatory compliance

Google Cloud provides certified infrastructure (ISO 27001, SOC 2, PCI DSS, HIPAA-eligible services and others; reports in the Compliance Reports Manager), but compliance is shared: you configure the services, the access and the retention.

| Regulation or requirement | Design answer |
| --- | --- |
| HIPAA (US health data) | Sign the Business Associate Agreement, use only covered services (no pre-GA offerings for PHI), keep PHI out of resource names, labels, dashboards and alert configurations |
| PCI DSS (card data) | Isolate the cardholder data environment in dedicated projects and a VPC Service Controls perimeter; tokenize card numbers before analytics |
| GDPR right to erasure | Delete the person's rows with DML, remembering that time travel and fail-safe keep data for up to 14 more days; or crypto-shred per-person keysets |
| Records kept unchanged for N years (WORM) | Cloud Storage retention policy locked with Bucket Lock |
| Prove who read or changed data | Cloud Audit Logs: Admin Activity logs always on; BigQuery Data Access logs on by default; enable Data Access logs for Cloud Storage and others; route to a locked log bucket |
| Data must be deleted after N days | BigQuery table or partition expiration, Cloud Storage lifecycle rules |
| Track where regulated data flows | Knowledge Catalog data lineage for BigQuery jobs (enable the Data Lineage API per project; lineage is kept 30 days) |

> **Exam trap.** Deleting rows with `DELETE` doesn't remove them from BigQuery time travel (up to 7 days, configurable down to 2) or fail-safe (7 more days). If the requirement allows a short delay, plain deletion is enough; if the data must be unreadable at once everywhere, design crypto-shredding from the start.

<!-- section: governance-architecture | objectives: 1.1.6 -->
## Designing projects, datasets and tables for governance

The resource layout is a governance tool: IAM, billing, quotas, VPC Service Controls perimeters and organization policies all attach to it.

| Level | Decides | Design rule |
| --- | --- | --- |
| Folder | Policies shared by a business unit or environment | One folder per environment or per domain; organization policies set once |
| Project | Billing, quotas, compute (jobs, reservations assignments), perimeter membership | Separate **data projects** (storage) from **compute projects** (where teams run and pay for queries); one project per environment |
| Dataset | Location, default CMEK key, default expiration, access grants, sharing unit | Group tables by **access audience and lifecycle**: `raw`, `staging`, `curated`, `sandbox`; one sensitivity level per dataset |
| Table | Partitioning, clustering, expiration, row and column policies | Policy tags and row-level policies for exceptions inside a dataset |

A common zone layout: a **raw** (landing) dataset that only pipelines write and almost nobody reads; a **staging** dataset with a short default table expiration; a **curated** dataset that analysts read; authorized views or BigQuery sharing listings for consumers outside the team. Labels (`env`, `team`, `cost-center`) on projects, datasets and jobs feed billing reports (dataset labels reach storage billing only; table and view labels are not in billing data).

In a **data mesh**, each domain owns its projects and datasets and publishes data products; a central team owns the policy tag taxonomies, organization policies and the catalog (Knowledge Catalog), so governance is federated, not duplicated.

> **Exam tip.** When two groups need different access to the same data, first ask whether they need different **datasets** (dataset-level grants are simplest), then different **views**, and only then table-level, column-level or row-level controls.

<!-- section: multi-environment | objectives: 1.1.7 -->
## Development, test and production environments

| Practice | Why |
| --- | --- |
| One project per environment (`sales-dev`, `sales-test`, `sales-prd`) under environment folders | Separate IAM, quotas, billing and blast radius; production access isn't granted by default |
| Same code, different configuration | Pipelines take the project, dataset and bucket as parameters; nothing is hard-coded |
| Infrastructure as code (Terraform) for datasets, buckets, topics, IAM | Identical environments, reviewed changes |
| Dev and test use sampled or de-identified data | Developers never need production PII; Sensitive Data Protection can produce the de-identified copy |
| Promotion through CI/CD | Dataflow Flex Templates, Airflow DAGs and Dataform code are tested and then deployed to production by a pipeline, not by hand |
| Separate service accounts per environment | A dev pipeline can't write to production |

**Dataform** builds environments in from the start. A **release configuration** compiles a Git branch, tag or commit with **compilation overrides** (Google Cloud project ID, table prefix, schema suffix, compilation variables); a **workflow configuration** schedules the actions of a release configuration. Development **workspaces** use workspace compilation overrides; setting the schema suffix to `${workspaceName}` gives each developer their own datasets. Results compiled with workspace overrides can't be scheduled.

```yaml
# workflow_settings.yaml (shared by every environment)
defaultProject: sales-dev
defaultLocation: europe-west3
defaultDataset: sales
defaultAssertionDataset: dataform_assertions
vars:
  sample_rows: "1000"
```

> **Exam trap.** Separate datasets in one project (`sales_dev`, `sales_prd`) don't isolate environments: a project-level role or a quota problem in development reaches production. "Prevent developers from affecting production" means separate projects.

<!-- section: key-points -->
## Key points

- Predefined roles, to groups and dedicated service accounts, on the narrowest resource; queries need Job User in a project plus Data Viewer on the data.
- Organization policies restrict configuration (`gcp.resourceLocations`, domain restricted sharing, `gcp.restrictNonCmekServices`); VPC Service Controls stop exfiltration through APIs.
- CMEK: the service agent needs Encrypter/Decrypter, the key location matches the data; disabled key = unreadable, destroyed key = crypto-shredded; CSEK isn't available for BigQuery.
- PII: discover with Sensitive Data Protection, de-identify in the pipeline (hash, AES-SIV, FPE, masking, bucketing), or restrict in BigQuery with policy tags, dynamic data masking, row-level policies and authorized views.
- Locations are fixed at creation; datasets in different locations can't be joined in one query; a single-country requirement needs a region, not a multi-region.
- Compliance is shared: BAA, Bucket Lock, audit logs, expirations, lineage; time travel and fail-safe delay physical deletion.
- Layout: data projects and compute projects, datasets by audience and lifecycle, one project per environment, promotion through CI/CD, Dataform release configurations with overrides.
