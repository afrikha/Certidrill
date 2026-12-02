# QZ-gcp-pcse-31-sensitive-data — notes

`content/gcp-pcse/quizzes/31-sensitive-data.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 3.1.1 (q1, q3, q6, q10), 3.1.2 (q5, q7), 3.1.3 (q4, q8), 3.1.4 (q2, q9). Positions 6–10: single ×3, multi ×2 (q8, q9).

## Chapter vs current docs (fix in the chapter, not done here)

- **BigQuery masking rules** (3.1.2). "Introduction to data masking" now lists **Random hash** and **First four characters**, which the chapter's list lacks. It also gives an explicit priority order: custom masking routine, random hash, hash (SHA-256), email mask, last four characters, first four characters, date year mask, default masking value, nullify. The chapter says only "the highest-priority rule wins (nullify is last)". I didn't check the launch stage of Random hash, so it isn't used in the quiz.
- **Discovery for Cloud SQL** (3.1.1). The chapter says only "connection details per instance". "Manage connections for use with discovery" adds the following:
  - Discovery creates a default connection for each instance automatically.
  - Each instance needs a database user with read privileges: `SELECT` and `SHOW VIEW` for MySQL, `pg_read_all_data` suggested for PostgreSQL 14+.
  - The password goes in a Secret Manager secret in the instance's project.
  - The service agent needs DLP Organization (or Project) Data Profiles Driver plus Secret Manager Secret Accessor.
  - IAM database authentication is offered only for Cloud SQL for PostgreSQL.
- **Cloud SQL organization policies** (3.1.2). The chapter's table should say that `sql.restrictPublicIp` and `sql.restrictAuthorizedNetworks` aren't retroactive: existing instances keep working until reconfigured. Source: "Cloud SQL organization policies".
- **Secret Manager CMEK** (3.1.3). The chapter says only "CMEK supported". "Enable customer-managed encryption keys for Secret Manager" says:
  - Automatic replication needs a key in `global`, so Cloud EKM can't be used there.
  - User-managed replication needs keys that map exactly to the replica locations.
  - The Secret Manager service agent (`service-PROJECT_NUMBER@gcp-sa-secretmanager.iam.gserviceaccount.com`) needs Encrypter/Decrypter.
- **Workload Identity Federation for GKE** (3.1.4). The chapter's bullet "stops Pods from reading the node's metadata and node service account credentials" needs three nuances:
  - Pods with `hostNetwork: true` still reach the Compute Engine metadata server.
  - GKE's own logging and monitoring agents keep using the node service account.
  - Enabling the feature on an existing cluster doesn't change existing node pools, which need `--workload-metadata=GKE_METADATA`.
  Sources: "About Workload Identity Federation for GKE" and "Authenticate to Google Cloud APIs from GKE workloads".
- "Transformation reference" itself is inconsistent about the crypto hash output: its table says "32-byte hexadecimal string" and the detailed section says base64. The chapter doesn't state a format, so nothing to fix there.

## Doubts / not verified on a fetched page

- q4: "Assign an alias to a secret version" documents `gcloud secrets update SECRET --update-version-aliases=KEY=VALUE` and access by alias. It doesn't say explicitly that running it again with another version moves an existing alias. The explanation says operators move `prod` with this command, which is the natural reading.
- q9: the explanations of the distractors don't come from a fetched page. One says `disable-legacy-endpoints` leaves the v1 endpoint available; the other says Shielded GKE Nodes don't block metadata queries. Both are standard behaviour, but neither was read this session.
- Not re-verified this session: the chapter's service agent name `service-PROJECT_NUMBER@dlp-api.iam.gserviceaccount.com`, `disable-legacy-endpoints`, the HTTPS metadata endpoint and the Secret Manager 64 KiB payload limit. None of them is used in a question.
- "About VM metadata" (Compute Engine) was fetched only partially: the content was truncated after the introduction. q2 relies on "Service accounts" instead: credentials come from the attached service account, and IAM roles and access scopes must both allow access.

## Design notes

- The bank already has 46 questions on 3.1.x and related objectives (5.1.4 discovery and tokenization, 1.4.4 secret-level grants, 3.3.x GKE Workload Identity). I avoided their decisions: FPE, AES-SIV, hash, date shift, transient key, surrogate, k-anonymity, hybrid jobs, discovery to Pub/Sub and SCC, row and column policies, the SHA-256 mask choice, OS Login, serial port, `setMetadata`, and Secret Manager roles, rotation, expiration, delayed destroy, Data Access logs and the global CMEK key.
- New decisions: character masking; ADC through the attached service account; fixed-size bucketing; version aliases; `sql.restrictPublicIp` not retroactive; l-diversity; masking-rule hierarchy; user-managed replication with regional CMEK; GKE metadata server on an existing node pool; and Cloud SQL discovery connections.
- No Preview or deprecated feature is a correct answer.
