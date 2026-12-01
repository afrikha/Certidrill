# Q-gcp-adp-1d — report

18 questions, objective 1.2.6, prefix `gcpadp-1d-` (single 14, multi 4; difficulty 5/9/4). Validator: 0 problem(s).

## Doubts and choices

- **Storage Write API naming.** The docs now title the legacy streaming method page "Use the Storage Write API (REST)" (formerly `tabledata.insertAll`) and recommend the gRPC API for new projects. Questions name it "Storage Write API (gRPC)" explicitly; the REST/insertAll option is described with both names (`gcpadp-1d-write-api-streaming-app`). The course chapter 12 still says "legacy `insertAll`": consider adding "(now documented as Storage Write API (REST))".
- **Local file loads.** The fetched part of "Batch load data" states the no-wildcard / no-comma-list rule in the console section for local files; the same rule for `bq` local loads is from the general limitations (not seen in the fetched excerpt). `gcpadp-1d-local-files-stage-gcs` relies on it.
- **Load job quotas** mentioned in one distractor explanation (`write-api-streaming-app`, option c) without a figure; the per-table daily limit was not fetched.
- **Cross-region loads.** The pricing page now mentions billed cross-region load jobs, while the CSV page (console) still says the bucket must be in the dataset's location: no question tests bucket/dataset location.
- **Cloud SQL import permission.** The doc names `storage.objectAdmin` or a custom role with `storage.objects.get` (REST steps mention `objectViewer`); the correct option says "a role that includes `storage.objects.get`" to stay exact.
- **BigQuery pricing page title** returned as "BigQuery | Google Cloud" by the fetch; reference dropped, only docs pages cited.
- Existing coverage avoided: STS sources/options, BQDTS Azure/S3/Ads/backfill, `--max_bad_records`, `--skip_leading_rows`, `gcloud storage rsync` sync, one-time `gcloud storage cp` vs STS, Pub/Sub BigQuery subscription, Firestore export into BigQuery.
