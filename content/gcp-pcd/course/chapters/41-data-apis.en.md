This chapter is the code-level side of the exam: how an application connects to Cloud SQL, Firestore and Cloud Storage, how it reads and writes data safely, how it publishes and consumes Pub/Sub messages, and how it calls Google Cloud APIs (enabled services, client libraries, pagination, partial responses, batching, retries) under a service account identity without keys.

<!-- section: datastore-connections | objectives: 4.1.1 -->
## Managing connections to datastores

**Cloud SQL.** The recommended connection options encrypt traffic and authorize with IAM, so you do not manage SSL certificates or authorized networks:

| Option | What it is | When |
| --- | --- | --- |
| Cloud SQL Language Connectors | Libraries for Java, Python, Go and Node.js that open an encrypted, IAM-authorized connection from the code | Application in one of those languages; no extra process |
| Cloud SQL Auth Proxy | A local process (sidecar on GKE, embedded on Cloud Run) that the application reaches on `127.0.0.1` | Any language or driver; no code change |
| Private IP (Private Service Connect or private services access) | Internal address reachable only from VPC networks | Traffic must not use a public IP; connect directly, optionally still through a connector |
| Public IP with authorized networks | Allowlist of client IP ranges | Legacy; prefer a connector |
| IAM database authentication | Users and service accounts sign in with short-lived OAuth tokens instead of passwords | Removes database passwords; connectors and the proxy refresh tokens automatically |

Private Service Connect is the default private IP option for new projects. Cloud Run uses an embedded Auth Proxy when connecting over public IP:

```bash
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/shop/orders:v3 \
  --region=europe-west1 \
  --service-account=orders-run@example-prod.iam.gserviceaccount.com \
  --add-cloudsql-instances=example-prod:europe-west1:orders-db \
  --set-secrets=DB_PASS=orders-db-pass:4
```

The secret is pinned to version 4, as Secret Manager best practices recommend, rather than `latest`. The Cloud SQL Admin API must be enabled in the project you connect from (connectors, the Auth Proxy and Cloud Run's Cloud SQL connection use it), and the runtime service account needs **Cloud SQL Client** (`roles/cloudsql.client`); with IAM database authentication it also needs **Cloud SQL Instance User** and a database user created for it. On GKE, run the Auth Proxy as a sidecar container in the Pod and let it authenticate through Workload Identity Federation for GKE.

**Connection pooling.** Opening a database connection is expensive and instances have a `max_connections` limit.

- Create the pool **once**, at global scope (outside the request handler), and reuse it across requests.
- Size it for the platform: on Cloud Run, total connections can reach maximum instances × pool size, so cap both to stay below the database limit.
- Close or return connections promptly; set connection timeouts and retry connection errors with backoff.

> **Exam trap.** Opening a new connection inside every request handler on Cloud Run or Cloud Run functions exhausts `max_connections` under load ("too many connections"). The fix is a global pool with a small size and a limit on maximum instances, not a bigger machine tier.

**Firestore, Cloud Storage, Spanner, Bigtable.** These are reached through Cloud Client Libraries over HTTPS or gRPC with IAM, so there is no connection string. Create **one client** per process at startup and reuse it: clients hold channels, sessions (Spanner) and cached tokens. Grant the runtime identity a data role such as `roles/datastore.user` (Firestore), `roles/storage.objectUser` or `roles/storage.objectViewer` (Cloud Storage), `roles/spanner.databaseUser`, `roles/bigtable.user`. **Memorystore** is reached on a private IP from the VPC (Cloud Run through Direct VPC egress or a connector).

<!-- section: read-write-data | objectives: 4.1.2 -->
## Reading and writing data

| Requirement | Pattern |
| --- | --- |
| Upload a large file to Cloud Storage reliably | **Resumable upload** (client libraries switch to it for large objects) |
| Overwrite an object only if nobody changed it since it was read | Precondition `ifGenerationMatch` (and `ifMetagenerationMatch` for metadata) |
| Create an object only if it does not exist yet | `ifGenerationMatch=0` |
| Let a browser upload or download without a Google identity | Signed URL with a short expiry |
| Update several Firestore documents atomically after reading them | Firestore **transaction** (the client retries on contention) |
| Write several Firestore documents atomically without reading | **Batched write** |
| Firestore query filtering on several fields | Composite (manual) index (the error message links to create it) |
| Push updates to clients when a document changes | Firestore real-time listener (`onSnapshot`) |
| Strongly consistent multi-row, multi-region SQL transactions | Spanner read-write transaction |
| Reads that tolerate a few seconds of staleness with lower latency | Spanner stale read (bounded or exact staleness) |
| Atomic update in Bigtable | Single-row mutation (atomic per row only) |
| Stream rows into BigQuery at high throughput | BigQuery **Storage Write API** (rather than the legacy streaming `insertAll`) |
| Run SQL with user input in BigQuery | Parameterized query (never string concatenation) |

Preconditions make Cloud Storage writes **conditionally idempotent**, which is what makes them safe to retry:

```bash
gcloud storage cp report.csv gs://example-reports/2026/report.csv --if-generation-match=0
gcloud storage objects describe gs://example-reports/2026/report.csv --format="value(generation)"
```

> **Exam trap.** Bigtable has no multi-row transactions, and with multi-cluster replication its reads are eventually consistent. If two rows must change together or reads must be strongly consistent across regions, the answer is Spanner (or a Bigtable row-key design that keeps the data in one row).

> **Exam tip.** Hot spots come from monotonically increasing keys: avoid a timestamp prefix as the Bigtable row key or the Spanner primary key (use a hashed or reversed prefix, or a UUID v4 in Spanner).

<!-- section: messaging | objectives: 4.1.3 -->
## Publishing and consuming messages with Pub/Sub

Pub/Sub delivers **at least once** by default and does not order messages: consumers must be **idempotent** (deduplicate on a business key or the message ID).

**Publishing.** Create one publisher client and reuse it. The client batches messages (by count, bytes and delay) and returns a future per message; wait for the futures before the process exits. To keep order for an entity, set an **ordering key** on the messages and enable message ordering on the subscription: messages with the same key, published in the same region, are delivered in order.

```bash
gcloud pubsub topics create orders
gcloud pubsub topics publish orders --message='{"orderId":"A-1042"}' \
  --attribute=type=created --ordering-key=customer-77
```

**Consuming.**

| Subscription type | How | When |
| --- | --- | --- |
| Pull (StreamingPull in client libraries) | The subscriber opens a stream and acknowledges each message | Long-running workers on GKE or Compute Engine, high throughput, flow control, exactly-once |
| Push | Pub/Sub sends an HTTPS POST to an endpoint; a 2xx response acknowledges | Cloud Run services and other HTTPS endpoints, scale to zero |
| Export (BigQuery, Cloud Storage) | Pub/Sub writes directly into the resource | Landing data without subscriber code |

| Subscription property | Default | Range or note |
| --- | --- | --- |
| Acknowledgment deadline | 10 seconds | 10 to 600 seconds; client libraries extend it automatically while processing, up to a configurable maximum extension period |
| Message retention | 7 days | 10 minutes to 31 days |
| Expiration after inactivity | 31 days | Can be set to never expire |
| Retry policy | Immediate retry | Exponential backoff between 10 and 600 seconds |
| Dead-letter topic: maximum delivery attempts | 5 | 5 to 100 |
| Filter | None | On attributes only; cannot be changed after creation |

```bash
gcloud pubsub subscriptions create orders-worker --topic=orders \
  --ack-deadline=60 --enable-message-ordering \
  --dead-letter-topic=orders-dlq --max-delivery-attempts=10 \
  --min-retry-delay=10s --max-retry-delay=600s

gcloud pubsub subscriptions create orders-push --topic=orders \
  --push-endpoint=https://orders-abc123-ew.a.run.app/pubsub \
  --push-auth-service-account=pubsub-invoker@example-prod.iam.gserviceaccount.com
```

For push to a private Cloud Run service, Pub/Sub attaches an OIDC token of the push service account, which needs **Cloud Run Invoker** on the service. For dead-lettering, the Pub/Sub service agent needs Publisher on the dead-letter topic and Subscriber on the source subscription.

**Exactly-once delivery** is supported only on **pull** subscriptions (including StreamingPull), and the guarantee holds only when subscribers connect in the same region. A successful acknowledgment then guarantees no redelivery.

> **Exam trap.** Acknowledge **after** processing, not when the message arrives. Acknowledging first loses the message if the worker crashes; never acknowledging (or exceeding the deadline) causes redelivery and duplicates. A message that always fails is a "poison" message: route it with a dead-letter topic instead of letting it be redelivered forever.

> **Exam tip.** Pub/Sub fans out events to any number of subscribers that the publisher does not know. When the producer must target one specific endpoint with per-task rate limits and scheduled delivery, the answer is Cloud Tasks.

<!-- section: enable-services | objectives: 4.2.1 -->
## Enabling Google Cloud services

Every API must be enabled in the project that **consumes** it (the project that owns the credentials or the quota project), otherwise calls fail with `PERMISSION_DENIED` and the reason `SERVICE_DISABLED`, with a link to enable the API.

```bash
gcloud services list --enabled --project=example-prod
gcloud services list --available --filter="name:pubsub"
gcloud services enable pubsub.googleapis.com secretmanager.googleapis.com run.googleapis.com
gcloud services disable translate.googleapis.com
```

- Enabling requires the `serviceusage.services.enable` permission, included in **Service Usage Admin** (`roles/serviceusage.serviceUsageAdmin`) and in Owner or Editor.
- Disabling a service that other enabled services depend on fails unless you also disable the dependents (`--force` in gcloud).
- Disabling an API does not delete stored data (Cloud Storage, BigQuery continue to bill storage), but disabling Cloud Run deletes its resources and disabling the Kubernetes Engine API suspends clusters, which are deleted after 30 days.
- In infrastructure as code, enable APIs as resources (for example the Terraform `google_project_service` resource) before creating the resources that need them.

> **Exam trap.** A 403 `SERVICE_DISABLED` is fixed by enabling the API, not by granting another IAM role. A 403 that names a missing permission is the opposite case.

<!-- section: api-calls | objectives: 4.2.2 -->
## Making API calls efficiently

| Option | Use it when |
| --- | --- |
| Cloud Client Libraries | Default choice: idiomatic, use ADC, handle auth, retries with backoff, pagination iterators and gRPC where available |
| REST (JSON over HTTPS) | No client library for the language or the API; quick tests with `curl` and an access token |
| gRPC | Low latency and streaming between services; most client libraries already use it |
| APIs Explorer | Try a method from the documentation page without code |

**Restrict returned data.** Ask only for the fields you need: the `fields` query parameter (partial response) on REST, or a field mask in gRPC and in update calls (`updateMask`), which also prevents overwriting fields you did not send.

```bash
TOKEN=$(gcloud auth print-access-token)
curl -H "Authorization: Bearer $TOKEN" \
  "https://storage.googleapis.com/storage/v1/b/example-reports/o?prefix=2026/&maxResults=100&fields=items(name,size),nextPageToken"
```

**Paginate.** List methods return a page (`pageSize` or `maxResults`) and a `nextPageToken`; pass it as `pageToken` until no token comes back. Client libraries expose an iterator that fetches pages on demand. Never assume one call returns everything.

**Batch.** Some APIs accept several calls in one HTTP request. Cloud Storage takes up to 100 calls per batch (`multipart/mixed` to `https://storage.googleapis.com/batch/storage/v1`), runs them in any order, does not batch uploads or downloads, and counts each inner call against quotas. Pub/Sub publishers batch messages client-side; BigQuery prefers load jobs or the Storage Write API to many small inserts.

**Cache.** Cache responses that change rarely (configuration, reference data, access tokens: client libraries already cache tokens until expiry) in memory or in Memorystore, with a TTL or invalidation.

**Handle errors.**

| Response | Action |
| --- | --- |
| 429 `RESOURCE_EXHAUSTED`, 408, 500, 502, 503 `UNAVAILABLE`, 504 | Retry with **exponential backoff and jitter**, within a total deadline |
| 400 `INVALID_ARGUMENT`, 401, 403, 404 | Do not retry: fix the request, credentials or permissions |
| 409 / 412 precondition failed | Re-read, then decide; do not blindly repeat |

Retry only **idempotent** requests: gets and lists always are, Cloud Storage writes are when they carry a precondition such as `ifGenerationMatch`. Backoff doubles the wait (1 s, 2 s, 4 s... up to a maximum) and adds random jitter so that many clients do not retry in lockstep.

> **Exam trap.** Retrying immediately in a tight loop, or retrying on 403, amplifies an outage or hides a permission bug. Retrying a non-idempotent create without a precondition can create duplicates.

<!-- section: service-accounts | objectives: 4.2.3 -->
## Calling APIs with service accounts

Application Default Credentials (ADC) find credentials in this order:

1. The file named by the `GOOGLE_APPLICATION_CREDENTIALS` environment variable (a Workload Identity Federation configuration, or a key file, which is discouraged).
2. The file written by `gcloud auth application-default login` (local development).
3. The **attached service account**, through the metadata server: the preferred method in production on Google Cloud.

| Where the code runs | Identity to use |
| --- | --- |
| Cloud Run, Cloud Run functions, Compute Engine, App Engine | A **user-managed** service account attached to the resource, with only the roles the code needs (not the default compute service account, which may hold Editor) |
| GKE | Workload Identity Federation for GKE |
| AWS, Azure, on-premises with an OIDC or SAML identity provider, GitHub Actions | Workload Identity Federation (credential configuration file, no key) |
| Developer laptop | `gcloud auth application-default login`, optionally `--impersonate-service-account` to test with the service account's permissions |
| Outside Google Cloud with no federation possible | Service account key, as a last resort, rotated and stored in a secret manager |

```bash
gcloud iam service-accounts create orders-run --display-name="orders service runtime"
gcloud pubsub topics add-iam-policy-binding orders \
  --member=serviceAccount:orders-run@example-prod.iam.gserviceaccount.com \
  --role=roles/pubsub.publisher
gcloud auth application-default login \
  --impersonate-service-account=orders-run@example-prod.iam.gserviceaccount.com
```

| Role on the service account | Allows |
| --- | --- |
| Service Account User (`roles/iam.serviceAccountUser`) | Attach the service account to a resource (deploy a Cloud Run service or VM that runs as it) |
| Service Account Token Creator (`roles/iam.serviceAccountTokenCreator`) | Impersonate it: mint access tokens, ID tokens, sign blobs (for example to sign URLs without a key) |
| Workload Identity User (`roles/iam.workloadIdentityUser`) | Let a federated or GKE identity act as it |

Grant data roles at the narrowest resource (topic, bucket, secret) rather than the project. To call a private Cloud Run service from code, fetch an **ID token** whose audience is the service URL (client libraries and the metadata server provide it) and send it as `Authorization: Bearer`; an access token is for Google APIs.

> **Exam trap.** On Compute Engine, OAuth access scopes still limit what the attached service account can do. A VM with the default limited scopes gets 403 on an API even though IAM grants the role: use the `cloud-platform` scope and control access with IAM.

> **Exam tip.** "Avoid managing keys" or "least operational overhead for credentials" points to an attached service account, Workload Identity Federation or impersonation. A downloaded JSON key is the answer only when the stem rules all of those out.

<!-- section: key-points -->
## Key points

- Cloud SQL: language connectors or the Auth Proxy, IAM database authentication, private IP; Cloud SQL Client role; one global pool sized against `max_connections`.
- One reusable client per process for Firestore, Cloud Storage, Spanner, Bigtable and Pub/Sub.
- Preconditions (`ifGenerationMatch`) make Cloud Storage writes safe to retry; Firestore transactions read then write, batched writes only write; Bigtable is atomic per row.
- Pub/Sub: at-least-once, idempotent consumers, acknowledge after processing, ordering keys plus ordering-enabled subscription, dead-letter topic 5 to 100 attempts, exactly-once on pull only.
- `SERVICE_DISABLED` means enable the API in the consuming project.
- Client libraries first; `fields` or field masks to restrict data; follow `nextPageToken`; batch where supported; retry 429 and 5xx with exponential backoff and jitter, never 4xx permission errors.
- ADC order: environment variable, gcloud application-default file, attached service account. Prefer attached accounts, Workload Identity Federation and impersonation over keys.
