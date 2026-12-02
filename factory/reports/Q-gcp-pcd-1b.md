# Q-gcp-pcd-1b — report

56 questions in `content/gcp-pcd/questions/design/` (`gcppcd-1b-*`): 7 per objective (1.1.8–1.1.14, 1.2.1), single 45 / multi 11, difficulty 11 easy / 28 medium / 17 hard. `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-1b-` and `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-1b-`: 0 problem(s), 0 warning(s). No existing gcp-pcd questions were present to compare stems with when the batch was written.

## Doubts and deviations

- **Reference titles inferred.** The SpikeArrest and Quota policy pages were fetched (content confirmed) but the fetch tool showed only "Quota policy" as title and none for SpikeArrest; titles were written in the usual "X | Apigee | Google Cloud Documentation" form. Check: `gcppcd-1b-apigee-*`.
- **API Gateway backend identity.** `gcppcd-1b-apigw-private-run-backend` says the API config is created with gateway-sa as the backend service account; the fetched page confirms the Invoker role, not the exact gcloud flag (`--backend-auth-service-account`), so no flag is named.
- **Regional Persistent Disk.** The fetched page (now "Build HA services using synchronously replicated disks") was truncated; synchronous two-zone replication is confirmed, the failover is described only as "attach the disk to the standby VM" (force-attach not named). `gcppcd-1b-regional-pd-legacy-failover`.
- **Eventarc.** The providers page lists the GKE destination among pre-GA features, so no question uses GKE as an Eventarc target. Data Access audit logs for Cloud Storage being off by default (distractor in `gcppcd-1b-eventarc-storage-finalized`) comes from general knowledge, not a fetched page.
- **Cloud Run revision deletion.** "A revision that serves traffic can't be deleted" (distractors in `run-rollback-revision`, `run-split-pins-new-revisions`) is inferred from the traffic-migration page, which only states that 0%-traffic revisions can be deleted.
- **Firestore multi-region synchronous replication** was not verified, so it was left out (the zonal multi-select uses Cloud SQL HA and regional Spanner instead).
- **Spanner dual-region**: the fetched page says Google-managed failover can take up to 45 minutes; only multi-region is used as the "automatic regional failover" answer.
- The shared WebFetch budget ran out twice during research; the Cloud Run CPU limits page could not be fetched, so the CPU question relies on the memory-limits page (minimum vCPU per memory size).
