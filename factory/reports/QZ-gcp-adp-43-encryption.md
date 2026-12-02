# QZ-gcp-adp-43-encryption — report

File: `content/gcp-adp/quizzes/43-encryption.yaml` (10 questions, 8 single / 2 multi; objectives 4.4.1 ×3, 4.4.2 ×5, 4.4.3 ×2). Check: 0 problem(s), 0 warning(s).

## Verified on the official docs (2026-12-01)
- CSEK (Cloud Storage): key per request, Google keeps only a hash, per-object only (no bucket default), no console upload/download, not supported by Storage Transfer Service or Dataflow.
- BigQuery: "BigQuery and BigLake tables don't support CSEK"; BigQuery service account needs encrypt/decrypt on the key; key location must match the dataset location.
- Cloud Storage CMEK: key ring in the same location as the data; default key applies to new objects; rewrite to re-encrypt; rotation doesn't re-encrypt; destroying a version still in use loses data permanently.
- Cloud KMS: scheduled for destruction default 30 days, restore → disabled; `gcloud kms keys update --rotation-period --next-rotation-time`; rotation not available for asymmetric keys.
- Cloud EKM: key material never leaves the external manager; usable as CMEK for Cloud Storage and BigQuery; protection levels EXTERNAL / EXTERNAL_VPC.
- Cloud SQL SSL modes and default `ALLOW_UNENCRYPTED_AND_ENCRYPTED`; Auth Proxy/connectors always TLS.
- Encryption in transit: TLS to Google APIs via GFE, ALTS between services, VM-to-VM over external IPs not encrypted automatically.

## Chapter / bank issues (to check)
- **KMS multi-region name for EU data.** The BigQuery CMEK page says multi-region datasets need a matching multi-region key ring "such as `us` or `europe`". The chapter's Cloud KMS table says `eu`, and the bank question `gcpadp-4c-kms-location-bq-multiregion` makes `eu` the correct answer. These are likely wrong: Cloud KMS names its European multi-region `europe`. Check this against the Cloud KMS locations page. The quiz avoids the point and uses `US`/`us` only.
- Chapter: "CSEK ... (and legacy Compute Engine disks)" — the Cloud Storage CSEK page doesn't cover Compute Engine; not used.
- Chapter states users need no key permissions with CMEK. The Cloud Storage CMEK page only says the service agent encrypts/decrypts and requesters access objects as usual; consistent but not explicit. Not used.
