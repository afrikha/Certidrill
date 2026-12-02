# C-gcp-pcd-1 — course chapters 00, 11, 12, 13 (gcp-pcd, English only)

## Files
- content/gcp-pcd/course/chapters/00-getting-started.en.md
- content/gcp-pcd/course/chapters/11-platforms-performance.en.md (1.1.1–1.1.6, 1.1.10–1.1.12)
- content/gcp-pcd/course/chapters/12-apis-events-orchestration.en.md (1.1.7–1.1.9, 1.1.13, 1.1.14)
- content/gcp-pcd/course/chapters/13-secure-applications.en.md (1.2.1–1.2.9)

## Check
`npx tsx factory/check-cert.ts gcp-pcd 00-getting-started 11-platforms-performance 12-apis-events-orchestration 13-secure-applications`: 0 problems in these chapters. `content:validate --course`: 0 problem(s).

## Facts verified on docs.cloud.google.com (2026-11-30/12-01)
Cloud Run concurrency (max 1,000; default 80 x vCPU for new gcloud services, 80 in console), limits (8 vCPU, 32 GiB, 60 min request timeout, job task 168 h), billing settings (request-based / instance-based, 512 MiB minimum), session affinity (30-day cookie, per revision, not on serverless NEG), traffic migration syntax, secrets env vs volume, IAP `--iap` on Cloud Run, Binary Authorization `--binary-authorization=default`, Direct VPC egress (/26, flags), service-to-service ID tokens; Memorystore Redis tiers and Valkey; Eventarc Standard vs Advanced; Pub/Sub subscription properties, dead-letter permissions, exactly-once (pull only, same region); Cloud Tasks limits and comparison with Pub/Sub; Workflows limits; GKE Autopilot default requests; GCPBackendPolicy session affinity; NetworkPolicy enforcement; Cloud SQL HA; AlloyDB HA and secondary clusters; Bigtable replication consistency; Cloud Storage replication/turbo replication; Bucket Lock, lifecycle; ADC order; WIF; KMS rotation; Cloud SQL / AlloyDB Auth Proxy roles; Web Security Scanner; SCC tiers; Artifact Analysis scanning modes and Container Scanning API; Identity Platform vs Firebase Auth.

## Doubts / not verified on a fetched page (from knowledge, kept because standard)
- API Gateway per-consumer quotas (x-google-management / x-google-quota with API keys): the quotas-configure page failed to load; the chapter states quotas per consumer project identified by an API key without naming the extensions. API Gateway gRPC support only seen in navigation, so the chapter doesn't claim gRPC for API Gateway.
- Apigee SpikeArrest vs Quota: comparison page body did not render; described from general knowledge without error codes.
- Default Cloud Run request timeout (5 min) not printed on the quotas page; well-known default.
- Load balancer session affinity values `HEADER_FIELD` / `HTTP_COOKIE` / `CLIENT_IP` / `GENERATED_COOKIE` (backend service page truncated; GCPBackendPolicy page confirmed CLIENT_IP and GENERATED_COOKIE and mentions HEADER_FIELD/HTTP_COOKIE exist).
- Flags used without a fetched page: `gcloud run deploy --use-http2`, `--cpu-boost`, `gcloud pubsub subscriptions create --min-retry-delay/--max-retry-delay/--push-auth-service-account`, `gcloud tasks queues create` rate/retry flags, `gcloud api-gateway api-configs create --backend-auth-service-account`, `cloud-sql-proxy --private-ip --auto-iam-authn`, `gcloud container clusters update --binauthz-evaluation-mode`.
- KMS scheduled-destruction default duration not stated (chapter only says destruction is scheduled).
- AlloyDB cross-region failover is Preview: chapter mentions only promotion of a secondary cluster.
- Binary Authorization continuous validation (check-based platform policies) is Preview: not mentioned.
- Exam multiple-select format unconfirmed for PCD (Google's page says "multiple choice"); chapter 00 says Certidrill uses both formats.
