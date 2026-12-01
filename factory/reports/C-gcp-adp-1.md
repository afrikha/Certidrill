# C-gcp-adp-1 — COURSE gcp-adp (2026-11-30)

Chapters written (English only): `00-getting-started`, `11-prepare-process-data`, `12-extract-load-data`, `21-analyze-visualize`. `check-cert.ts` and `content:validate`: 0 problems for these chapters.

## Verified on docs.cloud.google.com (WebFetch)
- Transfer Appliance: TA40 (40 TB) and TA300 (300 TB) usable; AES-256, CMEK supported; Google's example 300 TB at 100 Mbps ≈ 9 months vs < 25 days capture + ~10 business days. No deprecation notice.
- Storage Transfer Service sources and `gcloud transfer jobs create` flags (`--source-creds-file`, `--source-agent-pool`, `--schedule-repeats-every`, `--delete-from`, `--overwrite-when`). Transfer-options guidance: on-premises < 1 TB → `gcloud storage`, > 1 TB → STS or Transfer Appliance.
- BigQuery Data Transfer Service sources (several Preview sources, not used); Cloud Storage transfers: default every 24 h, minimum 15 min, `APPEND`/`MIRROR`, destination table must exist.
- Database Migration Service (continuous vs one-time, homogeneous vs heterogeneous, conversion workspaces); Datastream sources and destinations.
- Cloud Storage locations, Rapid Bucket (zonal buckets, **GA 2026-03-10** per release notes), default RPO 12 h, turbo replication 15 min (dual-region only), `--rpo=ASYNC_TURBO`.
- BigQuery load formats, CSV limits, Avro advantages, `LOAD DATA`; Colab Enterprise and BigQuery notebooks; Looker vs Data Studio comparison; LookML terms; Development/Production Mode.

## Doubts and deviations
- **New rename not in the profile**: Dataplex Universal Catalog → **Knowledge Catalog** (renamed 2026-04-10; APIs, CLI and IAM names unchanged). Used in chapters 00 and 11 for data profiling and data quality scans. Suggest adding it to `factory/profiles/gcp-adp.md`.
- **BigQuery data preparation**: launch stage not stated on its page (only one entry point marked Preview). Mentioned in one table row as an option, not as a decision rule; question writers should not make it a correct answer without checking.
- **Fences**: used `sql` and `python` as announced in `course.yaml` (accepted by the validator), contrary to the bash/yaml/json/text list of BRIEF-GCP. LookML in `text`.
- **Question format**: chapter 00 says most questions are 4-option multiple choice and that Certidrill also includes multiple select (the certification page says "multiple choice" only; see A-gcp-adp report).
- Not verified on a fetched page, written from well-established knowledge: `bq load --replace` and `--max_bad_records`, `NEWLINE_DELIMITED_JSON`, `bq query --maximum_bytes_billed/--destination_table`, `%%bigquery` magic, BigQuery DataFrames `read_gbq`/`to_pandas`, Dataform assertion names (`nonNull`, `uniqueKey`), Data Studio owner's/viewer's credentials, Looker folder access levels and scheduling. Worth a reviewer's glance.
- The `gcloud storage buckets create` reference says a bucket location "cannot be changed after creation", while the locations page mentions bucket relocation (requires Storage Intelligence). The chapters make no claim either way for Cloud Storage.
