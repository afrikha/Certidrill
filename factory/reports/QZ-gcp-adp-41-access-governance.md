# QZ-gcp-adp-41-access-governance — report

File: `content/gcp-adp/quizzes/41-access-governance.yaml` (10 questions, 8 single / 2 multi; objectives 4.1.1 ×3, 4.1.2 ×3, 4.1.3 ×3, 4.1.4 ×1). Check: 0 problem(s), 0 warning(s).

## Verified on the official docs (2026-12-01)
- BigQuery Job User can be granted only on projects, folders, organizations; Metadata Viewer lacks `bigquery.tables.getData`; Data Viewer includes `getData` and `bigquery.tables.export` (bigquery/docs/access-control).
- DCL `GRANT ... ON SCHEMA|TABLE|VIEW|EXTERNAL TABLE|PROJECT` (data-control-language).
- V4 signed URL max 604,800 s (7 days).
- Public access prevention per bucket; blocks `allUsers`/`allAuthenticatedUsers` via IAM and ACLs; doesn't apply to signed URLs.
- UBLA: ACL requests fail with 400; can be disabled before 90 consecutive days only if no IAM conditions, no managed folders, no org policy; saved ACLs come back.
- Subscribing to a listing: Analytics Hub Subscriber (publisher side) + BigQuery User / `bigquery.datasets.create` (subscriber project); linked datasets read-only.
- Export to Cloud Storage needs `storage.objects.create` **and** `storage.objects.delete`; the page lists Storage Object Admin and Storage Admin.
- Row-level security: users not in any grantee list see no rows; former full-access users need a TRUE filter; policies are additive.
- IAM Conditions: Cloud Storage object resource name `projects/_/buckets/BUCKET/objects/OBJECT`.

## Chapter / bank issues
- Chapter: the DCL section implies grants only on datasets/tables; DCL now also accepts `ON PROJECT` (not wrong, but worth a line).
- Chapter: UBLA "can be disabled within 90 days" omits the other blockers (IAM conditions, managed folders, org policy constraint) listed by the doc.
- Chapter: "Storage Object Creator ... no overwrite" and export: an extract job to Cloud Storage needs `storage.objects.delete` too (doc lists Object Admin / Admin); the chapter doesn't mention it.
- "Linked dataset ... always current" (chapter) is not stated on the subscribe page fetched; not used in the quiz.

## Doubts
- Q9 says Storage Object Admin is the least privilege "among the listed roles"; Storage Object User also has create+delete but the export page does not list it, so it is deliberately not offered.
