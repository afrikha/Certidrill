# Q-gcp-adp-4a — QUESTIONS gcp-adp, management 4.1.1–4.1.4 / 4.2.1 (2026-12-01)

## Result
- 62 files in `content/gcp-adp/questions/management/`, prefix `gcpadp-4a-` (`lp-*` = 4.1.1 ×13, `rp-*` = 4.1.2 ×13, `gcs-*` = 4.1.3 ×12, `share-*` = 4.1.4 ×12, `class-*` = 4.2.1 ×12).
- Types: single 50, multi 12 (3/3/2/2/2 per objective; one "Choose three." with 6 options). Difficulty: 19 easy, 31 medium, 12 hard. Single answers: a 10, b 13, c 14, d 13.
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-4a-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-4a-`: 0 problem(s), 0 warning(s).
- No scoring NOTE (multi is all_or_nothing in the blueprint). Deduplication: management folder had only `gcpadp-4c-` (4.4.x) files; avoided the decision of `gcpadp-1d-bq-load-iam-multi` (Job User + Data Editor for a load job) by testing a table-level Data Editor grant and a three-role read/write case instead.

## Sources (fetched with WebFetch)
BigQuery IAM roles and permissions; IAM roles for Cloud Storage; Uniform bucket-level access; Public access prevention; Signed URLs; Access control lists (ACLs); Managed folders; Introduction to BigQuery sharing; Share sensitive data with data clean rooms; Storage classes; Autoclass; Cloud Storage pricing (cloud.google.com/storage/pricing, docs URL redirects there); Roles overview; Use IAM securely; Authorized views; Introduction to column-level access control; Introduction to BigQuery row-level security; Overview of role recommendations; Overview of IAM Conditions.

## Doubts
- **Data clean rooms launch stage** (`share-clean-room`): the fetched page doesn't state GA or Preview. Used as the correct answer because the course chapter treats it as current; check.
- **Reference titles**: "Roles overview | Identity and Access Management (IAM) | …", "Storage classes | Google Cloud Documentation", "Introduction to BigQuery sharing | Google Cloud Documentation" and "Introduction to BigQuery row-level security | Google Cloud Documentation" are as reported by WebFetch; the product segment may differ slightly.
- **Basic roles on managed folders** (`lp-storage-prefix-condition`, distractor d): based on "basic roles can only be granted project-wide" (IAM roles for Cloud Storage); not stated on the managed folders page.
- **`share-public-exchange` distractor c** (Data Viewer to `allUsers` on a dataset): it is wrong because it gives no discovery or subscription; whether BigQuery accepts `allUsers` on datasets was not checked.
- **Overlap risk with Q-gcp-adp-4b** (4.2.2 lifecycle): `class-avoid-early-delete-change` relies on lifecycle `SetStorageClass` having no early deletion charge (pricing page); 4b may test lifecycle transitions too.
- Spark on "Managed Service for Apache Spark (formerly Dataproc)" named per profile; the Spark BigQuery connector needing Read Session User is from the BigQuery roles page (read sessions), not from a connector page.
