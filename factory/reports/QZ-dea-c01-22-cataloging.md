# QZ-dea-c01-22-cataloging — report

File: `content/dea-c01/quizzes/22-cataloging.yaml` (10 questions, 7 single + 3 multi; positions 8–10 multi). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- AWS Glue concepts (one catalog per account and Region; classifier; tables hold metadata only)
- Specifying the table location and partitioning level (top-level folder = level 1)
- Managing partitions for ETL output in AWS Glue (`push_down_predicate` vs `catalogPartitionPredicate`)
- Updating the schema, and adding new partitions in the Data Catalog using AWS Glue ETL jobs (formats, key order, Glue Parquet writer)
- Setting up Amazon VPC for JDBC connections to Amazon RDS data stores from AWS Glue (outbound self-referencing rule, HTTPS to S3 prefix list)
- Use partition projection with Amazon Athena; BatchCreatePartition (Glue API)
- SageMaker Unified Studio: Data discovery, subscription, and consumption; Grant access for approved subscriptions to unmanaged assets
- Also read (overview only, not referenced): Customizing crawler behavior; Data discovery and cataloging in AWS Glue

## Doubts / unverified
- Q7 (table level): the page says the top-level folder is level 1 and gives `mydataset/year/month` for level 3; the answer (level 2 creates `landing/orders/` and `landing/payments/` tables with `dt` as partition) is inferred from that example, not stated literally.
- Q9: that `catalogPartitionPredicate` needs a partition index to be effective is stated by the page ("server-side partition pruning using partition indexes"); the exact speed-up is not quantified.
- Q8: the VPC page assumes Glue and the database share one security group; the question keeps that assumption.

## Chapter notes (not edited)
- Section "Synchronizing partitions": the row "Glue job with `enableUpdateCatalog`" lists the formats but omits two rules the docs state and the exam can test: `partitionKeys` must match the catalog table's keys in the same order, and Parquet tables need the AWS Glue optimized Parquet writer (`useGlueParquetWriter`). `updateBehavior` LOG/UPDATE_IN_DATABASE is also not mentioned in the chapter.
- Section "Creating source and target connections": the outbound-restricted case (self-referencing outbound rule + HTTPS 443 to the S3 prefix list) appears only implicitly; worth one line.
- `catalogPartitionPredicate` (server-side filtering for Glue jobs) is not in the chapter, although partition indexes are; Q9 relies on the chapter's partition index section plus this documented option.
- No mock-exam question found wrong or out of date for 2.2.x.
