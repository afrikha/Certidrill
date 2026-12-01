# FIX-gcp-adp-course — correction pass, course chapters (2026-12-01)

Scope: `content/gcp-adp/course/chapters/*.en.md` (English only, no French files), `factory/profiles/gcp-adp.md`, plus two bank questions flagged by the QZ reports. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged.

Checks: `npm run -s content:validate -- --cert gcp-adp` → 630 files, 0 problem(s), 0 warning(s); course 10 chapters, 44/44 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-adp` → 0. `npx tsx factory/check-quiz.ts gcp-adp` → 0 problem(s), 0 warning(s). `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-4c-` → 0.

## Errors fixed

- **Cloud KMS multi-region for EU data** (QZ-43). The Cloud KMS locations page lists `europe` (and `eur3`…`eur8`, `de`, `it`), no `eu`. Chapter 43 location row now says `us` for `US`, `europe` for `EU`. Bank: `gcpadp-4c-kms-location-bq-multiregion` correct answer c is now `europe`, option d is now `eu` (trap explained), reference switched to "Cloud KMS locations | Cloud Key Management Service | Google Cloud Documentation" (title fetched). `gcpadp-4c-dataflow-pipeline-cmek` distractor d reworded to "a key in the `europe` multi-region" (still wrong: Dataflow needs a regional key). https://docs.cloud.google.com/kms/docs/locations
- **Ch 22 remote model endpoint**: `gemini-2.5-pro` is no longer in the explicit supported list of the CREATE MODEL (remote, Gemini) reference; example now uses `gemini-3.5-flash` (listed).
- **Ch 22 `ML.EVALUATE`**: added that calling it without input data is deprecated for `ARIMA_PLUS` / `ARIMA_PLUS_XREG` (use `ML.ARIMA_EVALUATE`); other models still return training-time metrics (body and key points). Confirmed on the ML.EVALUATE reference.
- **Ch 31 Data Fusion**: "Mainly batch" → "Batch and real-time"; the overview says it builds both. Kept Dataflow as the usual streaming answer.
- **Ch 32 Pub/Sub decision table**: "BigQuery subscription with a single message transform" → SMT (JavaScript UDF) on the topic, then a BigQuery subscription (SMTs GA 2025-06-02 per Pub/Sub release notes; the SMT page doesn't say whether BigQuery subscriptions accept subscription SMTs, so nothing depends on it).
- **Ch 42 BigQuery long-term storage**: "about 50 % cheaper" → automatic discount; pricing page says "approximately 50%" but its rate table shows ~50 % (physical) and ~30 % (logical).
- **Ch 43 CSEK row**: "(and legacy Compute Engine disks)" → "(Compute Engine CSEK is deprecated)", in line with the profile.

## Gaps filled (quiz or bank relies on them)

- Ch 11: data quality rule name "statistic check" (mean, min, max; `StatisticRangeExpectation`), from the Knowledge Catalog auto data quality page. CSEK tip: Storage Transfer Service **and Dataflow** don't support CSEK objects; copy them with `gcloud storage cp/rsync --encryption-key / --decryption-keys` (up to 100 decryption keys; flags from local `gcloud storage cp --help`).
- Ch 12: BigQuery multi-regions give no regional redundancy (locations page); bucket in the same location as the dataset for Cloud Storage loads (CSV load page), cross-region load jobs billed for network transfer (pricing page); batch loads free on the shared pool, Storage Write API first 2 TiB/month free; legacy `insertAll` now documented as Storage Write API (REST).
- Ch 32: data sampling (exception sampling on by default from Beam 2.51 Java/Python, Data Sampling tab of the Logs panel); Airflow REST-API trigger needs Composer User (`roles/composer.user`) and doesn't work with Private IP or VPC Service Controls.
- Ch 41: DCL `GRANT` resource types include `PROJECT`; UBLA disable blockers (IAM conditions, managed folders, org policy) besides 90 days; BigQuery export to Cloud Storage needs `storage.objects.create` and `storage.objects.delete` (Object Admin or Storage Admin).

## Profile

- Added Dataplex Universal Catalog → Knowledge Catalog (2026-04-10) to the names bullet, and the KMS `europe` vs `eu` trap.

## Not changed / doubts

- Quiz `12-extract-load-data` Q9 states the bucket "must be" in the dataset location; the pricing page now mentions billed cross-region loads. The answer still holds through the stem's Germany residency requirement (quizzes out of scope).
- `ML.EVALUATE` without input: no bank question uses it on an ARIMA model.
- Not re-verified: Transfer Appliance figures, "linked dataset always current", Firestore listeners/offline sync, `--decryption-keys` up-to-100 applying to `rsync` (stated on the CSEK page for gcloud in general).
- Chapter word counts are above 2,200 for 22, 32 and 42 (unchanged deviation, now slightly longer).
