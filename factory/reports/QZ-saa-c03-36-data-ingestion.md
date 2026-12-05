# QZ-saa-c03-36-data-ingestion — report

Quiz: `content/saa-c03/quizzes/36-data-ingestion.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

Objectives: 3.5.2 (q1), 3.5.7 (q2), 3.5.3 (q3), 3.5.6 (q4, q10), 3.5.13 (q5, q9), 3.5.5 (q6), 3.5.9 (q7), 3.5.10 (q8). Multi at positions 6 and 9.

## Pages fetched (2026-12-05)
Kinesis quotas, key concepts, enhanced fan-out; Firehose record format conversion and Firehose FAQ; Data Exchange what-is; Volume Gateway what-is; DataSync what-is and S3 location; S3 presigned URLs; Cognito identity pools.

## Chapter issues
- Sizes table: Data Firehose maximum record size is 1,024 KB (Direct PUT or Kinesis Data Streams source) and 10 MB for an Amazon MSK source, per the Firehose FAQ; the chapter says "up to 1,000 KB".
- Firehose buffering: the FAQ says the buffer size range is 64–128 MB (default 128 MB) when Parquet conversion or dynamic partitioning is enabled. The chapter gives only the generic 1–128 MiB, default 5. The default 5 MiB / 300 s could not be verified: two Firehose buffering pages returned only metadata. q5 does not state defaults.
- Kinesis quotas page: on-demand stream default is 4 MB/s write **and 8 MB/s read**; maximum up to 10 GB/s write in us-east-1, us-west-2 and eu-west-1 (200 MB/s elsewhere); registered consumers 20 (On-demand Standard, provisioned) or 50 (On-demand Advantage). The chapter's "adapts up to double the peak of the previous 30 days" is not on that page (not checked elsewhere).
- Volume Gateway page says stored-volume snapshots go "to Amazon S3", not "as EBS snapshots" as in the chapter. The wording may predate the page; worth checking.

## Doubts
- q6: the restriction to the user's prefix through a Cognito identity pool is written generically ("temporary credentials limited to the user's prefix"). The fetched page mentions session tags from claims, not the `${cognito-identity.amazonaws.com:sub}` policy variable.
- q10 uses decimal KB/MB so that 2,000 × 2.5 KB = 5 MB/s gives 5 shards whatever the unit convention.
- q8: Deep Archive retrieval time (48 h acceptable) is stated as a requirement; restore times were not fetched.
