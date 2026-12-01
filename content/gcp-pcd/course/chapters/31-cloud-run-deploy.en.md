Cloud Run runs containers without servers to manage, and it can build them for you from source. Most Cloud Run services in exam scenarios are not called only by browsers: they receive events from Cloud Storage, Pub/Sub or audit logs through Eventarc or Pub/Sub push subscriptions, and they expose versioned APIs behind Apigee or API Gateway. Questions ask for the deploy command, the trigger and its service account roles, how the receiver must answer, and how to publish and protect an API version with the least effort.

<!-- section: source-deploy | objectives: 3.1.1 -->
## Deploying applications from source code

`gcloud run deploy --source` uploads the source directory, builds a container image with **Cloud Build**, stores it in Artifact Registry and deploys a new revision, in one command.

```bash
# Service from source: Dockerfile if present, otherwise Google Cloud buildpacks
gcloud run deploy orders --source . --region=europe-west1 --no-allow-unauthenticated

# Function from source: the entry point and the runtime base image
gcloud run deploy resize-image --source . --function=resize \
  --base-image=nodejs24 --region=europe-west1
```

- **Build detection**: if a `Dockerfile` is in the source directory, it is used; otherwise **buildpacks** detect the language, install dependencies and build on a Google-managed base image. Deploying from source is a convenience: for full control of the build, use your own `cloudbuild.yaml` and deploy with `--image`.
- **Image storage**: images go to an Artifact Registry repository named **`cloud-run-source-deploy`** in the deployment region, created automatically if missing.
- **Upload filtering**: `.gcloudignore` (or `.gitignore` when no `.gcloudignore` exists) excludes files from the upload; keep `.env` files and keys out. Once a `.gcloudignore` exists, the `.gitignore` rules apply only if it contains the line `#!include:.gitignore`.
- **Cloud Run functions**: a function is a Cloud Run service deployed from source with `--function` (the entry point in code) and `--base-image` (runtime such as `nodejs24` or `python314`). `gcloud functions deploy` remains for existing functions and backward compatibility. With `--base-image`, `--automatic-updates` lets Google patch the base image of a source-built service or function without a rebuild, a redeploy or a new revision; an image built from a single-stage Dockerfile isn't eligible.
- **Deploy without build**: `gcloud beta run deploy --no-build` runs prebuilt, self-contained source on a base image without Cloud Build. It is **Preview**.

Roles for a source deployment:

| Principal | Roles |
| --- | --- |
| Developer running the command | Cloud Run Source Developer (`roles/run.sourceDeveloper`) and Service Usage Consumer on the project; Service Account User on the service's runtime identity |
| Build service account (Compute Engine default service account unless changed) | Cloud Run Builder (`roles/run.builder`) on the project |
| Runtime service account of the service | Only what the code calls (a user-managed account, not the default compute account) |

Each deploy creates an immutable **revision**. By default the new revision takes 100 % of traffic; add `--no-traffic` (with `--tag`) to deploy it without sending users to it.

> **Exam trap.** "Deploy from source" does not mean Cloud Run runs the source code: an image is always built (except the Preview no-build mode) and stored in Artifact Registry. A failed source deploy is often a Cloud Build permission problem on the build service account, not a Cloud Run one.

<!-- section: event-triggers | objectives: 3.1.2 -->
## Invoking Cloud Run services with Eventarc and Pub/Sub

| Need | Mechanism |
| --- | --- |
| React to a Cloud Storage object upload, a Firestore change or another direct Google event | **Eventarc trigger** with the event type and filters |
| React to an administrative action on almost any Google Cloud service (for example a VM created, a BigQuery job inserted) | Eventarc trigger on **Cloud Audit Logs** (`google.cloud.audit.log.v1.written`, filters `serviceName`, `methodName`) |
| Process messages published to a Pub/Sub topic | **Pub/Sub push subscription** to the service URL, or an Eventarc trigger with event type `google.cloud.pubsub.topic.v1.messagePublished` |
| Run a task on a schedule | Cloud Scheduler calling the service with an OIDC token |
| Explicit, rate-controlled calls to one handler | Cloud Tasks HTTP target |

**Eventarc trigger from Cloud Storage.** The bucket must be in the same project and the same region or multi-region as the trigger.

```bash
gcloud eventarc triggers create invoice-uploaded \
  --location=europe-west1 \
  --destination-run-service=invoice-processor \
  --destination-run-region=europe-west1 \
  --event-filters="type=google.cloud.storage.object.v1.finalized" \
  --event-filters="bucket=example-invoices-eu" \
  --service-account=eventarc-invoices@example-prod.iam.gserviceaccount.com
```

Permissions for this trigger:

| Principal | Role |
| --- | --- |
| Trigger service account | Eventarc Event Receiver (`roles/eventarc.eventReceiver`) on the project; Cloud Run Invoker (`roles/run.invoker`) on the service, because the service doesn't allow unauthenticated calls |
| Cloud Storage service agent (`gcloud storage service-agent`) | Pub/Sub Publisher (`roles/pubsub.publisher`), since Eventarc delivers Cloud Storage events through Pub/Sub |
| Pub/Sub service agent | Service Account Token Creator only in projects where Pub/Sub was enabled on or before 2021-04-08 (granted by default afterwards) |

A new trigger can take up to two minutes to start delivering events.

**Eventarc trigger from an existing Pub/Sub topic**: `--event-filters="type=google.cloud.pubsub.topic.v1.messagePublished"` with `--transport-topic=projects/PROJECT/topics/TOPIC` (omit it and Eventarc creates a topic). The topic must be in the trigger's project, and the event type can't be changed after creation.

**Eventarc trigger from Firestore**: create the trigger in the same location as the Firestore database, and filter documents with `--event-filters-path-pattern` (`document=orders/*` matches one path segment, `**` matches zero or more).

**Pub/Sub push subscription.** Pub/Sub sends each message as an HTTP `POST` to the endpoint and attaches an OIDC token for the service account you name; Cloud Run validates the token, and that service account needs Cloud Run Invoker on the service.

```bash
gcloud iam service-accounts create pubsub-invoker
gcloud run services add-iam-policy-binding order-worker --region=europe-west1 \
  --member=serviceAccount:pubsub-invoker@example-prod.iam.gserviceaccount.com \
  --role=roles/run.invoker
gcloud pubsub subscriptions create order-worker-push --topic=orders \
  --push-endpoint=https://order-worker-abc123-ew.a.run.app/ \
  --push-auth-service-account=pubsub-invoker@example-prod.iam.gserviceaccount.com \
  --ack-deadline=600 \
  --dead-letter-topic=orders-dead-letter --max-delivery-attempts=10 \
  --min-retry-delay=10s --max-retry-delay=600s
```

| Eventarc trigger | Direct Pub/Sub push subscription |
| --- | --- |
| Many Google event sources with filters, one model for all | Pub/Sub messages only |
| CloudEvents format, event metadata in `ce-*` headers | Pub/Sub JSON envelope (or unwrapped payload with `--push-no-wrapper`) |
| Underlying Pub/Sub subscription managed by Eventarc | You configure ack deadline, retry policy, dead-letter topic, filters, ordering |

> **Exam trap.** Deploying the receiver with `--allow-unauthenticated` "so that Pub/Sub can reach it" is wrong: keep `--no-allow-unauthenticated` and give the push (or trigger) service account `roles/run.invoker` on that service only.

<!-- section: event-receivers | objectives: 3.1.3 -->
## Configuring event receivers

The receiver is an ordinary HTTP handler in a Cloud Run service; how it parses the request and what status it returns decide delivery.

**Request formats.**

- **Eventarc** sends a CloudEvent as an HTTP `POST` to `/` (or to `--destination-run-path`). Attributes are headers: `ce-id`, `ce-source`, `ce-type`, `ce-subject`, `ce-time`. For Cloud Storage events the body is the object's metadata JSON (bucket, name, size, contentType); for Pub/Sub events the body contains the `message` (base64 `data`, `attributes`, `messageId`) and the `subscription`. The CloudEvents SDKs and Google event type libraries parse them.
- **Pub/Sub push** sends a JSON envelope:

```json
{
  "message": {
    "data": "eyJvcmRlcklkIjoiQTE3In0=",
    "attributes": { "source": "web" },
    "messageId": "13579",
    "publishTime": "2026-11-30T09:15:00Z"
  },
  "subscription": "projects/example-prod/subscriptions/order-worker-push"
}
```

Decode `message.data` from base64. With `--push-no-wrapper`, the body is the raw payload and attributes arrive as headers.

**Acknowledgement and retries.**

| Receiver response | Effect |
| --- | --- |
| `102`, `200`, `201`, `202`, `204` within the ack deadline | Message acknowledged, not delivered again |
| Other status (`400`, `429`, `500`, `503`) or timeout | Negative acknowledgement: redelivered according to the retry policy (immediate or exponential backoff between minimum and maximum delay) |
| Still failing after `--max-delivery-attempts` (5 to 100) | Moved to the dead-letter topic, if configured |

For a dead-letter topic, the Pub/Sub service agent needs Pub/Sub Publisher on the dead-letter topic and Pub/Sub Subscriber on the source subscription. Eventarc triggers that use Pub/Sub transport retry failed deliveries through their underlying subscription (configure its retry policy and dead-letter topic there); `--max-retry-attempts` accepts only `1`, which means a single delivery attempt and no retries.

**Design rules for receivers.**

- **Idempotency**: delivery is at least once for push, so the same event can arrive twice. Deduplicate on `ce-id` or `messageId`, or make the operation naturally idempotent (upsert with a key, conditional writes). Exactly-once delivery in Pub/Sub applies only to pull subscriptions.
- **Return status codes deliberately**: return `2xx` only after the work is durably done; return `4xx`/`5xx` to get a retry. For a permanently malformed event, return `2xx` (or let it reach the dead-letter topic) to stop endless retries, and log it.
- **Timeouts**: the ack deadline (10 to 600 seconds) and the Cloud Run request timeout must cover processing time; long work should be handed to Cloud Tasks, Workflows or a Cloud Run job rather than holding the request.
- **Security**: `--no-allow-unauthenticated`, and ingress set to `internal` when only Google event sources and internal callers should reach it (Pub/Sub subscriptions and Eventarc in the same project or VPC Service Controls perimeter count as internal when they call the default `run.app` URL).
- **Ordering**: with message ordering on a push subscription, Pub/Sub sends one outstanding message per ordering key at a time; a redelivery also resends the later messages of that key, even acknowledged ones, and messages forwarded to a dead-letter topic lose their order.
- **Scaling**: each event is one request; Cloud Run concurrency and maximum instances cap how fast events are processed, which also protects downstream databases.

> **Exam trap.** A handler that catches every exception and returns `200` loses messages on transient database errors; one that returns `500` for invalid JSON retries the same bad message until it expires. Retry transient failures, dead-letter or drop permanent ones.

<!-- section: api-versioning-security | objectives: 3.1.4 -->
## Versioning, exposing and securing APIs

**Versioning.** Put the major version in the path (`/v1/orders`, `/v2/orders`) or host, keep old versions running while clients migrate, and make only backward-compatible changes inside a version (add optional fields, never remove or rename). On Cloud Run, a new version can be a separate service (`orders-v2`) or a tagged revision:

```bash
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/apps/orders:2.0.0 \
  --tag=v2 --no-traffic --region=europe-west1
gcloud run services update-traffic orders --to-tags=v2=10 --region=europe-west1
```

The tag gets its own URL (`https://v2---orders-...run.app`) for testing before any user traffic moves.

**Exposing APIs: Apigee or API Gateway.**

| Requirement | Product |
| --- | --- |
| Full API management: developer portal, API products and plans, monetization, analytics, policy-based transformation, hybrid or multicloud backends | **Apigee** |
| Lightweight managed gateway in front of Cloud Run, Cloud Run functions or App Engine, defined by an OpenAPI document, API keys or JWT validation | **API Gateway** |
| Only internal service-to-service calls | Cloud Run IAM (`roles/run.invoker`) and internal ingress, no gateway |

**Apigee concepts.**

- An **API proxy** decouples the public interface from the backend: its base path (`/v1/orders`) carries the version, and **revisions** of the proxy are deployed to **environments** (test, prod).
- **Policies** run in the proxy flow: VerifyAPIKey, OAuthV2 (validate access tokens), VerifyJWT, **Quota** (requests per period per app or product, for business limits), **SpikeArrest** (caps traffic bursts at a per-second or per-minute rate to protect the backend; set `UseEffectiveCount` to `true` on Apigee organizations), ResponseCache, threat protection (JSON and XML), AssignMessage for transformations.
- **API products** bundle proxies or operations with access and quota settings; **developer apps** subscribe to products and receive credentials (API key, client ID and secret). Versioning by product (`orders-v1`, `orders-v2`) lets you retire a version per consumer.
- Apigee reaches a private Cloud Run backend with a Google-signed token for a service account (Google authentication in the target endpoint) and the service keeps `--no-allow-unauthenticated`.

**API Gateway concepts.** An **API** contains **API configs** (immutable, created from an OpenAPI document; OpenAPI 2.0 and 3.x are supported) and **gateways** that serve a config in a region. A new version is a new API config deployed to the gateway. The gateway calls the backend (`x-google-backend`) with its own service account, which needs Cloud Run Invoker. Consumers authenticate with API keys, Google ID tokens or JWTs from providers such as Firebase or Identity Platform, declared in the OpenAPI document.

```bash
gcloud api-gateway api-configs create orders-v2-config --api=orders \
  --openapi-spec=openapi-v2.yaml \
  --backend-auth-service-account=gw-backend@example-prod.iam.gserviceaccount.com
gcloud api-gateway gateways update orders-gw --api=orders \
  --api-config=orders-v2-config --location=europe-west1
```

> **Exam trap.** Quota and SpikeArrest are not interchangeable: Quota enforces a contracted number of calls per period per consumer (billing plans), SpikeArrest protects the backend from bursts. "Protect the backend from sudden spikes" is SpikeArrest; "partners get 10,000 calls per day" is Quota on the API product.

<!-- section: key-points -->
## Key points

- `gcloud run deploy --source .`: Dockerfile or buildpacks, Cloud Build, image in `cloud-run-source-deploy`; functions add `--function` and `--base-image`; `--no-build` is Preview.
- Source deploy roles: Cloud Run Source Developer, Service Usage Consumer, Service Account User for the deployer; Cloud Run Builder for the build account.
- Eventarc: event type filters, trigger service account with Event Receiver and Cloud Run Invoker; Cloud Storage service agent needs Pub/Sub Publisher; bucket and trigger in the same location.
- Pub/Sub push: OIDC token for a service account with `roles/run.invoker`, `2xx` acknowledges, retries with backoff, dead-letter after 5–100 attempts; at least once, so receivers are idempotent.
- Eventarc delivers CloudEvents (`ce-*` headers); Pub/Sub push delivers a JSON envelope with base64 `data`.
- Versions in the path, tagged no-traffic revisions for testing; Apigee for full API management (products, keys, OAuth, Quota, SpikeArrest), API Gateway for a light OpenAPI-defined gateway.
