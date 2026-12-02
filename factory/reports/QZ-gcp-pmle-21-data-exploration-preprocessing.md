# QZ-gcp-pmle-21-data-exploration-preprocessing (2026-12-01)

File: `content/gcp-pmle/quizzes/21-data-exploration-preprocessing.yaml`. It has 10 questions in English only: 8 single and 2 multi (07 and 09, choose two, 5 options, no scoring note because multi is all_or_nothing). Difficulty runs 1,1,2,2,2,3,3,3,3,3.
Objectives: 2.1.1 (01, 08), 2.1.2 (04, 06, 09), 2.1.3 (03, 10), 2.1.4 (02, 05, 07).
Check: `npx tsx factory/check-quiz.ts gcp-pmle 21-data-exploration-preprocessing` gives 0 problem(s) and 0 warning(s).

## Pages fetched
- Create a feature group: a view can be the source, multiple entity ID columns are allowed, the timestamp column name can be set, and `static_data_source` exists.
- SDP Transformation reference
- Knowledge Catalog: About data profiling
- TF Transform: Get started. The old Architecture Center preprocessing URL now redirects there.
- BigQuery: Introduction to column-level access control
- Cloud Storage: Bucket locations
- BigQuery Storage Read API
- Managed Service for Apache Spark serverless overview
- Dataflow overview

## Doubts and unverified facts
- 01: The product name **Knowledge Catalog** (formerly Dataplex Universal Catalog) is confirmed on the page. The URL still uses `/dataplex/`. Lightweight profiling mode is Preview, but the question relies only on standard scans.
- 01, distractor a: "`ML.FEATURE_INFO` takes a model, not a table" comes from long-standing knowledge, not from a fetched page.
- 05: The fetched page doesn't name the Masked Reader role. Only "null, default, or hashed content" is quoted there. The role name in distractor b comes from knowledge.
- 07: The HMAC-SHA-256 crypto hash is on the page. "The same key gives the same token across tables" is inferred from the hash being keyed, because the page doesn't state it in those words.
- 08: The "roughly 100 MB shards" guidance (chapter) wasn't checked on a fetched page, so the question only says "large shard files". The bucket locations page says multi-regions always incur outbound transfer charges on reads. It also recommends **zonal buckets** for AI/ML workloads, which the chapter doesn't mention. You might add that to chapter 21 (2.1.1).
- 09: The two decisions also appear separately in the bank (`gcppmle-2a-existing-pyspark-migration`, `gcppmle-2a-streaming-window-features`). The quiz combines them in a new scenario as a multi. It's not a repeat, but it's close.
- 10: Using `static_data_source = true` to mark non-time-series data is on the page. The consequence for point-in-time training sets is my inference.
- Chapter 21 (see also report Q-gcp-pmle-2a): the chapter says point-in-time lookups are done "through Feature Store". The SDK historical serving path is Preview, and the BigQuery `ML.FEATURES_AT_TIME` functions are the GA path. The quiz avoids the point.
- Chapter 21 doesn't say that feature groups accept BigQuery **views** or **multiple entity ID columns** (both confirmed on the fetched page, and both used in 03 and 10). Consider adding them to the Feature Store section.
