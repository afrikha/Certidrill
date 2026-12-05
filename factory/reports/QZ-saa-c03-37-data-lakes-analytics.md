# QZ-saa-c03-37-data-lakes-analytics — report

Quiz: `content/saa-c03/quizzes/37-data-lakes-analytics.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

Objectives: 3.5.12 (q1, q8), 3.5.4 (q2, q5), 3.5.1 (q3, q10), 3.5.11 (q4), 3.5.8 (q6, q9), 3.5.14 (q7). Multi at positions 7 and 9.

## Pages fetched (2026-12-05)
EMR storage and file systems; Glue data discovery and cataloging; Redshift Spectrum; Quick SPICE import; Glue FindMatches; Lake Formation hybrid access mode; Athena partition projection and "Optimize data"; EMR on EKS; Macie what-is; S3 CloudTrail events; Redshift Serverless billing.

## Chapter issues
- Naming: the Quick documentation page is titled "Importing data into SPICE - AWS Quick" and uses "AWS Quick" / "Quick Sight". The chapter and the profile say "Amazon Quick". The mock bank says "AWS Quick Sight". The quiz uses "AWS Quick Sight", as in the bank. Worth settling one name.
- EMR page: since EMR 7.10.0, `s3://` uses the open-source S3A connector; EMRFS was the earlier implementation. The chapter mentions both ("EMRFS or the S3A connector"), which is fine. A sentence saying that S3A is the current default would help.
- The FindMatches page is now titled "Record matching with AWS Lake Formation FindMatches" (Glue guide). FindMatches is not available in the console in some Regions (UAE, Spain, Jakarta, Zurich), and the source table is limited to 100 columns. The chapter does not mention these limits, and they are not needed for the exam.
- Data Exchange: the Lake Formation data set type is in Preview (not used in the quiz).

## Doubts
- q4 (direct query = always current): the SPICE page implies but does not state that direct query reads live data. The page does state that SPICE data is only as current as its last refresh.
- q9: the role of Amazon Inspector (it scans compute workloads, not S3 content) was not fetched. This is general knowledge.
- q10: Athena vs Redshift Serverless relies on the chapter's rule (Athena for ad hoc queries, Redshift for heavy repeated joins). The question states raw CSV in the Athena option to keep a single defensible answer.
