# Q-mla-c02-1a — QUESTIONS MLA-C02, domain `data`, objectives 1.1.1 to 1.1.6 (English only, 2026-12-28)

48 files in `content/mla-c02/questions/data/`, prefix `mlac02-1a-`: 8 for each objective.

- Types: 40 single, 8 multi (7 "Choose two.", 1 "Choose three.").
- Difficulty: 15 easy, 23 medium, 10 hard.
- Positions of the right answer (single): a 10, b 10, c 9, d 11.
- Check: `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-1a-` → 48 files, 0 problem.

## Sources
AWS documentation, public Markdown copies read with `curl` on 2026-12-28. Every reference page was fetched and its title compared with the file. Some guessed addresses returned 404 (wrong names, not refusals). No site refused access. No practice assessment, sample question or third-party question site was opened.

## Contradictions between AWS pages (no answer depends on them)
- **S3 request rates**: 11,000 GET per second per partitioned prefix in the S3 guide, 5,500 in the Athena guide. No number is given in `s3-slow-down`.
- **AWS Glue in a VPC**: the JDBC page says not to use a private subnet without internet access, the S3 endpoint page says that no NAT device is needed. `glue-private-database` only asks that the S3 traffic stays on the Amazon network.
- **Feature Store `point_in_time_accurate_join`**: on one page, the method list describes the comparison of event times in the opposite direction to the example. `features-known-at-the-time` tests the principle and doesn't name the method.

## Not read on an AWS page (general knowledge)
- `opensearch-deep-export`: effect of `index.max_result_window` and depth limit of `from`/`size` (the AWS page only says that PIT with `search_after` is preferred for deep paging).
- `volume-iops-limit`: io2 costs more than gp3 for the same IOPS; st1 gives few IOPS.
- `late-events-sliding-window`: sliding windows and watermarks are Apache Flink features; the AWS pages read cover event time, checkpoints and a tumbling window.
- `more-rows-after-join`, `large-and-small-table`: behavior of joins, `distinct` and cache in Spark.
- `one-large-gzip-file`: Parquet files with Snappy blocks stay splittable.
- `reprocess-last-week`: SQS and SNS distractors. `ebs-volume-to-s3`: EBS isn't in the list of training data sources read; no page states the exclusion.

## Points for the reviewer
- **New in Kinesis Data Streams**: queues, and direct delivery to S3 or Iceberg tables without a consumer. The Firehose question (`clickstream-no-code`) therefore opposes Firehose to a data stream read by an application on EC2, not to a data stream alone. Chapter 11 doesn't mention these features.
- **New EBS types** `gp3a` and `io2a`: not offered as options. Chapter 11 doesn't mention them.
- `six-of-four-hundred-columns` and `small-files-date-filter` both concern Athena scans, but test different decisions (format; partitions and file size).

## Deviations
None on counts, types or difficulty mix.
- The right answer is the longest option in 11 of the 40 single questions.
