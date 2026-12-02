Cloud-native applications are sets of services that talk through APIs and events. This chapter covers how to build and expose REST and gRPC APIs, how to add authentication, rate limiting and observability with API Gateway or Apigee, how to decouple services with Pub/Sub and Eventarc, how to release a new revision gradually, and how to choose between Workflows, Cloud Tasks and Cloud Scheduler to orchestrate calls. Exam stems name the interaction (one-to-many, deferred, scheduled, multi-step) and the decision follows from it.

<!-- section: rest-grpc-apis | objectives: 1.1.7 -->
## Creating and deploying REST and gRPC APIs

| | HTTP REST (JSON) | gRPC |
| --- | --- | --- |
| Contract | OpenAPI document | Protocol Buffers `.proto` file |
| Transport | HTTP/1.1 or HTTP/2 | HTTP/2 only |
| Payload | Text JSON, readable, larger | Binary protobuf, compact, faster to parse |
| Streaming | Not native (use WebSockets or server-sent events) | Client, server and bidirectional streaming |
| Best for | Public APIs, browsers, partners | Internal service-to-service calls, low latency, polyglot clients generated from the `.proto` |

REST design rules the exam expects: resources as nouns (`/v1/orders/42`), HTTP methods with their semantics (GET safe, PUT and DELETE idempotent, POST not idempotent), correct status codes (400 client error, 401 unauthenticated, 403 forbidden, 404, 409 conflict, 429 too many requests, 503 unavailable), pagination with a page token, and a version in the path (`/v1/`, `/v2/`) so that breaking changes don't break existing clients. Google's own APIs follow the API Improvement Proposals (AIPs, which now hold the former design guide). For concurrency control, a resource carries an `etag`; an update that sends a stale `etag` is rejected with `ABORTED` (AIP-154), so the client rereads and retries.

Both API styles deploy to Cloud Run or GKE. A gRPC server on Cloud Run must accept HTTP/2 cleartext (h2c); deploy it with `--use-http2`. Cloud Run supports streaming gRPC, within the request timeout.

```bash
gcloud run deploy inventory-grpc \
  --image=europe-west1-docker.pkg.dev/example-prod/apps/inventory:2.0.1 \
  --region=europe-west1 --use-http2 --no-allow-unauthenticated
```

On GKE, an Application Load Balancer reaches gRPC backends when the backend protocol is HTTP/2 (Service annotation `cloud.google.com/app-protocols` or the Gateway's `appProtocol`), and the health check must match.

> **Exam trap.** A gRPC service deployed to Cloud Run without `--use-http2` receives HTTP/1 requests and fails with protocol errors. Increasing the timeout or the concurrency doesn't help.

<!-- section: api-management | objectives: 1.1.8 -->
## Rate limiting, authentication and observability with API Gateway and Apigee

| Need | API Gateway | Apigee |
| --- | --- | --- |
| Positioning | Lightweight managed gateway for serverless backends (Cloud Run, Cloud Run functions, App Engine) | Full API management platform for internal, partner and public APIs |
| API definition | OpenAPI 2.0 document, `x-google-backend` names the backend | API proxies with policies (XML), API products |
| Authentication | API keys, JWT (Google ID tokens, Firebase, Auth0 or any issuer with a JWKS) | VerifyAPIKey, OAuthV2, VerifyJWT, SAML policies |
| Rate limiting | Per-minute quotas per consumer project, identified by an API key, in the OpenAPI document (the quota configuration is documented as Beta) | SpikeArrest (caps bursts at a rate) and Quota (counts calls per app or developer over an interval) |
| Observability | Request logs, latency, traffic and error metrics in Cloud Logging and Monitoring | Built-in API analytics, plus Cloud Logging |
| Extras | Simple and cheap to operate | Developer portal, monetization, mediation and transformation, Advanced API Security, hybrid deployment |

An API Gateway definition maps paths to a backend and declares security:

```yaml
swagger: "2.0"
info:
  title: orders-api
  version: "1.0.0"
schemes:
- https
x-google-backend:
  address: https://orders-abc123-ew.a.run.app
paths:
  /v1/orders:
    get:
      operationId: listOrders
      security:
      - api_key: []
      responses:
        "200":
          description: OK
securityDefinitions:
  api_key:
    type: apiKey
    name: key
    in: query
```

```bash
gcloud api-gateway api-configs create orders-v1 --api=orders-api --openapi-spec=openapi.yaml \
  --backend-auth-service-account=gateway-sa@example-prod.iam.gserviceaccount.com
gcloud api-gateway gateways create orders-gw --api=orders-api --api-config=orders-v1 --location=europe-west1
```

The gateway calls the private Cloud Run backend with an ID token of its backend service account, which needs `roles/run.invoker` on the service: the backend stays `--no-allow-unauthenticated`.

**Apigee rate limiting.** SpikeArrest protects the backend from sudden bursts (for example `30ps`; requests over the rate get HTTP 429). Apigee organizations should set `UseEffectiveCount` to `true`: counts are synchronized across message processors with a sliding window and bursts are allowed within the rate. The default `false` (token bucket that smooths traffic into smaller intervals) isn't supported for Apigee organizations. Without an `Identifier`, one limit applies to all requests of the proxy. Quota enforces a business allowance per consumer (for example 10,000 calls per day per developer app, often taken from the API product). Use both: SpikeArrest for protection, Quota for contracts.

> **Exam trap.** API keys identify a calling project or app; they don't authenticate a user. When the stem requires end-user identity, choose JWT or OAuth 2.0 validation at the gateway. When it requires a developer portal, monetization or per-developer quotas from API products, the answer is Apigee, not API Gateway.

<!-- section: async-events | objectives: 1.1.9 -->
## Asynchronous and event-driven integration with Pub/Sub and Eventarc

**Pub/Sub** decouples publishers from subscribers. Each subscription receives every message of its topic: one subscription per consumer service gives fan-out. Delivery is **at least once** by default, so consumers must be idempotent.

| Subscription type | Behavior | Choose when |
| --- | --- | --- |
| Pull | The subscriber requests messages (streaming pull in client libraries) and acknowledges them | High throughput, flow control, exactly-once delivery (pull only, subscribers in the same region), workers on GKE or Compute Engine |
| Push | Pub/Sub sends each message as an HTTPS POST; a 2xx response acknowledges it | Cloud Run or any HTTPS endpoint, scale to zero; authenticate with an OIDC token |
| BigQuery, Cloud Storage | Pub/Sub writes messages directly to a table or bucket | Ingestion without code |

| Setting | Default and range |
| --- | --- |
| Acknowledgment deadline | 10 seconds, up to 600 seconds (extended by client libraries) |
| Message retention on the subscription | 7 days, 10 minutes to 31 days |
| Retry policy | Retry immediately (default) or exponential backoff, maximum 600 seconds |
| Dead-letter topic, maximum delivery attempts | 5 by default, 5 to 100 |
| Ordering | Off; with ordering enabled, messages with the same ordering key are delivered in order |
| Filter | On message attributes only; can't be changed after creation |

```bash
gcloud pubsub topics create orders
gcloud pubsub topics create orders-dead-letter
gcloud pubsub subscriptions create orders-to-billing --topic=orders \
  --push-endpoint=https://billing-abc123-ew.a.run.app/pubsub \
  --push-auth-service-account=pubsub-push@example-prod.iam.gserviceaccount.com \
  --dead-letter-topic=orders-dead-letter --max-delivery-attempts=10 \
  --min-retry-delay=10s --max-retry-delay=600s
```

For the dead-letter topic to work, the Pub/Sub service agent (`service-PROJECT_NUMBER@gcp-sa-pubsub.iam.gserviceaccount.com`) needs `roles/pubsub.publisher` on the dead-letter topic and `roles/pubsub.subscriber` on the source subscription. The push service account needs `roles/run.invoker` on the receiving service.

**Eventarc** routes events from Google sources (direct events such as Cloud Storage object finalized, any API call through Cloud Audit Logs, Pub/Sub messages) and third parties to a destination, in **CloudEvents** format. Eventarc Standard uses triggers that filter on event type and attributes and deliver to Cloud Run, Cloud Run functions, Workflows, GKE services or internal HTTP endpoints; delivery is at least once, with exponential backoff, a 24-hour default retention and no ordering guarantee. Eventarc Advanced adds a central bus, transformations and cross-project delivery.

```bash
gcloud eventarc triggers create invoice-uploaded --location=europe-west1 \
  --destination-run-service=invoice-parser --destination-run-region=europe-west1 \
  --event-filters="type=google.cloud.storage.object.v1.finalized" \
  --event-filters="bucket=example-invoices-raw" \
  --service-account=eventarc-trigger@example-prod.iam.gserviceaccount.com
```

The trigger's service account needs `roles/eventarc.eventReceiver` and `roles/run.invoker`; for Cloud Storage direct events, the Cloud Storage service agent needs `roles/pubsub.publisher`.

> **Exam trap.** Duplicates are normal with Pub/Sub and Eventarc. "Each payment must be processed only once" is solved by idempotent handlers (deduplicate on an ID stored in a database) or by exactly-once delivery on a pull subscription, not by lowering the retry count. A push endpoint that takes longer than the acknowledgment deadline gets the message again.

<!-- section: traffic-splitting | objectives: 1.1.13 -->
## Traffic splitting, gradual rollouts and rollbacks

Every Cloud Run deployment creates a revision. By default the new revision gets 100 % of traffic; deploy with `--no-traffic` to test it first.

```bash
# Deploy a revision that receives no traffic, reachable at its own tag URL
gcloud run deploy checkout --image=europe-west1-docker.pkg.dev/example-prod/apps/checkout:3.2.0 \
  --region=europe-west1 --no-traffic --tag=canary
# https://canary---checkout-abc123-ew.a.run.app reaches only that revision

# Send 10 % of production traffic to it
gcloud run services update-traffic checkout --region=europe-west1 --to-tags=canary=10

# Promote it, or roll back to a known revision
gcloud run services update-traffic checkout --region=europe-west1 --to-latest
gcloud run services update-traffic checkout --region=europe-west1 --to-revisions=checkout-00041-abc=100
```

| Strategy | Cloud Run | GKE |
| --- | --- | --- |
| Test before any user traffic | `--no-traffic` with `--tag` | Separate Deployment and Service, internal route |
| Canary, gradual rollout | `update-traffic --to-tags` or `--to-revisions` percentages, increase step by step, or Cloud Deploy canary (services, not jobs) | Gateway API `HTTPRoute` with weighted `backendRefs`, or Cloud Deploy canary |
| Rollback | `update-traffic` to the previous revision (routing changes immediately, no rebuild) | Shift weights back, or `kubectl rollout undo deployment/checkout` |
| A/B testing on a user attribute | Not header-based; random split by percentage | `HTTPRoute` match on a header or cookie |
| Blue/green | Two revisions, switch 100 % at once | Two Deployments, switch the Service selector or the route |

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: checkout
spec:
  parentRefs:
  - name: external-gateway
  rules:
  - matches:
    - headers:
      - name: x-beta-user
        value: "true"
    backendRefs:
    - name: checkout-v2
      port: 8080
  - backendRefs:
    - name: checkout-v1
      port: 8080
      weight: 90
    - name: checkout-v2
      port: 8080
      weight: 10
```

A Deployment's rolling update (`maxSurge`, `maxUnavailable`) replaces Pods progressively but doesn't let you hold a fixed percentage of traffic: for a real canary on GKE, run two Deployments and split at the route.

> **Exam trap.** On Cloud Run, rolling back doesn't need a new build or deployment: revisions are immutable and kept, so `update-traffic` to the previous revision is the fastest rollback. With session affinity enabled on some revisions, the observed split differs from the configured percentages.

<!-- section: orchestration | objectives: 1.1.14 -->
## Orchestrating services with Workflows, Eventarc, Cloud Tasks and Cloud Scheduler

| Requirement | Product |
| --- | --- |
| Run a sequence of calls with conditions, retries, parallel branches, waits or human approval; keep state between steps | Workflows |
| React to an event (file uploaded, row changed through an audit log, message published) by calling one destination | Eventarc |
| Hand off work to one known endpoint, later or at a controlled rate, with retries and deduplication | Cloud Tasks |
| Trigger an endpoint, a Pub/Sub topic or a workflow on a cron schedule | Cloud Scheduler |
| Broadcast an event to several independent consumers | Pub/Sub |

**Workflows** executions last up to one year, with up to 100,000 steps and 512 KB of variables per execution. Steps call HTTP endpoints (with `auth: type: OIDC` for Cloud Run) or connectors to Google Cloud APIs, and can wait for an external event with callbacks.

```yaml
main:
  params: [order]
  steps:
  - reserveStock:
      try:
        call: http.post
        args:
          url: https://inventory-abc123-ew.a.run.app/reserve
          auth:
            type: OIDC
          body: ${order}
        result: reservation
      retry: ${http.default_retry}
  - charge:
      call: http.post
      args:
        url: https://payments-abc123-ew.a.run.app/charge
        auth:
          type: OIDC
        body:
          orderId: ${order.id}
          amount: ${order.total}
      result: payment
  - done:
      return: ${payment.body}
```

**Cloud Tasks** queues are regional. Each task targets one HTTP endpoint and can carry an OIDC token; the queue controls the dispatch rate (up to 500 tasks per second per queue), concurrency and retries. Tasks can be scheduled up to 30 days ahead, are up to 1 MiB, and the HTTP dispatch deadline is 10 minutes by default, 30 minutes maximum. Naming a task deduplicates it.

```bash
gcloud tasks queues create email-queue --location=europe-west1 \
  --max-dispatches-per-second=20 --max-concurrent-dispatches=10 \
  --max-attempts=5 --min-backoff=2s --max-backoff=300s
gcloud tasks create-http-task --queue=email-queue --location=europe-west1 \
  --url=https://mailer-abc123-ew.a.run.app/send --method=POST \
  --oidc-service-account-email=tasks-invoker@example-prod.iam.gserviceaccount.com \
  --body-content='{"orderId":"42"}'
```

**Cloud Scheduler** runs jobs on a unix-cron schedule in a chosen time zone, with retries. For a private Cloud Run target, give the job a service account and an OIDC token.

```bash
gcloud scheduler jobs create http nightly-report --location=europe-west1 \
  --schedule="0 2 * * *" --time-zone="Europe/Paris" \
  --uri=https://reports-abc123-ew.a.run.app/run --http-method=POST \
  --oidc-service-account-email=scheduler-invoker@example-prod.iam.gserviceaccount.com
```

A common combination: Cloud Scheduler starts a workflow every night; the workflow calls several services and creates Cloud Tasks for per-customer work; Eventarc starts another workflow when the report lands in Cloud Storage.

> **Exam trap.** Cloud Tasks is explicit invocation: the producer chooses the endpoint of each task. Pub/Sub is implicit: the publisher doesn't know who consumes. "Limit calls to a partner API to 10 per second" is a Cloud Tasks queue setting, not a Pub/Sub feature. "Every night at 02:00" is Cloud Scheduler, not a Cloud Tasks schedule time.

<!-- section: key-points -->
## Key points

- REST for public and browser clients, gRPC for internal low-latency calls; gRPC on Cloud Run needs `--use-http2`.
- API Gateway: OpenAPI 2.0, API keys, JWT, quotas, simple serverless fronting. Apigee: API products, SpikeArrest and Quota, analytics, developer portal, monetization.
- Pub/Sub is at least once: idempotent consumers, dead-letter topics with service agent permissions, exponential backoff retry policy.
- Push subscriptions suit Cloud Run; pull subscriptions give flow control and exactly-once delivery.
- Eventarc delivers CloudEvents to one destination per trigger; its service account needs `eventarc.eventReceiver` and `run.invoker`.
- Cloud Run: `--no-traffic --tag` to test, `update-traffic` to split, promote and roll back without rebuilding.
- GKE canaries and header-based A/B tests use weighted `HTTPRoute` rules.
- Workflows for multi-step orchestration, Cloud Tasks for rate-controlled explicit calls, Cloud Scheduler for cron, Pub/Sub for fan-out.
