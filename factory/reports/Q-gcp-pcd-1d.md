# Q-gcp-pcd-1d — report

35 questions in `content/gcp-pcd/questions/design/` (prefix `gcppcd-1d-`), 7 per objective 1.3.1–1.3.5; single 28, multi 7; difficulty 7 easy / 18 medium / 10 hard. `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-1d-` and `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-1d-`: 0 problem(s). No earlier gcp-pcd questions existed to compare stems with.

## Verification

- The shared WebFetch budget ran out partway through. Facts were checked on these fetched pages: Spanner schema design, reads, secondary indexes, schemas overview, instance configurations; Bigtable overview, schema design, replication overview; Firestore best practices and distributed counters; Cloud SQL replication; AlloyDB overview; Cloud Storage consistency, signed URLs, V4 signing with tools, signatures (policy documents), HTML form uploads; gcloud storage sign-url; BigQuery Storage Write API, loading data, clustered tables; Pub/Sub BigQuery subscriptions; Memorystore for Valkey overview; Datastream overview.
- Two references were NOT fetched by me (fetch refused, budget exhausted); title/URL reused from other gcp banks: "Firestore overview" (`gcppcd-1d-store-mobile-offline`, `-store-video-metadata`) and "Cloud SQL overview" (`gcppcd-1d-store-regional-mysql`). Re-check these.

## Doubts (facts stated from knowledge, not confirmed on a fetched page)

- Firestore: offline persistence and real-time listeners of the client libraries; 1 MiB document limit; composite index behaviour (`schema-firestore-*`, `store-mobile-offline`).
- Bigtable: single-row transactions not allowed with multi-cluster routing (`cons-bigtable-routing`, option c).
- Cloud Run session affinity is best effort (`store-session-cache`, option b).
- Spanner stale reads served by a nearby replica (`cons-spanner-stale-read`): only "15 seconds is a reasonable staleness value" was confirmed; Spanner PostgreSQL interface is partial compatibility (`store-htap-postgres`, option b).
- Cloud Storage objects up to 5 TiB (`store-video-metadata`); BigQuery date-sharded tables vs partitioning recommendation (`bq-partition-cluster`, option b) not on a fetched page.
- `gcloud storage sign-url --duration=30m` value format taken from the course chapter.
- `surl-signer-roles`: the doc says Token Creator for a compute-attached SA "should be granted on the project that contains the service account"; the option avoids naming the resource.
