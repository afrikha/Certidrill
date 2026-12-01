# FIX-gcp-pcde-course — correction pass, course chapters (2026-12-01)

Scope: `content/gcp-pcde/course/chapters/*.en.md` (English only, no `.fr.md`) and `factory/profiles/gcp-pcde.md`. Section markers, objectives and `status` untouched. Facts checked with WebFetch on docs.cloud.google.com (11 fetches), or taken from pages fetched today by the Q/QZ/FIX-bank writers (marked "via"); commands and flags checked with the local gcloud 570 `--help`.

Checks: `npm run -s content:validate -- --cert gcp-pcde` → 630 files, 0 problem(s), 0 warning(s); course 17 chapters, 79/79 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-pcde` → 0 (course problems 0). `npx tsx factory/check-quiz.ts gcp-pcde` → 16 files, 0 problem(s), 0 warning(s).

## Errors fixed

| Ch. | Finding (source report) | Docs | Change |
|---|---|---|---|
| 44 | "Excluded entries are not counted" by log-based metrics (Q-4c, pipeline note) | logging/docs/logs-based-metrics: user-defined metrics count included and excluded logs; system metrics included only | Row rewritten |
| 11 | `dryRunSpec` on `compute.vmExternalIpAccess` (Q-1a) | resource-manager dry-run page: only custom, managed and four legacy constraints | Example now `custom.disableGkeAutoUpgrade` with `--update-mask=policy.dry_run_spec` (gcloud help); rule added to the text |
| 11, 42, 44 | Sink writer identity: only the destination role (Q-1a, FIX-bank) | logging/docs/export/configure_export_v2: "For all destinations, grant the Logs Writer role" + destination role; same-project bucket sink has no writer identity | Code and text grant `roles/logging.logWriter` too |
| 21 | Explicit `docker push` step + `images` "generates its provenance" (Q-2b) | build/docs/securing-builds/generate-validate-build-provenance: no provenance with an explicit push; images stored after the build completes | Push and in-build release steps removed from the sample; paragraph rewritten |
| 13 | Same sample created the release before `images` were pushed | same page | Release step removed; provenance row completed |
| 21, 22 | "Container Scanning API"; continuous analysis for images "pushed or pulled" in 30 days (Q-2a, Q-2c, QZ-22) | artifact-analysis container-scanning-overview: Artifact Analysis API, Docker repos automatic, "pulled within the last 30 days"; per-repository settings | Fixed; `--allow-/--disable-vulnerability-scanning` (gcloud help) added |
| 23 | Last-resort key "stored in Secret Manager" (Q-2c) | iam best-practices-for-managing-service-account-keys: not recommended; disable before delete | Row rewritten |
| 13 | "Cloud Deploy Job Runner" (QZ-13) | deploy/docs/cloud-deploy-service-account: Cloud Deploy Runner (`roles/clouddeploy.jobRunner`) | Renamed |
| 13 | Remote repositories tied to Docker Hub rate limits (QZ-13) | remote repo overview (via QZ-13): caching, upstream availability | Trap reworded on caching/availability |
| 31 | Capacity scaler 0 "existing connections finish within the draining timeout" (QZ-31) | load-balancing/docs/backend-service: 0 = fully drained; not allowed on the only backend; nothing on existing connections | Row rewritten; draining tied to removing a backend |
| 31 | Rolling window "of n days (recomputed daily)" (QZ-31) | SLO concepts (via QZ-31): 1–30 days | Bound stated |
| 14 | Agent Sandbox VAP list (QZ-14) | Agent Sandbox how-to (via QZ-14) | `secure-sandbox-policy`, not applied by default, actual rule list, `automountServiceAccountToken: false`, metadata server blocked |
| 14 | "Every deployment or configuration change creates a new revision" (QZ-14) | run/docs/deploying (via QZ-14) | Reworded (revision-template changes only) |
| 52 | "Spot VMs are excluded from both" CUD types; key point "no CUD or SUD" (FIX-bank, Q-5a) | compute CUD overview (via FIX-bank): only flexible commitments stated | Reduced to the documented rule |
| 52 | "Context caching works with Provisioned Throughput" (QZ-52) | context caching overview (via QZ-52): Preview | Stage given; 95 % (Gemini 4+) and 75 % (Gemini 2) added |
| 52 | Excluded entries never charged (QZ-52) | observability pricing (via QZ-52): VPC Flow Logs exception | Caveat added |
| 52 | Machine type recommenders listed under Cost (QZ-51/52) | Recommenders page (via QZ-51): Performance | Moved; sentence on per-recommendation impact |
| 12, 52 | PT monitoring shown without stage; order scope "one model in one region" (Q-1b, QZ-12) | use-provisioned-throughput: traffic monitoring public Preview; project + model + region | Stage and scope added |
| 15 | Investigations "shut down for general use" (QZ-43, FIX-bank) | Gemini Cloud Assist investigations (via FIX-bank) | Premium Support / account-team access since 2026-04-10, old results viewable |
| 32 | Four DORA metrics (QZ-32) | DORA (via QZ-32) | Five metrics, throughput vs instability |
| 00, 11 | Basic roles "also presented as Admin, Writer, Reader" | roles overview (via FIX-bank and sibling passes) | Admin/Writer/Reader current, Owner/Editor/Viewer legacy (no IAM Conditions) |
| 51 | Profiler example "on Cloud Run" (Q-5a: overview doesn't list Cloud Run) | — | Comment made runtime-neutral |

## Gaps added (quiz or bank relies on them, or classic exam point)

- 11: cross-project service account attachment (relax constraint on the SA's project, service agent Token Creator); NCC preset topology fixed at hub creation, edge spokes reach center only; PAM can't grant legacy basic roles (QZ-11).
- 13, 21: included/ignored files only on push events (trigger page fetched); comment control values (gcloud help) and console names (QZ-13); user-specified SA logging options (trigger page); default execution SA and actAs on it (Cloud Deploy SA page).
- 22: regional/private-pool builds attested only with `requestedVerifyOption: VERIFIED` (QZ-13, Q-2d); Cloud Run Binary Authorization per service/job (`--binary-authorization=default`, gcloud help) plus org policy (QZ-22).
- 23: Secret Manager CMEK key locations (QZ-23); `--workload-metadata=GKE_METADATA` for existing node pools (QZ-23, gcloud help); load balancer authorization: no wildcards, after LB setup (QZ-23).
- 41: user-defined LBMs count excluded entries; labels max 10, can't be deleted/renamed/retyped (logs-based-metrics/labels fetched); `roles/telemetry.tracesWriter` for ADK agents (QZ-41).
- 42: lowercase operators are search terms, regex unanchored/case-sensitive; trace scopes (QZ-42).
- 43: `AND` vs `AND_WITH_MATCHING_RESOURCE`. 44: Cloud Run runtime SA grants for the execution SA. 12: Terraform `import` blocks. 15: Workstations Operation Viewer; MCP deny-policy attributes (QZ-15). 32: lien command is alpha only (gcloud 570 has no GA `liens`). 51: Application Monitoring golden signals = traffic, latency, errors.

## Profile

`factory/profiles/gcp-pcde.md`: Gemini Cloud Assist line corrected (investigations need Premium Support/account-team access since 2026-04-10, not shut down); trap "log-based metrics are not retroactive" completed with "user-defined ones count excluded entries too".

## Bank items for the owner (out of scope, not edited)

- `gcppcde-4a-lbm-label-cardinality`: answer "remove the `user_id` label" conflicts with the labels page ("After you create a label, you can't delete it"); should be: new metric without the label, move dashboards/alerts, delete the old one (QZ-41).
- `gcppcde-4a-emit-adk-agent-engine`: `--otel_to_cloud` documented only for `adk web` (QZ-41); not rechecked.

## Not changed / not confirmed

- Folder limits (10 levels, 300 per parent), Cloud Build default timeout (60 min per QZ-44), Spot 120 s preemption notice (stage unknown), Cloud Run 429 hold window, calendar-mode lead times, blue-green soak figures, webhook auth and snooze details, LB 5xx keepalive case, non-GKE Kubernetes federation: not added (gaps without a dependent question) or not re-fetched.
- `globalPolicyEvaluationMode: ENABLE` as default (Q-2d): not confirmed, not stated.
- Log-based alerting policies and exclusions (QZ-44): not stated on the LBM page; not added.
- Chapters 14 (≈3,300 words), 52 (≈3,550), 22, 11, 15, 21, 42, 44 exceed 2,200 words (pre-existing; additions are short).
