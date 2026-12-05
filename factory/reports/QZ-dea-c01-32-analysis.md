# QZ-dea-c01-32-analysis — report

File: `content/dea-c01/quizzes/32-analysis.yaml` (10 questions: 7 single, 3 multi at positions 7, 9, 10). Check: 0 problem(s), 0 warning(s). All 6 objectives tested.

## Pages fetched (2026-12-05)
Window functions (Redshift); Compute capacity for Amazon Redshift Serverless; Importing data into SPICE (AWS Quick); Work with views (Athena); Null condition (Redshift); Use Apache Spark in Amazon Athena; DynamoDB throughput capacity; Aggregation extensions (Redshift); Using row-level security with user-based rules (AWS Quick); Automatic query rewriting to use materialized views (Redshift). Two Athena Spark pages (session parameters) returned no usable content.

## Chapter checks
- Redshift Serverless base capacity: chapter says "default 128 (from 4)": confirmed; the page adds a maximum of 512 RPUs (1,024 in five Regions) and values in steps of 8 above 8 RPUs.
- **Athena views**: the Athena page now also describes **AWS Glue Data Catalog views** (definer semantics, one view shared by Athena and Redshift, Lake Formation grants). The chapter's table says only "stored in the Glue Data Catalog"; consider a line on Data Catalog views.
- DynamoDB: the page now calls on-demand "the default and recommended throughput option for most workloads"; the chapter's provisioned/serverless table does not say this.
- Window frames: the Redshift page documents ROWS frames only; the chapter's note that the frame counts rows, not calendar days, is consistent.
- Automatic query rewriting: only up-to-date materialized views are used; outer joins, window functions, DISTINCT aggregates, external tables and other MVs make an MV ineligible. The chapter mentions rewriting only in a table cell; Q10 relies on the page.

## Doubts / unverified
- Q6: Athena Spark DPU defaults and ranges (20, 3–60) and "capacity reservations do not apply to Spark workgroups" come from the chapter; the fetched page only says Spark scales "up to the maximums that you specify". The answer avoids numbers.
- Q5: the null-condition page does not state that `= NULL` yields unknown; this is standard SQL semantics.
- Q7 option b (Standard-IA does not lower request cost) is stated from general knowledge, not from a fetched page; Redshift Serverless "bills only while queries run" was not verified and is not used.
- No mock-exam question found wrong or out of date for 3.2.x.
