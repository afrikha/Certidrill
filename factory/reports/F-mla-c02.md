# F-mla-c02: MLA-C02 corrections (2026-12-28)

Checks: `check-cert.ts mla-c02` and `content:validate --cert mla-c02`: 0 problem (683 questions, 13 chapters, 107/107 objectives). `dups.py mla-c02 0.46 40`: 17 close pairs, against 23 before; the four named duplicates are gone, and the 17 remaining pairs test different decisions. Everything stays `status: draft`. No site refused access; no practice assessment, sample question or third-party question site was opened.

## 1. The four named duplicates

| Deleted | New question (same objective, type, difficulty) | New decision |
| --- | --- | --- |
| `mlac02-3a-hybrid-part-numbers` (3.1.8) | `mlac02-3a-rerank-own-search` | `Rerank` called directly on the results of another search engine |
| `mlac02-3a-geo-cross-region` (3.1.4) | `mlac02-3a-idle-hyperpod-gpus` | JumpStart model on an existing HyperPod cluster |
| `mlac02-1b-firehose-csv-to-parquet` (1.2.3) | `mlac02-1b-lambda-only-purchases` | Filter criteria of a Lambda event source mapping |
| `mlac02-3a-cmi-llama-weights` (3.1.5) | `mlac02-3a-custom-load-and-invoke` | `InferenceSpec` with `ModelBuilder` |

## 2. Same decision and same answer, found by reading the whole bank (12 replaced)

| Deleted (later question) | Repeated | New question | New decision |
| --- | --- | --- | --- |
| `1d-clean-findmatches` (1.3.7) | `1a-customers-without-common-id` | `1d-clean-predict-floor-area` | Glue `FillMissingValues` |
| `1d-clean-insights-report` (1.3.7) | `1c-dq-insights-target-leakage` | `1d-clean-minus-999` | Code for a missing value; duplicates by key |
| `1b-datasync-nfs-images` (1.1.8) | `1a-efs-nightly-copy` | `1b-uploads-from-far-away` | S3 Transfer Acceleration |
| `2b-time-spot-with-checkpoints` (2.2.4) | `2a-perf-spot-flexible-deadline` | `2b-time-gradient-exchange` | EFA instances and optimized `AllReduce` |
| `3a-jumpstart-open-weight` (3.1.4) | `2a-bb-jumpstart-hosting-control` | `3a-stay-in-one-region` | In-Region inference with the plain model ID |
| `3a-service-tiers-two-workloads` (3.1.4) | `2a-fmperf-priority-tier`, `2a-fmperf-flex-dependent-steps` | `3a-openai-sdk-to-bedrock` | OpenAI-compatible endpoint and Bedrock API key |
| `3a-bedrock-batch-monthly` (3.1.4) | `2a-fmperf-batch-reviews` | `3a-no-in-region-support` | Model offered only through an inference profile |
| `3a-rerank-top-five` (3.1.8) | `2b-ret-rerank-candidates` | `3a-rerank-selected-metadata` | Metadata fields considered by the reranker |
| `3a-retrieve-only` (3.1.8) | `2a-rag-retrieve-only-own-model` | `3a-one-contract-no-index` | `EXTERNAL_SOURCES`, one document |
| `3a-country-metadata-filter` (3.1.8) | `1c-rag-metadata-sidecar-filter` | `3a-long-answers-cut-off` | `maxTokens` of the generation |
| `3a-combined-date-filter` (3.1.8) | `1c-rag-outdated-policy-date` | `3a-policy-for-several-countries` | `STRING_LIST` and `listContains` |
| `3a-query-decomposition` (3.1.8) | `2b-ret-decompose-and-filter` | `3a-offers-valid-today` | `$current_time$` in the prompt template |

**Close pairs kept** (limit of 12 reached, or only part of the answer is shared), for the reviewer:
- same lever, different need: `4c-log-prompts-and-responses` / `4a-dashboard-without-prompts` (invocation logging); `1b-fs-point-in-time` / `1a-features-known-at-the-time`; `3a-lora-adapter-components` / `2b-cust-lora-many-tones`; `1b-flink-event-time` / `1a-late-events-sliding-window`;
- half of the answer: `1b-firehose-lambda-mask` / `1a-remove-phone-and-partition`; `2b-time-early-stopping-plateau` / `2a-perf-shorten-image-training`; `4c-custom-model-replays-data` / `1c-pii-training-and-runtime`;
- same idea, different API: `3b-first-words-sooner` / `2a-fmperf-streaming-perceived`.

## 3. Course

| Chapter | Added | AWS page |
| --- | --- | --- |
| 11 | `gp3a`/`io2a` bill only used storage; Kinesis delivery to S3 or Iceberg, queues; Transfer Acceleration | Amazon EBS volume types; Streaming tables and S3 delivery; Consume records from a stream with queues |
| 12 | Filter criteria of the event source mapping | Using event filtering with a Kinesis event source |
| 13 | `FillMissingValues`; code for a missing value; duplicates by key | FillMissingValues class; Using Drop Duplicates |
| 22 | EFA when synchronization dominates | Run Training with EFA |
| 31 | Inline body of `InvokeEndpointAsync` (128,000 bytes); In-Region, geographic and global identifiers; OpenAI SDK; HyperPod; `InferenceSpec`; `listContains`, reranker metadata, `$current_time$`, `maxTokens`, `Rerank`, `EXTERNAL_SOURCES` | Invoke an Asynchronous Endpoint; Regional availability by models; pages cited by the new questions |
| 42 | Compute Optimizer reports idle endpoints but doesn't size them (made more precise) | Viewing idle resource recommendations |
| 43 | `LOG_ONLY` and `ENFORCE`; `sagemaker:AddTags`; `sagemaker:ModelApprovalStatus` | Policy enforcement modes; identity-based policy examples; Service Authorization Reference |

- Chapter 43 was already at about 2,800 words, above the target of 2,200. The additions were offset by shortening other sentences; the length is unchanged. The other chapters stay under 2,200.
- `course.yaml`: `references` filled for the 13 chapters (3 to 6 pages, each opened, title as on the page); nothing else changed. In `dea-c01` these lists are empty, so the format is that of `az-104`.

## To recheck

- Glue dynamic rules (chapter 13, "ETL jobs only"): the DQDL reference confirms it, the feature table of another AWS page says the Data Catalog is supported too. Left as is.
- `listContains`: AWS says it is best supported with OpenSearch Serverless; the question names this vector store.
- Distributed data parallelism library: supported on `ml.p4d`, `ml.p4de` and `ml.p3dn` only. The question names no instance type.
- General knowledge, not taken from an AWS page: a model doesn't know the current date; a mean that includes `-999` is wrong; smaller batches synchronize more often; Direct Connect takes time to install.
