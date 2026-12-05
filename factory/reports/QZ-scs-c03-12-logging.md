# QZ-scs-c03-12-logging — report

Quiz: `content/scs-c03/quizzes/12-logging.yaml` (10 questions: 7 single, 2 multi, 1 dragdrop). Check: 0 problem(s), 0 warning(s).

Coverage: 1.2.1 (q1, q6), 1.2.2 (q4, q8), 1.2.3 (q7), 1.2.4 (q2, q9), 1.2.5 (q3), 1.2.6 (q5, q10). The 43 mock-exam questions of 1.2.x were read; the quiz avoids their decisions (no org trail bucket/KMS policy, CloudWatch agent config, cross-account destination, centralization CMK, Security Lake setup/rollup/subscribers/native sources, OpenSearch, Grafana, transformers, flow-log custom fields, Resolver RAM sharing...).

## Pages fetched (2026-12-05)

Working with CloudTrail event history; Create the table for CloudTrail logs in Athena using partition projection; Log classes (CloudWatch Logs); Service control policies (SCPs); Resolver query logging; Collecting data from custom sources in Security Lake; Account-level subscription filters; AWS Transit Gateway Flow Logs.

## Chapter issues

- **Transformers and the Essentials class (section log-normalization, Exam trap; table row "Standard log class only")**: the current Log classes page marks "Using CloudWatch Pipeline to transform logs" as supported in both Standard and Essentials. I could not confirm whether log transformers (`PutTransformer`) are still Standard-only. Verify before keeping "Transformers apply only to ... Standard log class groups". The rest of the trap is confirmed: Essentials has no metric filters, subscription filters, Live Tail or anomaly detection, and a log group's class can't be changed. Also: from December 2026 the read APIs return `ESSENTIALS` in `logGroupClass` (name change only).
- **Event history (section log-sources, Exam trap)**: the chapter says Event history "can't be made tamper-proof"; the CloudTrail page calls it an "immutable record of the past 90 days of management events in an AWS Region". Suggest rewording to "keeps only 90 days of management events per Region, with no data events and no retention control".
- **Security Lake custom sources**: chapter statements confirmed (OCSF 1.3 or earlier, Parquet, one event class per source, 50 custom sources). The custom-sources page is internally inconsistent about the provider role's trust policy (external ID vs `glue.amazonaws.com`); the chapter's "using the provider role Security Lake creates" is fine but unverifiable in detail.
- **Account-level subscription policies**: worth adding that NOT IN is the only operator of `selection-criteria` and that the destination Lambda function's own log group is excluded automatically (Account-level subscription filters page).

## Unverified / from general knowledge

- q6: Object Lock compliance mode (no user, including root, can delete during retention) and Firehose's native Splunk destination (pages not fetched; both in the chapter). CloudTrail Lake closure date taken from the profile and chapter.
- q9 option a: MSCK REPAIR TABLE requires Hive-style `key=value` paths (Athena partitioning page not fetched).
- q2 option b: Logs Insights can't read S3 (chapter statement; Logs Insights page not fetched).
- q4: the SCP would also bind StackSets execution roles in member accounts if they update trails (not mentioned in the question).
