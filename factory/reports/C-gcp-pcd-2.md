# C-gcp-pcd-2 — course chapters 14, 21, 22, 31 (gcp-pcd, English only)

Files: `content/gcp-pcd/course/chapters/{14-data-storage,21-dev-environment,22-build-test,31-cloud-run-deploy}.en.md`.
Check: `npx tsx factory/check-cert.ts gcp-pcd 14-data-storage 21-dev-environment 22-build-test 31-cloud-run-deploy` → 0 problems; `content:validate --course` → 0 problem(s), 53/53 objectives covered.

## Facts verified on docs.cloud.google.com (2026-11-30)
Bigtable replication/app profiles and schema limits (4 KB key, 10 MB cell, 100/256 MB row, ~100 families); Cloud Storage consistency (access changes ~1 min, cached public objects up to 60 min); Cloud SQL HA synchronous / replicas asynchronous / ~60 s failover; AlloyDB secondary clusters asynchronous, read pool lag; Spanner strong vs stale reads (15 s), key design (UUIDv4, bit-reversed sequence, shard, swap order); Firestore best practices (500 writes/s with sequential indexed field, cursors); signed URLs (7 days max, XML API only) and `gcloud storage sign-url` (1 h default, 12 h with impersonation, 7 days with key file); Storage Write API stream types; BigQuery loading options; emulator commands, tracks, ports and limitations; Cloud Shell (5 GB, 40 min, 120 days); Cloud Workstations model and config flags; Cloud Code; Gemini Code Assist sunset (2026-10-09) and Antigravity; Gemini Cloud Assist Preview; remote MCP servers (endpoint format, `roles/mcp.toolUser`, config keys, Preview list); cloudbuild.yaml schema (60 min default, 300 steps, `e2-standard-2`, `requestedVerifyOption`); provenance (SLSA 3, `images` field, not with `docker push`); built-by-cloud-build attestor; source deploy (roles, `cloud-run-source-deploy`, `--no-build` Preview); `gcloud run deploy --function --base-image`; Eventarc Storage and Pub/Sub triggers and roles; Pub/Sub push to Cloud Run; API Gateway OpenAPI 2.0 and 3.x; Cloud Run internal ingress sources.

## Doubts / not verified on an official page (from knowledge)
- Cloud Build `cloudbuild` Docker network used to reach a dependency container started with `docker run -d --network=cloudbuild` from a later step: the schema page confirms steps are attached to the `cloudbuild` network but does not describe this integration-test pattern explicitly (main doubt; pattern from Google sample repos).
- Pub/Sub push success codes (102/200/201/202/204), max delivery attempts 5–100, ack deadline 10–600 s, `--push-no-wrapper`, exactly-once only for pull: from knowledge.
- Apigee concepts (API products, developer apps, Quota vs SpikeArrest, GoogleIDToken to Cloud Run): Apigee pages failed to load; written from established knowledge.
- Gemini CLI MCP extension JSON: keys (`httpUrl`, `authProviderType: google_credentials`, `oauth.scopes`, `headers`) taken from the doc summary, exact file layout not seen verbatim.
- `FIRESTORE_EMULATOR_HOST` / `DATASTORE_EMULATOR_HOST` variable names: from knowledge (the gcloud reference page does not name them).
- Cloud Workstations timeout defaults differ between gcloud (7200 s) and other sources: no default stated in the chapter.
- Chapter 14 is at the upper end of the length target (about 2,200 prose words plus tables).
