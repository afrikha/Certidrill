# Q-gcp-pcde-2b — questions gcp-pcde, domain cicd (2.1.5, 2.2.1, 2.2.2, 2.3.1)

## Output
55 files `content/gcp-pcde/questions/cicd/gcppcde-2b-*.yaml`, English only, `status: draft`.
- 2.1.5: 14, 2.2.1: 14, 2.2.2: 14, 2.3.1: 13.
- Types: single 44, multi 11 ("Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all or nothing).
- Difficulty: 12 easy / 27 medium / 16 hard (22 / 49 / 29 %).
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-2b-` → 55 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-2b-` → 0 problem(s), 0 warning(s).

## Overlap avoided with other batches
I checked the stems already in the bank (2a, 1a, 1c). I replaced drafts that repeated decisions already tested:
- 2a-deploy-verify-tests: verify job after staging.
- 2a-trig-deploy-auto-promote: promoteReleaseRule with a wait.
- 2a-trig-deploy-repair: repairRolloutRule.
- 2a-ar-cmek-existing-repo: CMEK on an existing repository.
- 2a-ar-pubsub-gcr-topic: the `gcr` topic.
- 2a-trig-user-sa-logging: logging option with a user-specified service account.
- 1c-run-canary-tag, 1c-run-split-persists and 1c-run-rollback-revision: Cloud Run tags, a split that persists, and rollback to a revision.
- 1a-aggregated-sink-central-bucket: an aggregated sink to a central log bucket.

## Facts verified (WebFetch, 2026-12-01)
Cloud Deploy:
- Approvals: `requireApproval` per target and multi-target; `roles/clouddeploy.approver`; approve and reject commands; a rejected rollout can't be approved later unless the release is promoted again; Manifest diff tab; `clouddeploy-approvals` topic.
- Deploy policies: `rolloutRestriction`; one-time and weekly windows with a required time zone; the restricted actions; they apply to manual and automated actions; `clouddeploy.deployPolicies.override` is in `roles/clouddeploy.policyOverrider` and policyAdmin; `--override-deploy-policies`.
- Canary: one phase per percentage plus `stable`; 100 % only with the Gateway API; Cloud Run jobs aren't supported.
- Rollback: `gcloud deploy targets rollback` creates a new rollout of the last successful release by default.
- Automation rules: promote, timed promote (cron), advance (with wait), repair (attempts, then rollback).
- Verify: a non-zero exit fails the rollout; retry-job.
- Predeploy and postdeploy hooks: logs in Cloud Build.
- Notification topics: the user creates them; operations carry Start, Succeed and Failure.
- Terminology: pipeline snapshot, rendered manifests kept in Cloud Storage, one rollout per release per target.
- Automatic labels and the `clouddeploy.disableServiceLabelGeneration` constraint.
- Audit logging: CreateRelease, ApproveRollout and UpdateTarget are Admin Activity; Get and List are ADMIN_READ.

Cloud Build and logging:
- Approval gate: Cloud Build Approver role, PENDING status, notifiers.
- Provenance: needs the `images` field, and isn't generated with an explicit `docker push` step; `requestedVerifyOption: VERIFIED`; `--show-provenance`; slsa-verifier.
- User-managed service account: needs CLOUD_LOGGING_ONLY or GCS_ONLY with a bucket.
- Routing overview: `_Required` gets Admin Activity, System Event and Access Transparency logs, with no exclusions.

Artifact Registry and Cloud Run:
- Artifact Registry audit logging: pull and push are Data Access; DeleteTag and SetIamPolicy are Admin Activity.
- `gcr` topic: INSERT and DELETE events; the docs say to create the topic.
- Artifact Registry CMEK: set only at creation; key location must match; service agent email; effect of losing the key; the two organization policy constraints.
- Cloud Run: traffic commands; Admin Activity methods for service create, replace and update.

Cloud KMS:
- Key rotation: symmetric keys only; no re-encryption.
- Destroy and restore: 30-day default; a restored version is disabled; the minimum destroy scheduled duration constraint.
- Separation of duties.
- Permissions and roles: Signer role ID and permissions; Admin has no use permissions.
- Cloud HSM: FIPS 140-2 Level 3, `--protection-level=hsm`.
- Envelope encryption: 64 KiB limit.
- Autokey: folder or project scope, HSM keys, one-year rotation, Artifact Registry, Storage and BigQuery dataset support.
- Key purposes: fixed at creation; `ec-sign-p256-sha256`.

SRE workbook (canarying) and SRE book (launches, feature flags).

## Doubts / not printed on a fetched page
- Main doubt: `timedPromoteReleaseRule` time zone. The automation page says "cron schedule" only, and question `cd-timed-promotion` says the schedule runs "in the Europe/Paris time zone". I believe the rule has a `timeZone` field, but I didn't verify it.
- I assume the Cloud Deploy Releaser role does not include approving rollouts. This was not printed on a fetched page. It is used in `cd-approver-least-priv` and `cd-separation-duties`.
- The Cloud Build Approver role ID was not printed. Questions use the display name only.
- 400-day retention of `_Required`: the routing page fetched did not print the figure. It is used in `audit-trigger-change`.
- `gcloud deploy rollouts advance` and `rollouts list`: these commands are well known but were not printed on the pages fetched.
- Kubernetes Deployments page: the fetch returned only navigation. The facts come from established knowledge: Recreate, RollingUpdate maxSurge and maxUnavailable, readiness, and PodDisruptionBudgets not applying to rollouts.
- MIG `--canary-version template=...,target-size=...`: the MIG page was truncated before that section. The syntax comes from established knowledge.
- The title of the Cloud Deploy labels page is given as "Using annotations and labels with Cloud Deploy | Google Cloud Documentation". The pipe suffix is assumed.
- Course discrepancy for the FIX pass: chapter 21 says that an explicit `push` step plus `images` still produces provenance. The provenance page says Cloud Build cannot generate provenance when an explicit `docker push` step is used. Question `audit-verify-provenance` follows the documentation.
