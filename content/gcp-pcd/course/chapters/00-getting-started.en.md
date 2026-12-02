The Professional Cloud Developer exam checks that you can design, build, deploy and integrate cloud-native applications on Google Cloud. It is a developer exam: options are often commands, YAML fields, client library behaviors or IAM bindings, and the stem describes an application team with one requirement that decides between several working answers. This chapter explains the format, a reading method, the product names in use in November 2026, the pairs of options the exam sets against each other and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60 |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD (plus tax where applicable); online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years; renewal through Google Skills learning paths |
| Prerequisites | None; 3+ years of industry experience, including 1+ year designing and managing solutions on Google Cloud, recommended |

The four sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Designing highly scalable, secure, and reliable cloud-native applications | about 32 % | 11 to 14 |
| 2. Building and testing applications | about 23 % | 21 and 22 |
| 3. Configuring cloud-native applications for deployment | about 24 % | 31 and 32 |
| 4. Integrating applications with Google Cloud services | about 21 % | 41 and 42 |

Google describes the questions as multiple choice. Certidrill uses the two formats of Google's professional exams: **multiple choice** with four options and one correct answer, and **multiple select**, which ends with "Choose two." or "Choose three." and offers more options than answers. Multiple select questions are scored all or nothing. There are no labs, no drag and drop and no Yes/No series.

> **Exam tip.** Two hours for up to 60 questions gives about 2 minutes each. Questions that show a manifest or a `cloudbuild.yaml` take longer: read the question first, then look only at the fields it is about. Answer every question on the first pass, mark the doubtful ones and keep 15 minutes to come back to them. An unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes a team, its application and its current setup in two to five sentences, then asks "What should you do?". Several options would work; one meets the stated requirement best. Read in this order:

1. Read the last sentence and the qualifier first: least privilege, least operational overhead, minimal code changes, lowest latency, lowest cost, Google-recommended practice.
2. Note the hard constraints: runtime (Cloud Run, GKE, Compute Engine), language, region, "without service account keys", "must not lose messages", "must process each order once".
3. Eliminate the options that break a constraint or that use a product in Preview or deprecated.
4. Between the survivors, apply the qualifier.

| Words in the stem | What they usually select |
| --- | --- |
| "least operational overhead", "fully managed" | Cloud Run, Cloud Run functions, GKE Autopilot, managed databases and Memorystore over self-managed software on VMs |
| "without storing credentials", "no service account keys" | Attached service account with ADC, Workload Identity Federation for GKE, Workload Identity Federation for external workloads, impersonation |
| "least privilege" | A dedicated user-managed service account per service, a predefined role on the single resource (secret, bucket, topic), never Editor or Owner |
| "decouple", "several consumers react to the same event" | Pub/Sub topic with one subscription per consumer, or Eventarc |
| "call one endpoint later", "control the dispatch rate" | Cloud Tasks |
| "run every night at 02:00" | Cloud Scheduler |
| "sequence of service calls with retries and waits" | Workflows |
| "release to 5 % of users first", "roll back quickly" | Cloud Run revisions with traffic splitting and tags, or weighted routes on GKE |
| "rotate the secret without redeploying" | Secret Manager mounted as a volume, or `latest` read at runtime |
| "only images built by our pipeline may run" | Binary Authorization with attestations |
| "connect to Cloud SQL securely without managing certificates" | Cloud SQL Auth Proxy or a Cloud SQL Language Connector |

> **Exam trap.** "Google-recommended practice" means the option that follows the documentation, even when a custom solution would work: a cron job on a VM instead of Cloud Scheduler, a key file in the container image instead of ADC, or a retry loop without backoff are almost never correct.

<!-- section: renamed-products -->
## Product names in November 2026

Older study material uses old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Cloud Functions | Cloud Run functions |
| Container Registry | Artifact Registry (Container Registry has been shut down) |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform") |
| Log Analytics | Observability Analytics |
| Workload Identity (GKE) | Workload Identity Federation for GKE |
| Anthos Service Mesh, Traffic Director | Cloud Service Mesh |
| Container Analysis | Artifact Analysis |
| "CPU always allocated" / "CPU only allocated during request processing" (Cloud Run) | Instance-based billing / request-based billing |
| "Cloud API Gateway" (exam guide wording) | API Gateway (documentation name) |

Cloud Source Repositories has been closed to new customers since June 17, 2024; Secure Source Manager is the managed Git offering. A feature in **Preview** is never the correct answer in Certidrill questions. In November 2026 this concerns, among others, Gemini Cloud Assist (Preview), Gemini Code Assist (IDE extensions no longer serve the individual, Google AI Pro and Ultra tiers since June 18, 2026; Standard and Enterprise end of sale on October 9, 2026), the Security Command Center Enterprise tier (shuts down on May 21, 2027) and Deployment Manager. The Pub/Sub, Bigtable and Datastore emulators are only on the `gcloud beta emulators` track.

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Pub/Sub | Cloud Tasks | Pub/Sub: implicit invocation, the publisher doesn't know the subscribers, fan-out. Cloud Tasks: explicit invocation of one endpoint per task, rate limits, scheduled delivery, task deduplication |
| Cloud Tasks | Cloud Scheduler | Tasks are created by code, one per piece of work; Scheduler runs a job on a cron schedule |
| Workflows | Eventarc | Workflows orchestrates a sequence of steps with state, retries and waits; Eventarc routes an event to one destination |
| Push subscription | Pull subscription | Push: Pub/Sub sends HTTPS requests to an endpoint (Cloud Run). Pull: the subscriber asks for messages, needed for flow control and exactly-once delivery |
| API Gateway | Apigee | API Gateway: lightweight managed gateway for serverless backends, OpenAPI 2.0, API keys, JWT. Apigee: full API management, policies, developer portal, monetization, advanced analytics |
| Secret Manager | Cloud KMS | Secret Manager stores and versions secrets (passwords, API keys); Cloud KMS stores keys that encrypt data and never exports symmetric key material |
| ADC with an attached service account | Service account key | ADC uses short-lived tokens from the metadata server; a key is a long-lived credential that can leak |
| Workload Identity Federation | Workload Identity Federation for GKE | The first lets workloads outside Google Cloud (AWS, Azure, GitHub, on-premises) exchange their tokens; the second maps Kubernetes service accounts in GKE to IAM |
| Readiness probe | Liveness probe | Readiness removes the Pod from Service endpoints; liveness restarts the container |
| Session affinity | Caching | Affinity sends a client back to the same instance, best effort; a shared cache (Memorystore) works whatever instance serves the request |
| Cloud SQL high availability | Read replica | HA: synchronous standby in another zone, automatic failover, not readable. Replica: asynchronous copy for reads or cross-region recovery |
| IAP | Identity Platform | IAP controls who reaches an application (employees, Google identities); Identity Platform adds sign-up and sign-in for the application's own customers |
| Binary Authorization | Artifact Analysis | Binary Authorization blocks or allows deployments by policy; Artifact Analysis finds vulnerabilities in images |
| Cloud Run service | Cloud Run job | A service answers requests and scales on traffic; a job runs tasks to completion and exits |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: section 1 introduces the products and the security model that sections 2 to 4 use in code.
2. Open a Google Cloud project with the free trial and build one small application end to end: a container deployed to Cloud Run from source, a Pub/Sub topic with a push subscription to it, a secret in Secret Manager, a Cloud Build pipeline that pushes to Artifact Registry, then the same container on a GKE Autopilot cluster with probes and a Horizontal Pod Autoscaler.
3. Practice the commands the exam shows: `gcloud run deploy`, `gcloud run services update-traffic`, `gcloud pubsub subscriptions create`, `gcloud builds submit`, `kubectl apply`, and read the fields of a Deployment and a `cloudbuild.yaml` until they are familiar.
4. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
