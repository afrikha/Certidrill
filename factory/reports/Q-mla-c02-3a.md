# Q-mla-c02-3a — QUESTIONS MLA-C02, `deployment` (English only, 2026-12-28)

## Result
- 60 files `mlac02-3a-*.yaml`: 6 for each of 3.1.1–3.1.8, 3.2.1 and 3.2.2. `single` 50, `multi` 10 (one per objective, 5 options / 2 correct).
- Difficulty: 19 easy, 29 medium, 12 hard.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-3a-`: 0 problem(s).

## Sources
Every referenced page was read on 2026-12-28 with `curl` (Markdown copies of docs.aws.amazon.com). No site refused access. No practice assessment, sample question or third-party question site was opened.

## Facts that rest on general knowledge, not on a sentence of a page read
- `pt-model-id`, `reserved-tier-overflow`: requests above the purchased model units are not sent to on-demand capacity automatically (the Provisioned Throughput page doesn't say so).
- `batch-gpu-array-spot`: Spot capacity for GPU instances in AWS Batch, and "lowest cost" with Spot.
- `tensor-parallel-lmi`: 70 billion parameters × 2 bytes = 140 GB; the KV cache is not mentioned in the stem.
- `pt-no-commitment-test`: no-commitment for 10 days costs less than a 1-month term (AWS page: longer terms are discounted; prices not compared). Some base models can't be bought without a commitment, so the stem says that this one can.
- `quantization-smaller-gpu`: continuous batching uses more GPU memory with more concurrent requests.

## Points on which AWS pages disagree: how they were avoided
- Real-time payload (25 MB or 6 MB): the stems use 80–600 MB, above both; no explanation gives the number.
- Serving a model customized in Bedrock (Provisioned Throughput or on-demand deployment): no question.
- Chunking by knowledge base type, `startsWith` / `stringContains`: no question. The hybrid search and reranking questions say "customer-managed", because a managed knowledge base always uses hybrid search and reranks by default.
- Lambda timeout and "Lambda has no GPU": not used as an elimination reason.
- AgentCore session length: not used.

## Different from the course (chapter 31), for the reviewer
- `InvokeEndpointAsync` now also accepts an inline payload of up to 128,000 bytes (`Body`). The chapter only describes the S3 location. The question concerns large files, so it is not affected.
- `Fn::GetStackOutput` and the CDK "weak" references are recent: checked on the CloudFormation and CDK pages.

## To watch
- `reserved-tier-overflow`: access to the Reserved tier goes through the AWS account team, not said in the question.
- `cmi-llama-weights`, `cmi-required-files` name the Llama and Mistral architectures only because AWS defines the scope of Custom Model Import by architecture. No comparison of brands.
- Batches 3a and 3b are close on 3.1.8 / 3.2.8 (reranking, hybrid search, filters) and 3.2.1 / 3.2.6 (asynchronous scaling from zero): check for duplicates.
