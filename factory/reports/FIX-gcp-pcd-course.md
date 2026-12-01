# FIX-gcp-pcd-course — correction pass on the course chapters (2026-12-01)

Scope: `content/gcp-pcd/course/chapters/*.en.md` (English only, no `.fr.md`), `factory/profiles/gcp-pcd.md`, plus, at the orchestrator's request, the bank and quiz items that carried the same errors. Section markers, objectives and `status: draft` kept.
Checks: `npm run -s content:validate -- --cert gcp-pcd` → 630 files, 0 problem(s), 0 warning(s); course 11 chapters, 53/53 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-pcd` → course problems: 0. `npx tsx factory/check-quiz.ts gcp-pcd` → 0 problem(s), 0 warning(s).

## Chapter changes

| Chapter | Change | Source |
|---|---|---|
| 11 | GKE Gateway session affinity: `GCPTrafficDistributionPolicy` is the default, recommended method and wins over `GCPBackendPolicy` on the same Service; `GCPBackendPolicy` supports only `GENERATED_COOKIE`/`CLIENT_IP` (table and key points) | docs.cloud.google.com/kubernetes-engine/docs/how-to/configure-gateway-resources |
| 11 | YAML: `cookieTtlSec` moved inside `sessionAffinity` | same page |
| 11 | CUDs: Cloud Run CUDs vs Compute flexible CUDs | cloud.google.com/run/pricing (QZ-11 fetch) |
| 12 | Apigee SpikeArrest: `UseEffectiveCount=true` recommended (sliding window, synchronized counts, bursts within the rate), `false`/smoothing not supported for Apigee orgs, HTTP 429, no `Identifier` = one limit for the proxy (also "smooths" → "caps" in the table) | apigee/docs/api-platform/reference/policies/spike-arrest-policy |
| 12 | API Gateway quotas: per minute, quota configuration documented as Beta | QZ-12 fetch (endpoints quotas-configure) |
| 12 | Etag mismatch → `ABORTED` (AIP-154); design guide now in the AIPs | google.aip.dev/154, /193 (QZ-12 fetch) |
| 12 | Canary table: Cloud Deploy canary also for Cloud Run services (not jobs) | deploy canary page (QZ-12 fetch) |
| 13 | Direct VPC egress limitation: with Cloud NAT, cold starts of 30 s+; connector + Cloud NAT recommended for startup | run/docs/configuring/vpc-direct-vpc |
| 13 | Secret Manager: pin a version number read at startup; `latest` on a volume only when rotation without redeploy is required | secret-manager/docs/best-practices |
| 14 | Bigtable secondary access: continuous materialized view = documented secondary index (asynchronous, eventually consistent); no separate tables for similar data (1,000 tables/instance) | bigtable/docs/schema-design, bigtable/docs/continuous-materialized-views (no launch-stage label shown) |
| 14, 41 | Firestore: composite indexes now "manual indexes", single-field now "automatic" | firestore/native/docs/concepts/index-overview |
| 14 | `gcloud storage sign-url`: 1 h default, 12 h max, 7 days with `--private-key-file` or an activated service account (impersonation no longer singled out) | local `gcloud storage sign-url --help` |
| 14 | AlloyDB row: removed the unverified "recent writes can be lost on cross-region failover" (failover is Preview); now "secondary read-only until promoted" | QZ-14 fetch |
| 00, 21, 22 | Gemini Code Assist: IDE extensions and Gemini CLI stopped serving the individuals, Google AI Pro and Ultra tiers on 2026-06-18 (migrate to Antigravity); Standard/Enterprise end of sale 2026-10-09, renewals until 2027-01-31 (annual) / 2027-12-31 (monthly); Cloud Code: Gemini Code Assist is a separate extension | gemini/docs/codeassist/write-code-gemini (banner), gemini/docs/deprecations/features |
| 21 | MCP allow-policy conditions: only `resource.service`, `tool.name`; `tool.isReadOnly` in deny policies | QZ-21 fetch (Control MCP use with IAM) |
| 22 | Substitutions: trigger and PR defaults, `ALLOW_LOOSE` and `dynamicSubstitutions` behaviour | build/docs/configuring-builds/substitute-variable-values |
| 22 | Comment control options (Required / Required except owners and collaborators / Not required, `/gcbrun`); Cloud Build Approver | build/docs/automating-builds/github/build-repos-from-github; approval page (QZ-22 fetch) |
| 22 | Scanning off by default for Maven/npm/Python repos; continuous analysis stops 30 days after last push/pull; "Container Analysis Notes Attacher" → "Artifact Analysis Notes Attacher" | QZ-22 fetch; FIX-gcp-pcd-bank |
| 31 | `--max-retry-attempts` accepts only `1` (single attempt); retries go through the underlying subscription | local `gcloud eventarc triggers create --help` |
| 31 | `.gcloudignore` replaces `.gitignore` unless `#!include:.gitignore` | `gcloud topic gcloudignore` |
| 31 | `--automatic-updates` with `--base-image` (no rebuild/redeploy/revision; single-stage Dockerfile images not eligible) | local `gcloud run deploy --help`; QZ-31 fetch |
| 31 | Firestore Eventarc trigger: same location as the database, `--event-filters-path-pattern` (`*`, `**`) | eventarc/docs/run/route-trigger-cloud-firestore |
| 31 | Push + ordering: one outstanding message per key, redelivery resends later messages, DLQ loses order | QZ-31 fetch (Order messages) |
| 32 | `kubectl autoscale --cpu-percent=60` → `--cpu=60%` (percentage = utilization, quantity = average value) | kubernetes.io/docs/reference/kubectl/generated/kubectl_autoscale |
| 41 | `--set-secrets=...:latest` → pinned `:4`; Cloud SQL Admin API must be enabled in the connecting project; Pub/Sub lease extension has a configurable maximum | secret-manager best practices; QZ-41 fetch (Connect from Cloud Run, lease management) |
| 42 | Profiler profile types per language (CPU not for Node.js, heap not for Python, etc.); overhead < 0.5 % average and 30-day retention confirmed | profiler/docs/concepts-profiling, profiler/docs/about-profiler |
| 42 | Error Reporting: messages without stack trace use only the first three literal tokens; unverified "stderr is not automatically ERROR" claim replaced by "use a `severity` field" | error-reporting/docs/grouping-errors (App Engine < ERROR and CMEK traps confirmed) |

Profile `factory/profiles/gcp-pcd.md`: Gemini Code Assist bullet updated (2026-06-18 stop for individual/AI Pro/Ultra tiers, renewal deadlines).

## Bank and quiz items fixed (same errors)

- `questions/design/gcppcd-1b-apigee-quota-partner-tiers`, `questions/deploy/gcppcd-3b-apigee-quota-rolling-window`, `quizzes/31-cloud-run-deploy.yaml` (Q9 explanation): SpikeArrest "smooths" → "caps/limits" (smoothing not supported for Apigee organizations).
- `questions/integration/gcppcd-4b-obs-profiler-cpu-hotspot`: explanation no longer claims CPU and heap for all four languages; states Java profile types (the stem is Java).
- `questions/build/gcppcd-2a-aiexclude-config-files`, `-nested-gitignore`, `-pattern-matching`: stem pinned to an existing Standard/Enterprise subscription (the individual tiers no longer work since 2026-06-18); explanation notes it.
The QZ reports flagged no other bank question as wrong; overlaps they listed were checked and are consistent.

## Not done / doubts
- Memorystore for Valkey launch stage and failover (QZ-11 doubt) not re-checked; chapter unchanged.
- HPA per-HPA `behavior.*.tolerance` not added (stage on GKE not verified); chapter keeps the 10 % default.
- Several chapters remain above 2,200 words (11, 13, 14, 41); validators accept them.
- Bigtable continuous materialized views: no launch-stage label on the fetched pages; the chapter presents them as Google's documented method without making a stage claim.
