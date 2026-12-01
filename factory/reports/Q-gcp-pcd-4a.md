# Q-gcp-pcd-4a — report

48 questions in `content/gcp-pcd/questions/integration/` (prefix `gcppcd-4a-`): 4.1.1 ×12, 4.1.2 ×12, 4.1.3 ×12, 4.2.1 ×12. Types: single 38, multi 10. Difficulty: 10 easy / 23 medium / 15 hard. Validator: 0 problem(s).

## Overlap avoided
These decisions were already tested in other batches, so this batch does not repeat them: signed URLs, Pub/Sub dead-letter setup, push auth, ack deadline, retry backoff, ordering keys (basic), exactly-once, fan-out, Cloud Tasks, Eventarc, Bigtable routing for read-your-writes, Spanner stale/read-only reads, BigQuery Storage Write API, Cloud SQL Auth Proxy with IAM DB auth, AlloyDB proxy roles, ADC `set-quota-project`.

## Facts checked
Facts were checked on these docs.cloud.google.com pages: connect-run, connect-kubernetes-engine, sql-proxy, manage-connections, functions-best-practices, storage retry-strategy and request-preconditions, Firestore transactions, Bigtable writes, Spanner partitioned DML, BigQuery Storage Read API, Pub/Sub batch-messaging, flow-control, pull, filter, ordering, replay, Cloud Storage subscriptions, quotas, Service Usage enable-disable, and set-quota-project.

gcloud flags were checked against the local gcloud CLI 570 help:
- `services disable --force/--async`
- `services list --enabled/--available`
- `services operations describe`
- `pubsub subscriptions update`, which has no `--message-filter` and no `--enable-message-ordering`
- `--retain-acked-messages`, and message retention from 10 min to 31 days with a 7-day default

## Doubts
- **Reference titles.** The suffix of "About the Cloud SQL Auth Proxy | Cloud SQL for PostgreSQL | Google Cloud Documentation" and "Replay and purge messages with seek | Pub/Sub | Google Cloud Documentation" is inferred from the pattern of the site. The fetch returned only the H1.
- **`sql-run-100-per-instance`.** This question relies on the connect-run page sentence "Each Cloud Run container instance is limited to 100 database connections". The page didn't say whether this applies only to the built-in Cloud SQL connection, so the stem uses that connection.
- **`sql-connector-lazy-refresh`.** The lazy refresh recommendation for serverless is stated in the code samples of connect-run and manage-connections. The `refresh_strategy="LAZY"` parameter spelling is taken from the Python sample.
- **`consumer-project-cross-project` and `service-usage-api-disabled`.** "The API must be enabled in the service account's project (its quota project)" is inferred from set-quota-project, which says the service account's project is the quota project. The enable-disable page also says a request fails when the Service Usage API is disabled in the requesting project. No page states it in one sentence.
- **Service Usage roles.** The contents of Service Usage Consumer and Viewer could not be read: the IAM roles page was truncated. Their use as distractors relies on set-quota-project, which says Consumer provides `serviceusage.services.use`, and on the general role definitions.
- **Firestore batched writes.** The current page no longer states a 500-operation limit for batched writes, so no question uses that number.
- **Restricting services.** The org policy `gcp.restrictServiceUsage` governs runtime usage, not enablement, so it is not used.
- **`pubsub-ordering-two-regions`.** The locational endpoint `europe-west1-pubsub.googleapis.com` was not re-fetched in this session. Its format is the standard one for Pub/Sub locational endpoints.
