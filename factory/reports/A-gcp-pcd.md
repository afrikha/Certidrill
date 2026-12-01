# A-gcp-pcd — Professional Cloud Developer architect report (2026-11-30)

## Sources read
- Certification page https://cloud.google.com/learn/certification/cloud-developer: 2 hours, "50-60 multiple choice questions", $200 (plus tax), English and Japanese, online or test-centre proctoring, valid 2 years, renewal via Google Skills (courses / skill badges, no renewal exam guide), no prerequisite, 3+ years of industry experience incl. 1+ year on Google Cloud recommended. No case study, no retirement notice.
- Exam guide (standard): https://services.google.com/fh/files/misc/professional_cloud_developer_exam_guide_english.pdf — 4 pages, no version/date printed. 4 sections ~32 / ~23 / ~24 / ~21 % (sum 100). Read three times (titles + bullets, then verbatim requests for 1.2, 1.3, 4.2, then completeness check: no subsection after 4.3, none missing in 1–3).
- Product status pages fetched for the profile: gcloud emulators reference (GA: firestore, spanner; beta: bigtable, datastore, firestore, pubsub, spanner), Cloud Code docs (current, ships with the Gemini Code Assist extension), Gemini Cloud Assist overview (Preview), Gemini Code Assist overview and sunset page (Standard/Enterprise end of sale 2026-10-09; agentic coding moves to Antigravity), Cloud Source Repositories (closed to new customers since 2024-06-17, Secure Source Manager), Web Security Scanner (current; custom scans on App Engine, Compute Engine, GKE — Cloud Run not listed; SCC Enterprise tier shuts down 2027-05-21), Cloud Profiler (current), API Gateway (current), Eventarc (Standard and Advanced editions, no stage on overview), Cloud Trace setup (OpenTelemetry + OTLP / Telemetry API recommended).

## Counts
4 domains (design, build, deploy, integration), 11 groups, 53 objectives, 11 chapters (00-getting-started + 10).

## Decisions and deviations
- **Question types**: the page says only "multiple choice"; kept single/multi (0.75–0.85 / 0.15–0.25) like gcp-pca per BRIEF-GCP point 3. Doubt: if the PCD exam truly has no multiple-select items, multi could be dropped; Google's wording on its PCA page differs ("multiple choice and multiple select"), so this is unconfirmed.
- **No case studies** (neither the page nor the current guide mentions any): structure copied from gcp-ace (count 0, placement end).
- **Objective 4.2.2**: the bullet has five sub-bullets (batching, restricting return data, paginating, caching, error handling with exponential backoff); kept as one objective, sub-bullets lower-cased and joined after the colon. Course writers must cover all five.
- **Chapters**: 1.1 (14 objectives) split into 11-platforms-performance (9) and 12-apis-events-orchestration (5); 2.2 + 2.3 merged (22-build-test); 4.1 + 4.2 merged (41-data-apis, 6 objectives). 2.1 (3) and 3.2 (3) stay alone (no same-section partner of 1–3 left / 3.1 has 4). Free: 00 and 11.
- Level titles rewritten (Hello-world coder … Cloud developer); readiness/progression values copied from gcp-ace.
- Guide wording kept verbatim even where names differ from docs: "Cloud API Gateway" (docs: API Gateway), "Cloud Storage use and lock retention policies", "WIF".

## Doubts for later roles
- Objectives 2.1.2 (Gemini Cloud Assist, Preview), 2.1.3 / 2.3.1 (AI coding assistants, MCP servers) and 4.3.5 (AI-assisted observability) rest on fast-moving or Preview products: Gemini Code Assist Standard/Enterprise is in sunset; questions should test concepts and state launch stages, not make Preview features correct answers.
- Emulators: Pub/Sub, Bigtable and Datastore emulators are only on `gcloud beta emulators`; commands in course/questions must use the `beta` track for them.
- Web Security Scanner custom scans do not list Cloud Run as a supported target (verify again before writing a question that pairs them).

## Documentation hosts beyond the allowed list
- **antigravity.google** — likely needed for AI coding tooling (objectives 2.1.3, 2.3.1) since Gemini Code Assist Standard/Enterprise is sunset and Google points to Antigravity.
- Possibly **opentelemetry.io** (instrumentation, 4.3.1/4.3.4) and **kubernetes.io** (probes, HPA, 3.2.x), though docs.cloud.google.com covers both adequately; prefer Google pages.

## Check
`npx tsx factory/check-cert.ts gcp-pcd`: `referential OK: gcp-pcd v2026-11-30, 4 domains, 53 objectives`; 64 course problems = 11 missing chapter files + 53 uncovered objectives (expected).
