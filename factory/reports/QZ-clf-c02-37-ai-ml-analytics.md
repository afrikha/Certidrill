# QZ-clf-c02-37-ai-ml-analytics — report

Quiz: `content/clf-c02/quizzes/37-ai-ml-analytics.yaml` (10 questions, 6 single + 4 multi; Q7–Q10 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 3.7.1 (Q1, Q5, Q8), 3.7.2 (Q2, Q7), 3.7.3 (Q3, Q6, Q9), 3.7.4 (Q4, Q10).
Decisions chosen to differ from the mock exam: Comprehend PII (mock tests sentiment), OpenSearch full-text search (mock tests logs), Rekognition content moderation and text in video (mock tests objects/scenes), Glue ETL as the processing service, Polly vs Lex trap, Redshift + Quick, Transcribe + Translate + Comprehend chain, which projects need SageMaker AI, Kinesis + Glue + Athena pipeline.

## Facts not shown on the pages fetched

- Q2: full-text website search as an OpenSearch Service use case (the "What is" page lists log analytics, monitoring and clickstream analysis, and calls OpenSearch a "search and analytics engine").
- Q8: Spanish support in Amazon Transcribe and Comprehend sentiment values (the Comprehend page lists positive, neutral, negative, mixed; the Transcribe page only says "many languages").
- Q10: Glue Data Catalog as Athena's table source (stated on the Glue page, not on the Athena page).

## Chapter and mock remarks (not edited)

- Kinesis row: the chapter says Data Firehose delivers streams to S3. The current Kinesis Data Streams page also documents direct, consumer-less delivery from Data Streams to S3 general purpose buckets and Apache Iceberg tables. Mock question `clfc02-3d-firehose-delivery` (answer Firehose for "deliver to S3 and Redshift without consumers") stays correct because of Redshift, but a future question that only needs S3 delivery could have two valid answers.
- Textract row: Textract now has "Textract Insights" (generative AI; user-defined fields, summaries, PII detection and redaction). The chapter's Textract/Comprehend distinction still holds for the exam, but "find PII" questions should not list Textract as a distractor (Q1 avoids it).
- EMR: EMR Serverless exists; questions that use "without managing clusters" to exclude EMR should say "EMR on EC2 clusters" (Q10 does).
- Redshift: the "What is" page notes Python UDFs are unsupported after June 30, 2026 (outside CLF-C02 scope).
