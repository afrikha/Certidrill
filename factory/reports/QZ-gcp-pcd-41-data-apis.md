# QZ-gcp-pcd-41-data-apis — report

File: `content/gcp-pcd/quizzes/41-data-apis.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcd 41-data-apis` → 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): Firestore "Security for server client libraries", Pub/Sub "Extend ack time with lease management", Cloud Storage "Retry strategy", Cloud SQL "Connect from Cloud Run", Secret Manager "Quotas and limits" and "Secret Manager best practices", "How Application Default Credentials works", "gcloud services list", Firestore "Transactions and batched writes", IAM "Best practices for using service accounts securely". The IAM "Retry failed requests" page did not return its body (not used).

The mock bank already covers most decisions of 4.1–4.2; the quiz tests other ones (Firestore data role, `services list --available`, batched write, client lease extension beyond 600 s, caching + backoff on quota errors, one service account per service, `ifMetagenerationMatch` for metadata patches, Cloud SQL Admin API + Cloud SQL Client across projects).

## Doubts / unverified
- Q7: the Secret Manager quota page gives the access quota (90,000/min/project) but not the error code; `RESOURCE_EXHAUSTED` is the standard gRPC quota status, not verified on a Secret Manager page. The backoff reference is the Cloud Storage retry page (the generic IAM retry page could not be read). Secret Manager best practices recommend pinning versions read at startup; Q7's distractor is wrong only because of the stem's "new version within one hour without redeployment" requirement.
- Q10: the "Connect from Cloud Run" page says to enable the Cloud SQL Admin API "in the project you are connecting from" and to grant Cloud SQL Client; that the role must be on the instance's project for a cross-project connection is standard IAM, not quoted from a fetched page. The page doesn't mention authorized networks (the chapter's claim that connectors don't need them was not re-verified).
- Q3: the Firestore page gives role IDs, not titles; the quiz uses role IDs only.

## Chapter issues (41-data-apis.en.md)
- Pub/Sub table: "Acknowledgment deadline ... client libraries extend it automatically while processing" — correct, but the chapter doesn't say that the extension is capped (maximum extension period, one hour by default, configurable). Worth one line.
- Secret Manager best practices recommend referencing a pinned version number rather than `latest`; the chapter's `--set-secrets=DB_PASS=orders-db-pass:latest` example contradicts that recommendation (works, but not best practice).
- Cloud SQL section: the requirement to enable the Cloud SQL Admin API in the connecting project (for connectors, the Auth Proxy and Cloud Run's Cloud SQL connection) is not mentioned; it is a common exam trap.
