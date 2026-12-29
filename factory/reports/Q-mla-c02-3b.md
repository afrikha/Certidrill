# Q-mla-c02-3b — QUESTIONS MLA-C02, `deployment` (English only, 2026-12-28)

## Result
- 59 files `mlac02-3b-*.yaml`: 6 for each of 3.2.3–3.2.6, 5 for each of 3.2.7–3.2.11, 3.3.1 and 3.3.2. `single` 49, `multi` 10 (5 options / 2 correct; none in 3.2.5).
- Difficulty: 18 easy, 29 medium, 12 hard.
- `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-3b-`: 0 problem(s).

## Duplicates (`python3 factory/dups.py mla-c02 0.42 80`)
17 questions of the first version were replaced: the 16 of the table, which tested a decision that another batch already has (some were below the threshold and were found by reading the answers), and the `nmslib` question described below.

| Objective | Removed decision (close to) | New decision |
| --- | --- | --- |
| 3.2.3 | extend a prebuilt image (2b) | no NVIDIA driver in the image |
| 3.2.5 | uncompressed artifacts (3a) | response streaming with Boto3 |
| 3.2.5 | inference components for several models (3a) | `ModelBuilder` local mode |
| 3.2.6 | asynchronous scaling from zero (3a) | scale-in cooldown |
| 3.2.6 | real-time scaling to zero (3a) | copies per component, high-resolution metric |
| 3.2.7 | S3 Vectors for rare queries (1b, 2a) | Aurora credentials in Secrets Manager |
| 3.2.7 | foundation model parser (1c) | Lambda for chunk-level metadata |
| 3.2.8 | `Retrieve` only (2a, 3a) | `GenerateQuery` before the SQL runs |
| 3.2.8 | hybrid search (2b, 3a) | guardrail in `RetrieveAndGenerate` |
| 3.2.8 | reranking (2b, 3a) | citations placeholder in the prompt template |
| 3.2.8 | structured data store (2a) | implicit metadata filtering |
| 3.2.8 | metadata filter per tenant (1c, 3a) | streaming and session ID |
| 3.2.10 | managed Spot training with checkpoints (2b, 3c) | GPU sharing with MPS on Amazon ECS |
| 3.2.11 | gateway with an OpenAPI target (3a) | semantic search for tools |
| 3.2.11 | production endpoint (3a) | target name prefix in the Lambda function |
| 3.2.11 | harness (3a) | VPC endpoints for a private runtime |

The `nmslib` / `faiss` question (3.2.7) is the 17th: the metadata files now exist already, so it no longer repeats the metadata file decision of 1c.
After the replacements, no pair above 0.42 links 3b to another batch. The one pair left is inside 3b (`connection-stays-pending` / `full-clone-build-fails`): same services, different decisions.
Kept although batch 3c is close: `urgent-document-before-sync` (3c `ragsync-urgent-document`).

## Sources
The referenced pages were read on 2026-12-28 with `curl` (Markdown copies of docs.aws.amazon.com), and the titles of the references were compared with the page headings. No site refused access. No practice assessment, sample question or third-party question site was opened.

## Facts that rest on general knowledge, not on a sentence of a page read
- `gpu-driver-in-image`: AWS says not to bundle NVIDIA drivers; that the CUDA libraries stay in the image, and that a second driver can conflict, is general knowledge.
- `partner-api-fixed-address`: the network interfaces of a SageMaker AI endpoint have private addresses only, so an internet gateway doesn't help. The page only documents the NAT gateway solution.
- No price was compared in any question: the cost arguments are qualitative (idle instance, second fleet).
- `eight-models-share-gpu`: `CUDA_VISIBLE_DEVICES` and fractional GPU counts as wrong options.
- `gpu-memory-isolation`: the A100 supports MIG (AWS page on compute for AI/ML on EKS); the memory limit behavior of time-slicing is summarized.

## Points on which AWS pages disagree: not used
Real-time payload size, chunking or connectors by knowledge base type, AgentCore maximum session length, S3 Vectors metadata limits, Lambda timeout or GPU support, `startsWith` / `stringContains` filters.
The placeholder table lists `$output_format_instructions$` for the orchestration template, but the text of the same page says that it is required for citations in the response. The question says only "the custom prompt template".

## To watch
- `filter-from-question-text`: implicit filtering works only with some models; the question doesn't say so.
- `chat-streams-and-remembers`: `RetrieveAndGenerateStream` doesn't work with managed knowledge bases, so the stem says "customer-managed". The same words are in the other two `RetrieveAndGenerate` questions.
- `too-many-tools-in-prompt`: semantic search must be turned on when the gateway is created; the option says "a gateway with semantic search".
- `target-value-from-load-test`: the options stay in ascending order.

## Incident
A failed `cd` made `curl` write some documentation copies (`ac-*.md`, `kb-*.md`…) into the repository root. They were moved to the scratchpad at once; no repository file was changed.
