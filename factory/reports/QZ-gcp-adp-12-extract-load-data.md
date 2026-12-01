# QZ-gcp-adp-12-extract-load-data — report

File: `content/gcp-adp/quizzes/12-extract-load-data.yaml` (10 questions, en only). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): BigQuery "Introduction to loading data", "Load CSV data from Cloud Storage", "Load Avro data from Cloud Storage", "Introduction to external data sources", BigQuery pricing (ingestion), Cloud Storage "Bucket locations", Database Migration Service overview, Firestore overview (Native mode), "Introduction to the BigQuery Data Transfer Service" (also "Batch load data", which came back truncated).

## Doubts and unverified facts
- Q4 (Firestore MongoDB-compatible API): the Firestore overview presents it without a Preview label; launch stage not separately checked.
- Q5/Q10: Datastream destinations (BigQuery, Cloud Storage, not Cloud SQL) stated from the chapter and the bank, not re-fetched this time.
- Q7: Pub/Sub throughput charges for the BigQuery-subscription distractor are general knowledge, not fetched. The pricing page lists batch loading as free on the shared `default-pipeline` slot pool and the Storage Write API (gRPC) at a per-GiB price with the first 2 TiB per month free.
- DTS ServiceNow connector: listed without a Preview label (presumed GA); Microsoft SQL Server source is Preview.

## Chapter vs current docs
- Location section: the chapter doesn't say that, for loads from Cloud Storage, the bucket must be in the same location as the dataset (CSV loading page). Q9 relies on this; worth adding to "Choosing a location type" or "Loading data".
- Loading section: the exam trap says streaming "costs more"; the pricing page shows the Storage Write API's first 2 TiB per month are free, so the statement holds for large volumes only. Suggest adding the free tier.
- Cloud Storage zonal buckets: the locations page confirms "Zonal locations for buckets are only available through Rapid Bucket" but gives no launch stage; not used in the quiz.
- Firestore: the overview page no longer describes real-time listeners or offline sync (only navigation links); the chapter's comparison mentions them. Not contradicted, not verified.
- No error found in the chapter.
