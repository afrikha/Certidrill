# QZ-gcp-pcd-11-platforms-performance — report

File: `content/gcp-pcd/quizzes/11-platforms-performance.yaml` (10 questions, English only, 8 single + 2 multi). Check: `npx tsx factory/check-quiz.ts gcp-pcd 11-platforms-performance` → 0 problem(s), 0 warning(s).

Objectives: 1.1.4 (q1), 1.1.12 (q2, q10), 1.1.3 (q3), 1.1.1 (q4), 1.1.2 (q5), 1.1.10 (q6), 1.1.5 (q7), 1.1.6 (q8), 1.1.11 (q9).

## Chapter issues found against current docs (2026-11-30)

- **Session affinity on GKE Gateway (section session-affinity).** "Configure Gateway resources using Policies" now says that configuring session affinity with **GCPTrafficDistributionPolicy is the default and recommended method**, and that it takes precedence over GCPBackendPolicy when both target the same Service. GCPBackendPolicy supports only `CLIENT_IP` and `GENERATED_COOKIE`. The chapter presents GCPBackendPolicy as the way to do it; it should mention GCPTrafficDistributionPolicy first.
- **Chapter YAML for GCPBackendPolicy**: `cookieTtlSec` is placed beside `sessionAffinity`; the docs example nests it inside `sessionAffinity` (`sessionAffinity: {type: GENERATED_COOKIE, cookieTtlSec: 50}`). Fix the indentation.
- **Cost section**: the Cloud Run pricing page lists two commitment types: Cloud Run CUDs (Cloud Run only) and Compute Flexible CUDs (Compute Engine, GKE and Cloud Run). The chapter could name both.
- **Worker pools**: the "What is Cloud Run" page says worker pools don't scale automatically; the chapter's platform table is consistent but doesn't say so.

## Doubts and unverified facts

- Memorystore for Valkey: the overview page states shards, 0–5 replicas per shard and the cross-zone placement of replicas, but neither its launch stage nor its failover mechanism. I relied on Valkey being GA (since 2025) and on replica takeover for q8 ("keep serving if one zone fails"); please confirm on the Valkey high-availability page.
- q6: the exact CPU value after the Autopilot ratio adjustment (≈ 0.62 vCPU = 4 GiB ÷ 6.5) is computed, not quoted; the page only says Autopilot "increases the smaller resource". Rounding rules are not stated on the page.
- q4: "Cloud Run services accept only HTTP (HTTP/1, HTTP/2, gRPC, WebSockets)" comes from the chapter and general docs; the fetched "What is Cloud Run" page didn't state it in those words.
- q10: that read pools serve reads in the primary cluster's region is inferred (the AlloyDB page says read pools can be added to secondary clusters but doesn't discuss primary-region read pools for DR). The AlloyDB "cross-region failover" feature is Preview and was kept out of the options.

## Pages fetched (used as references)

service-load-balancer, sql/mysql/high-availability, run/zonal-redundancy, run/overview/what-is-cloud-run, kubernetes-engine/concepts/about-container-images, autopilot-resource-requests, run/configuring/session-affinity, memorystore/valkey/product-overview, memorystore/redis/memorystore-for-redis-overview, cloud.google.com/run/pricing, alloydb cross-region replication overview. Also fetched, not cited: GKE configure-gateway-resources, GKE autopilot-overview.
