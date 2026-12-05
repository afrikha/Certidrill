# QZ-sap-c03-16-data-storage-databases — report

File: `content/sap-c03/quizzes/16-data-storage-databases.yaml`. 10 questions: 6 single and 4 multi (positions 6, 7, 8 and 10; position 6 is "Choose three."). Objectives 1.5.1, 1.5.2, 1.5.3 (×2), 1.5.4, 1.5.5 (×2), 1.5.6 (×2), 1.5.7. Check: `npx tsx factory/check-quiz.ts sap-c03 16-data-storage-databases` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Choosing an AWS database service (decision guide); Amazon EBS volume types; What is Amazon FSx for Lustre; ElastiCache caching strategies; Amazon RDS Proxy; Lake Formation cross-account data sharing; What is Amazon Athena; What is Amazon Kinesis Data Streams.

## Doubts and unverified facts

- Q2: "gp3 IOPS are provisioned independently of size" and "gp2 scales IOPS with size" come from the chapter and general knowledge; the fetched EBS page summary gave the maximums (gp3 80,000 IOPS, io2 256,000 on Nitro, st1 500) but not the gp2 rule.
- Q5: partition key → shard mapping is not on the fetched Kinesis introduction page (it states per-shard ordering and multiple concurrent consumers).
- Q7: the FSx for Lustre page confirms S3 linking and write-back; the term "data repository association" is not on that page, so the question avoids it.
- Q9: the RDS Proxy page doesn't list Aurora explicitly in its body (it links to the supported engines page); RDS Proxy for Aurora MySQL is well established.
- The ElastiCache strategies page fetched is the Memcached version of the page ("Caching strategies for Memcached"); the patterns are engine-independent.

## Chapter and mock-exam remarks (not edited)

- Chapter section "Selecting database services": "Time series at high ingest rate → Amazon Timestream". To verify: Amazon Timestream for LiveAnalytics is, as far as I know, closed to new customers (since June 2025), while Amazon Timestream for InfluxDB stays open; the fetched decision guide lists both options without an availability statement. If confirmed, the chapter should name Timestream for InfluxDB, and no mock question should make LiveAnalytics the answer.
- Chapter section "Storage architectures": "EBS io2 Block Express … Multi-Attach". The fetched EBS volume types page (summary) shows Multi-Attach "Not supported" in the io2 column while io1 shows "Supported", and does not use the name "io2 Block Express". This looks surprising (io2 Multi-Attach has been documented for years); re-check the page before relying on it either way.
- Chapter "Data caching strategies": "TTL … with jitter" is not on the AWS strategies page; it is general practice, fine but not sourced.
- No mock-exam question found wrong for these objectives in what was read; the quiz avoids the decisions already tested (DAX query cache, MRSC, Iceberg erasure, S3 Tables maintenance, LF resource links alone, Clean Rooms, Redshift data sharing).
