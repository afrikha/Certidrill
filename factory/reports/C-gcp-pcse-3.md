# C-gcp-pcse-3 — course chapters 31, 32, 33, 41 (2026-11-30)

## Result
- Files: `content/gcp-pcse/course/chapters/31-sensitive-data.en.md`, `32-encryption.en.md`, `33-ai-workloads.en.md`, `41-security-automation.en.md` (English only).
- `npx tsx factory/check-cert.ts gcp-pcse 31-sensitive-data 32-encryption 33-ai-workloads 41-security-automation`: 0 problems for these chapters. `npm run content:validate -- --cert gcp-pcse --course --chapters ...`: 0 problems.
- Prose length (code excluded): about 2,230 / 2,190 / 1,600 / 1,680 words.

## Verified on docs.cloud.google.com (2026-11-30)
SDP transformations, pseudonymization, key types, discovery sources and actions (Dataplex catalog now called "Knowledge Catalog" in SDP docs); BigQuery row-level security, policy tags, masking rules and priority; UBLA 90-day revert; Cloud SQL IAM auth and sslMode values; Secret Manager roles (including the new `roles/secretmanager.editor`), rotation, 64 KiB payload; metadata server, OS Login roles, `compute.requireOsLogin`, 2FA key; KMS protection levels, rotation limits (1 day–100 years), destruction (30 days default), `minimumDestroyScheduledDuration` values 7–120 days, `disableBeforeDestroy`, CMEK org policies, Autokey (HSM, 1-year rotation), import jobs (3 days, no EKM), single-tenant Cloud HSM GA 2025-12-17, Cloud EKM, Key Access Justifications (Assured Workloads only); encryption in transit; lifecycle conditions/actions, Bucket Lock; Confidential VM configurations, Confidential GKE Nodes flags, Confidential Space, `compute.restrictNonConfidentialComputing`; Agent Platform security controls, VPC-SC behaviour, data governance/caching, custom service account, IAM roles, `vertexai.allowedModels`; Model Armor filters and release notes (Agent Platform integration GA 2025-12-03); SCC AI Protection tiers; Artifact Analysis scanning and ODS Cloud Build sample; Binary Authorization concepts, Cloud Run enablement, `run.allowedBinaryAuthorizationPolicies`, `built-by-cloud-build`; VM Manager and Patch; Shielded VM; custom org constraints; SHA custom modules (Premium, quota 100); security posture service.

## Doubts / not verified (written from established knowledge, worth a check)
- GKE enforcement flag `--binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE`, `gcloud container binauthz policy import`, `gcloud container binauthz attestations sign-and-create` (pages fetched did not show them).
- Org policy names `constraints/sql.restrictPublicIp`, `constraints/sql.restrictAuthorizedNetworks`, `constraints/compute.disableSerialPortAccess`, `constraints/storage.publicAccessPrevention`, `constraints/compute.trustedImageProjects` (not re-fetched; also used in gcp-pca chapters).
- `roles/bigquerydatapolicy.maskedReader` role ID (page showed the role name only); signed URL maximum 7 days.
- Secret expiration "deletes the secret" (expiration page not fetched); Secret Manager delayed destruction page failed to load, so the feature is not mentioned.
- Artifact Analysis page says scanning is "disabled by default for packages pushed to Artifact Registry repositories" and may need enabling per repository; the chapter says only that it can be enabled or disabled per repository. Worth a human read.
- `gcloud ai custom-jobs create --service-account` flag and the API service name `aiplatform.googleapis.com` in the VPC-SC command (docs now name the service "Gemini Enterprise Agent Platform" without showing the API name).
- Agents roles (`roles/aiplatform.agents*`) are Beta: mentioned with a warning only.
- MACsec: chapter says "MACsec for Cloud Interconnect" without detailing Dedicated vs Partner support.
- Model Armor floor settings page failed to load; floor settings described only as minimum template requirements.
