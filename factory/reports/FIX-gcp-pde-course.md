# FIX-gcp-pde-course — correction pass, course chapters (2026-12-01)

Scope: `content/gcp-pde/course/chapters/*.en.md` (English only, no `.fr.md`), plus three bank questions and the profile. Section markers, objectives and `status` untouched. Facts checked with WebFetch on docs.cloud.google.com (and cloud.google.com for the Spanner SLA and BigQuery pricing).

Checks: `npm run -s content:validate -- --cert gcp-pde` → 525 files, 0 problem(s), 0 warning(s); course 17 chapters, 70/70 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-pde` → 0. `npx tsx factory/check-quiz.ts gcp-pde` → 16 files, 0 problem(s), 0 warning(s).

## 00-getting-started

| Finding | Docs | Change |
|---|---|---|
| "single-digit millisecond" Bigtable cue not on the current overview (QZ-21) | Bigtable overview (via QZ-21) | Reworded "low-latency (millisecond)" |

## 11-security-compliance

| Finding | Docs | Change |
|---|---|---|
| Random hash rule missing (QZ-11) | column-data-masking-intro: Random hash, salted per query, columns only | Added to the rule list |
| Disabled CMEK key: 1 h propagation, deletion after 60 days missing | bigquery/docs/customer-managed-encryption | Sentence completed |
| `gcp.restrictCmekCryptoKeyProjects` missing | same page | Org policy row added |
| Domain restricted sharing: managed constraint, default enforcement | resource-manager/docs/organization-policy/restricting-domains | Row updated (legacy + `iam.managed.allowedPolicyMembers`, enforced by default since 2024-05-03) |
| Dataset move by "DTS dataset copy" (Beta) | bigquery/docs/managing-datasets (copy is Beta, min 12 h) ; data-replication (no stage label, read-only secondary) | Export → copy → load, or replication; copy flagged Beta |
| HIPAA: no pre-GA for PHI, PHI out of dashboards/alerts (QZ-11) | HIPAA page fetched by QZ-11 writer | Row completed |
| Lineage: per-project API, 30 days | dataplex/docs/about-data-lineage | Row completed |
| Labels: table labels not in billing (QZ-53) | bigquery/docs/adding-labels | Clause added |

## 12-reliability-fidelity

| Finding | Docs | Change |
|---|---|---|
| Exam tip wrong: a dependency's failing assertion doesn't block dependents (QZ-12) | dataform/docs/dependencies | Tip rewritten (`dependencies`, `includeDependentAssertions`, `dependOnDependencyAssertions`) |
| Spark HA: single zone, masters only at creation | dataproc HA page | DR row completed |
| Pub/Sub global backlog metrics (Q-1b) | pubsub/docs/monitoring | `_by_region` metrics recommended |

## 13, 21, 22, 31, 32, 33

| Chapter | Finding | Docs | Change |
|---|---|---|---|
| 13 | Lakehouse naming vs page title | BigLake tables intro (QZ-13/31) | Parenthetical "still titled BigLake tables" |
| 13 | Transfer Appliance timings | transfer-appliance/docs/4.0/overview | Confirmed, unchanged |
| 21 | Bigtable "single-digit ms" | — | "Low-latency" |
| 21 | PSC endpoint from on-premises (quiz q10 relies on it) | vpc/docs/configure-private-service-connect-apis | Cloud Router advertisement + DNS inbound policy added |
| 22 | `ML.GENERATE_EMBEDDING` only | both function pages exist, no deprecation | `AI.GENERATE_EMBEDDING` (or ML.) |
| 22 | "assertions fail the workflow" | dataform dependencies | Reworded |
| 31 | Memcached deprecated? (QZ-31 doubt) | memcached-overview: deprecated, no new instances in new projects after 2027-02-01, shutdown 2029-01-31 | Dates added |
| 31 | Spanner 99.999 % multi-region (QZ-31 doubt) | cloud.google.com/spanner/sla | Confirmed, unchanged |
| 32 | "copy the dataset to move it" (Beta) (QZ-32) | managing-datasets | Export → copy → load, copy flagged Beta |
| 33 | BigLake read-only stated only for GCS tables | BigLake intro (QZ-33) | Stated generally |
| 33 | Masking via Storage Read API not stated | masking intro / BigLake intro | Row/column security via Storage API; masking on GCS BigLake tables |
| 33 | Audit logs: `allUsers` access never logged | storage/docs/audit-logging | Added |
| 33 | DQ "triggered by orchestrator, stops pipeline" unverified | — | Rewritten to schedule/on demand + export |

## 41, 42, 43, 51, 52, 53, 54

| Chapter | Finding | Docs | Change |
|---|---|---|---|
| 41 | Cache "per user": cross-user (Enterprise/Plus), best effort, RLS not cached | bigquery/docs/cached-results | Row completed |
| 41 | Random hash: per query, same project, columns only; role name | masking intro | Sentence added; "Data Catalog Fine-Grained Reader" |
| 41 | MV on logical view: Preview; `max_staleness` required for non-incremental | materialized-views-create | Preview noted; requirement confirmed |
| 42 | Remote models not registrable; ARIMA/XGBoost not deployable (quiz relies) | bigquery/docs/managing-models-vertex | Row completed |
| 42 | Feature view: unique ID without feature group; time series need feature group | featurestore/latest/overview | Row completed |
| 43 | Domain restricted sharing constraint | restricting-domains | Row updated |
| 43 | Egress controls also block `CREATE VIEW AS SELECT` | analytics-hub-introduction | Added |
| 43 | DP budgeting Preview | analysis rules (C-4 writer fetch) | Clause added |
| 51 | PIPELINE assignment loses free pool | cloud.google.com/bigquery/pricing | Added |
| 52 | Secret Manager backend, prefixes, lookup order (quiz relies) | composer-3 configure-secret-manager | Row completed |
| 53 | `rateLimitExceeded` naming (QZ-53) | bigquery/docs/errors: `rateLimitExceeded` 403 exists; `jobRateLimitExceeded` 400 for jobs.query/getQueryResults | Row kept, jobRateLimitExceeded added |
| 53 | Labels overstated for tables | adding-labels | Paragraph rewritten (job, dataset, table/view, capacity pricing) |
| 54 | Cloud SQL "legacy" DR procedure | sql/docs/mysql/intro-to-cloud-sql-disaster-recovery | Procedure completed (HA, backup, third-region replica), "legacy" dropped |

## Mock-exam bank questions changed

- `design/gcppde-1a-loc-cross-location-join` — correct option was a DTS dataset copy (Beta): now export → Cloud Storage copy → load into a `US` dataset; explanation and reference (Manage datasets) updated.
- `design/gcppde-1c-port-residency-aggregates` — explanation no longer cites DTS dataset copy; reference replaced by Manage datasets.
- `design/gcppde-1b-dr-bigquery-managed-dr` — distractor c explanation: dataset copy is Beta with a 12-hour minimum; reference added.
- Quizzes: none needed (quiz 32 q3, 53 q3 and 53 q9 already match the docs).

## Profile

`factory/profiles/gcp-pde.md`: Memcached shutdown date and "BigQuery dataset copy (Beta)" added to the Preview/deprecated list.

## Checked and left unchanged

- `rateLimitExceeded` (403) is still a documented reason; quiz 53 is right.
- Distractors 4b-pub-two-audiences and 4b-rules-consumer-job-project use dataset copies as wrong options; still wrong.
- Project caps (scheduling policies): no Preview label on "Understand reservations"; kept.
- Vector index wording "need an edition above Standard" (QZ-42 says "using" isn't supported): kept, not re-fetched.

## For a human decision

- Bank and chapter use "Agent Platform Vector Search"; current product name not checked.
- Chapters 11, 22, 41, 43, 54 exceed 2,200 words (pre-existing; additions are short).
- Not done (gaps, no quiz relies on them): Databricks migration source, Managed Kafka auth limits, Bigtable backup editions, spend-cap budgets, `resourcesExceeded` ORDER BY variant.
