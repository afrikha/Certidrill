# C-mla-c02-1 — COURSE MLA-C02, chapters 00, 11, 12, 13 (English only, 2026-12-28)

## Result
- 4 files: `00-getting-started.en.md`, `11-collect-store.en.md`, `12-transform-features.en.md`, `13-data-quality-bias.en.md`. All 25 objectives 1.1.1–1.3.7 are in section markers.
- `check-cert.ts` and `content:validate --course --chapters`: 0 problems on the four chapters.
- Prose words (tables included, code excluded): 00: about 1,270; 11: 2,050; 12: 2,160; 13: 2,040.

## Read on AWS documentation (Markdown copies with `curl`, 2026-12-28; no site refused access)
- Exam guide main page and C01/C02 comparison page. Exam facts otherwise from `blueprint.yaml` and the profile.
- Feature Store (concepts, ingestion, online tiers including `Standard_V2` and `InMemory`, offline formats, TTL, throughput, quotas, Spark connector, `BatchWriteRecord`, datasets, Feature Processor); Data Wrangler in Canvas (transforms, analyses); training input modes; CSV rules of built-in algorithms; augmented manifests.
- S3 request rates, S3 Vectors (overview, limits, indexes, OpenSearch integration), OpenSearch vector search, DynamoDB vector indexes and export to S3, EBS volume types, EFS performance, FSx for Lustre, RDS storage autoscaling and snapshot export, Kinesis limits and modes, Firehose conversion and Lambda, MSK, Managed Flink, Lambda tumbling windows.
- Pre-training bias metrics, Clarify availability change, Ground Truth and A2I notices, Comprehend PII, toxicity and availability change, Glue Detect PII and FindMatches, DataBrew steps, Guardrails (`ApplyGuardrail`, PII), Bedrock fine-tuning and distillation data, chunking, parsing, Nova CPT, Titan and Nova embeddings.
- Glue Data Quality and DataBrew rules: reused from `content/dea-c01` chapter 34.

## For the question writers
- **S3 now documents at least 11,000 GET/HEAD per second per partitioned prefix** (3,500 writes unchanged). Older courses in the repository may say 5,500: do not base a question on the number.
- Continued pre-training: the Bedrock customization page does not list it; AWS documents it for Nova models in SageMaker AI. Do not make "Bedrock continued pre-training" an answer.
- AWS pages disagree, no question should depend on these: maximum dimensions in OpenSearch `knn_vector` (10,000 or 16,000); augmented manifests in File mode (one page yes, another says Pipe only; the course only says a training job can read them); hybrid search in S3 Vectors (native per the overview, a reason to export to OpenSearch per the integration page); metadata limits of S3 Vectors alone and through Knowledge Bases.
- No AWS replacement is published for Ground Truth and A2I. The labeling options in 13 (own or partner tool, model pre-labeling, Step Functions review) are Certidrill guidance.

## Not fetched (stable knowledge)
- Glue connection to OpenSearch; Transcribe PII redaction; Comprehend Medical PHI detection; Textract and HealthLake roles; Kinesis Video Streams; Iceberg, Avro and ORC generalities; Macie, Lake Formation, S3 Object Lock and storage classes; XGBoost `scale_pos_weight`; `pgvector` SQL syntax; general ML techniques (scaling, encoding, splitting, SMOTE, IQR, kappa).
- Code samples were not executed.

## Doubts and deviations
- Duration of the standard exam is not published: 00 says so and gives 130 minutes as the MLA-C01 value. Update it, the date and the tip after January 14, 2027.
- In 00, "service status" says "closed to new customers" without dates.
- The comparison page lists loading training data from EFS and FSx as removed; 11 keeps FSx for Lustre and EFS briefly because 1.1.1 names EFS and FSx is in scope.
- `course.yaml` references are still empty (not in this task's files).
