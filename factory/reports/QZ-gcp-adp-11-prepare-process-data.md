# QZ-gcp-adp-11-prepare-process-data — report

File: `content/gcp-adp/quizzes/11-prepare-process-data.yaml` (10 questions, en only). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): Knowledge Catalog auto data quality overview, `gcloud transfer jobs create` reference, Cloud Storage customer-supplied encryption keys, BigQuery data preparation overview, "What is ETL?" (cloud.google.com/learn).

## Doubts and unverified facts
- BigQuery data preparation (Q3, Q8): the overview page shows no launch-stage label for the feature itself; only the "Pipelines & Connections" entry point is marked Preview. Treated as GA (as the chapter does). Re-check if a Preview banner appears.
- Q10: the CSEK page confirms that `gcloud storage` supports CSEK (encryption key and up to 100 decryption keys) and that Storage Transfer Service and Dataflow don't. The exact `rsync` flags (`--encryption-key`, `--decryption-keys`) were not fetched, so the option names no flag.
- Q7: the gcloud reference says HDFS sources require an agent; the per-source flag name for HDFS isn't spelled out there (the option names no flag).
- Statistic check: the page lists only mean, min and max (no standard deviation).

## Chapter vs current docs
- Chapter section "Assessing data quality" says "statistic range"; the console name on the docs is "Statistic check" (`StatisticRangeExpectation`). Not wrong, could add the console name.
- Chapter tip says Storage Transfer Service doesn't work with CSEK; the docs say the same for Dataflow, and the chapter doesn't say how to copy CSEK objects (`gcloud storage` with the keys). Q10 relies on this; worth one sentence in the chapter.
- Chapter's Transfer Appliance capacities (TA40/TA300) and timing example not re-verified (not used as a deciding fact; Q7 mentions TA300 only as a distractor).
- No error found in the chapter.
