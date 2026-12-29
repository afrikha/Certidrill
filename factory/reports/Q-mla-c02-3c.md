# Q-mla-c02-3c: QUESTIONS MLA-C02, objectives 3.3.3 to 3.3.11 (English only, 2026-12-28)

45 files `mlac02-3c-*` in `content/mla-c02/questions/deployment/`: 5 per objective, single 37, multi 8 (6 "Choose two", 2 "Choose three"). Difficulty: 14 easy, 21 medium, 10 hard. Validator: 0 problems. Correct positions of the singles: a 9, b 9, c 9, d 10.

## Replacements after the duplicate check (`factory/dups.py mla-c02 0.42 80`)
Removed (same decision and answer in another batch) -> new question of the same objective:
- 3.3.3 `transform-join-customer-id` (3a) -> `transform-payload-product`; `train-warm-pool-iterations` (2b) -> `train-pipeline-parameters`; `train-spot-checkpoint` (2b, 3b) -> `train-rerun-one-step`
- 3.3.4 `test-data-before-training` (1c) -> `test-reports-one-year`
- 3.3.5 `retrain-warm-start-tuning` (2b) -> `retrain-pass-object-key`
- 3.3.7 `prompt-version-production` (2b) -> `prompt-version-parameter-store`; `prompt-optimize-migration` (2b) -> `prompt-quick-rewrite`
- 3.3.8 `agent-default-endpoint` (3b) -> `agent-batch-baseline`
- 3.3.9 `aitest-retrieve-only` (2c) -> `aitest-goal-assertions`; `aitest-byo-responses` (2a) -> `aitest-code-evaluator`
- 3.3.10 `fmdeploy-sfn-sync` (3a, same `.sync` decision) -> `fmdeploy-copy-region`
- 3.3.11 `ragsync-urgent-document` (3b) -> `ragsync-custom-source`; `ragsync-verify-documents` rewritten without its log-delivery half (2c)

Close pairs kept, different decision:
- `agent-rollback-endpoint` / `3a-runtime-prod-endpoint` (0.54): rollback after an incident / test before promotion.
- `agent-pipeline-steps` / `3a-runtime-prod-endpoint` (0.44): full pipeline with an evaluation gate.
- `mlflow-registry-sync` / `3a-modelbuilder-mlflow`, `fmdeploy-provisioned-swap` / `3a-pt-no-commitment-test`, `registry-cross-account-policies` / `1a-cross-account-kms-read`: shared vocabulary only.

## Sources
Pages of docs.aws.amazon.com read on 2026-12-28 (Markdown copies with `curl`); titles in `references` come from the HTML pages. No access refused; a few guessed addresses returned 404 and were not used. No practice material opened.

## Contradictions, and how they were avoided
- Provisioned Throughput mandatory or not for custom models: the on-demand questions state that the base model and the Region support on-demand inference.
- Two model lifecycle pages (Legacy and current): only the points on which both agree are used (fine-tuning, new Provisioned Throughput, EOL).

## Doubts for the reviewer
- `registry-reject-redeploys`: the redeployment after `Approved` -> `Rejected` is documented for the SageMaker AI project templates; the stem says so.
- `ragsync-event-burst`: one concurrent ingestion job applies to customer-managed knowledge bases (managed ones have other quotas); the stem says so.
- `ragsync-new-chunking`: "an index accepts only vectors of its own dimension" is inferred from the vector store prerequisites page.
- `retrain-pass-object-key`: the dynamic JSON path is documented; the path `$.detail.object.key` is deduced from the S3 event structure, not shown on the pipeline page.
- Advanced Prompt Optimization, AgentCore A/B tests, configuration bundles, batch and dataset evaluations: no preview label on the pages read. To check again before publication.
- General ML or CI/CD knowledge, not tied to an AWS page: same recent holdout for both models, exact comparison unsuited to open answers, mocked model responses in unit tests.

## Deviation
- A failed `cd` made the first download write 93 `.md` page copies in the repository root for a few minutes. They were moved to the scratchpad; no existing file was overwritten.
