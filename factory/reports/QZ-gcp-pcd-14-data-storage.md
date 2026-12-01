# QZ-gcp-pcd-14-data-storage — report

Quiz: `content/gcp-pcd/quizzes/14-data-storage.yaml` (10 questions, en only; 8 single, 2 multi in positions 7 and 8). Check: 0 problem(s), 0 warning(s).

## Verified on docs.cloud.google.com (fetched 2026-12-01)
- BigQuery overview; Firestore index overview (composite indexes now called "manual indexes"; 500 writes/s for sequential indexed fields).
- Signed URLs: 7 days max, XML API only; `gcloud storage sign-url` defaults to GET and 1 hour, max 12 hours except with a private key file.
- Cloud Storage consistency: access grants/revocations eventually consistent (~1 minute); cached public objects up to 60 min without Cache-Control.
- BigQuery DTS: Amazon S3 and Cloud Storage sources unlabeled (GA); several other sources Preview.
- Bigtable app profiles: single-row transactions never allowed with multi-cluster routing.
- AlloyDB cross-region replication: asynchronous; secondary readable, not writable until promoted; switchover with zero data loss (no stage label); cross-region failover is Preview (not used as an answer).
- Pub/Sub BigQuery subscriptions: at-least-once only; failed writes nacked, then dead-letter topic with a failure-reason attribute.
- Spanner: regional config three read-write replicas in three zones, >= 99.99 % SLA; schema design: non-interleaved index on a monotonic column hotspots, fix with shard ID prefix or interleaving.

## Doubts / chapter issues
- Bigtable schema page now says "To create a secondary index, use a continuous materialized view"; the chapter offers "a second table with another key, or a continuous materialized view". Launch stage of continuous materialized views not stated on the page: not used in the quiz. The page also advises against separate tables for similar data (1,000-table limit), which nuances the chapter's "second table" advice.
- Firestore docs now name composite indexes "manual indexes"; chapter still says composite (quiz uses "composite (manual) index").
- Chapter says `gcloud storage sign-url` with impersonation is limited to 12 hours: the reference page states the 12-hour max and the 7-day exception only for key files / activated service accounts; impersonation is implied, not explicit.
- Spanner multi-region 99.999 %: the instance-configurations page states 99.999 % only for dual-region; chapter's "up to 99.999 %" is fine but unverified for multi-region here.
- Chapter's AlloyDB row "recent writes can be lost on a cross-region failover": the page doesn't state data loss for promotion; failover is Preview.
- Q9 picks Spanner for regional write scale; bank `gcppcd-1d-store-global-writes` also answers Spanner but for multi-region writes (different deciding requirement).
