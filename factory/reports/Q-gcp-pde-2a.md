# Report Q-gcp-pde-2a (GCP-PDE, domain ingestion, objectives 2.1.1 to 2.1.4 and 2.2.1)

50 standalone questions in `content/gcp-pde/questions/ingestion/gcppde-2a-*.yaml`: 10 per objective, single 41 / multi 9
(one choose-three), difficulty 10 easy / 25 medium / 15 hard. English only, `status: draft`, no scoring NOTE (the blueprint
scores `multi` all or nothing). Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-2a-` and
`npm run content:validate -- --cert gcp-pde --prefix gcppde-2a-` both report 0 problem(s).

## Overlap with other batches
Before writing I compared the stems of `design/` (1a, 1b). After a first draft I found that batches 2b and 2c, written in
parallel in `ingestion/`, already tested ten of my decisions with the same answer: Managed Service for Apache Kafka for
unchanged Kafka clients, an ephemeral workflow-template cluster, STORAGE_API_AT_LEAST_ONCE, Pub/Sub ID-attribute
deduplication, a continuous query to Pub/Sub, a Cloud SQL federated query, Datastream CDC to BigQuery, Datastream private
connectivity, Dataform workflow configurations, and Dataflow for windowed aggregation of Pub/Sub events. I replaced those
ten questions. `cln-bq-subscription-unknown` now asks only for Drop unknown fields, because 2c already has the dead-letter
topic answer. Overlaps that remain on purpose, each testing a different decision:
- `tx-pubsub-bq-template` and 2b `logic-pubsub-udf` (single message transform UDF): here, the deciding requirement is a
  BigQuery error table.
- `tx-cluster-selector` and 2b `batch-workflow-template`: cluster selector versus managed cluster.
- `tx-streaming-not-scheduled`: don't schedule batch jobs for a latency of seconds.

## Pages fetched (2026-12-01) and used as references
Pub/Sub: Order messages, Cloud Storage subscriptions, BigQuery subscriptions, Create BigQuery subscriptions, Subscription
properties, quotas and limits, Configure message encryption. Dataflow: Read from Pub/Sub, Write to BigQuery, Configure
internet access and firewall rules, Specify a network and subnetwork, CMEK, Pub/Sub to BigQuery template. BigQuery: Load
Avro, Load CSV, Cloud SQL federated queries (read, no longer cited), CMEK (2 parts), continuous queries, scheduling queries,
primary and foreign keys, conditional expressions, string functions. Others: Managed Service for Apache Kafka overview
(read, no longer cited), Datastream overview, Private Google Access for on-premises hosts, Cloud Data Fusion private
instance, Managed Service for Apache Spark network configuration, Spark CMEK and workflow templates, Cloud Storage CMEK
(2 parts), Cloud KMS Autokey overview, Cloud SQL for MySQL CMEK, Dataform overview, and the Sensitive Data Protection
de-identification page. Introduction to loading data was read but not useful. The Dataform incremental tables page failed
twice (client_error), so no question covers incremental tables.

## Doubts and facts not fully confirmed on a fetched page
- Reference titles: for "Read from Pub/Sub to Dataflow" and "Load CSV data from Cloud Storage", the fetch returned only the
  short title. I added the site's usual suffix (`| Google Cloud Documentation`, `| BigQuery | Google Cloud Documentation`).
  Check both.
- `enc-gcs-existing-objects`: the Cloud Storage CMEK page shows `gcloud storage objects update --encryption-key` (rewrite)
  only for objects encrypted with CSEK. Rewriting objects that use Google default encryption the same way is from memory.
- `src-large-payload`: the claim that the 10 MB message size is a fixed limit, not an adjustable quota, is from memory. The
  quotas page lists it among the limits.
- `src-gzip-avro-load`: the docs confirm that gzip CSV can't be read in parallel, but not gzip JSON (option c). The claim is
  from memory.
- `src-subscription-retention`: the 10-minute maximum for the acknowledgment deadline is from memory. The retention values
  (7 days by default, up to 31 days) are confirmed.
- `net-shared-vpc`: the Dataflow page says that the "Dataflow service account" needs Compute Network User on the shared
  subnet. It doesn't say whether the worker service account also needs it, so no option grants that role to the worker
  account.
- `net-pga-missing` / `net-pga-and-nat`: the Dataflow doc requires Private Google Access whenever public IPs are disabled.
  For that reason, no option offers Cloud NAT alone as a way to reach Google APIs.
- `net-datafusion-private`: for version 6.10 and later, Google recommends Private Service Connect over VPC peering for
  private instances. The question only asks for a "private instance connected to the VPC network" and doesn't choose
  between the two.
- `tx-pubsub-bq-template`: a BigQuery subscription with a JavaScript UDF single message transform could do the light
  transformation. The answer depends on failed events having to land in a BigQuery table: the template writes them to
  `outputDeadletterTable`, while the subscription forwards them to a dead-letter topic. A reviewer may want to make that
  requirement even more explicit.
- `tx-sq-service-account`, option d: the claim that Dataform workflows run under a service account is from memory.
- `cln-pk-not-enforced`, option b: that BigQuery accepts only `NOT ENFORCED` key constraints comes from "BigQuery doesn't
  enforce primary and foreign key constraints". The exact DDL error wasn't checked.
- `cln-nullif-sentinel`: that AVG ignores NULL is standard SQL behavior, not quoted from a fetched page.
- `enc-disable-key`: the BigQuery page describes an inaccessible key (disabled or permission revoked; revocation can take up
  to an hour) but not specifically "disable every version". The Cloud SQL suspend-and-resume behavior is confirmed.
- `tx-continuous-query` was removed. Note for others: stateful operations of continuous queries (JOIN, aggregation,
  windowing) are Preview; stateless filters to Pub/Sub are fine.
