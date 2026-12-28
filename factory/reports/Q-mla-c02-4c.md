# Q-mla-c02-4c — QUESTIONS MLA-C02, domain `operations`, objectives 4.3.2 to 4.3.9 (English only, 2026-12-28)

48 files in `content/mla-c02/questions/operations/`, prefix `mlac02-4c-`: 6 for each objective.

- Types: 40 single, 8 multi (all "Choose two.").
- Difficulty: 14 easy, 24 medium, 10 hard.
- Positions of the right answer (single): a 9, b 10, c 11, d 10. The right answer is the longest option in 6 of 40.
- Check: `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-4c-` → 48 files, 0 problem.

## Sources
AWS documentation, read with `curl` on 2026-12-28. All 57 reference pages returned 200, and their titles match the files. Some guessed addresses returned 404 (wrong names, not refusals). No site refused access. No practice assessment, sample question or third-party question site was opened.

## Duplicates (`python3 factory/dups.py mla-c02 0.42 80`)
**Replaced after the check** (same decision, same answer as another batch):
- `scan-inference-images` (same as `4b-vulnerable-python-package` and `4b-vulnerability-published-later`) → `agent-excessive-agency`.

**Changed in the plan before writing**, because the bank already had the decision:

| Objective | Dropped decision (already in) | Written instead |
| --- | --- | --- |
| 4.3.2 | Lake Formation data filter (`1a-hide-columns-and-rows`) | `training-volumes-and-artifacts-key` |
| 4.3.2 | Cross-account registry policies (`3c-registry-cross-account-policies`) | `block-one-foundation-model` |
| 4.3.5 | S3 gateway endpoint and route table (`3b-private-subnets-model-download`) | `new-bucket-endpoint-policy` |
| 4.3.5 | Cross-account KMS key (`1a-cross-account-kms-read`) | `kms-read-and-write-keys` |
| 4.3.6 | S3 gateway endpoint (`3b-private-subnets-model-download`) | `studio-vpc-only` |
| 4.3.6 | Network isolation (`3b-vendor-container-no-egress`) | `nacl-return-traffic` |
| 4.3.6 | NAT gateway (`3b-partner-api-fixed-address`) | `training-subnet-size` |
| 4.3.7 | Refund limit with a gateway policy (`3a-refund-tool-policy`) | `agent-policy-log-only` |
| 4.3.7 | Data poisoning (`1d-integrity-poisoning-controls`) | `scan-inference-images`, itself replaced (see above) |
| 4.3.9 | Contextual grounding check (`2c-grounding-check-runtime`) | `require-guardrail-iam` |

**Pairs still listed and kept** (different decisions):
- `kms-read-and-write-keys` / `1a-cross-account-kms-read` (0.62): actions for reading and writing in one account; key policy and IAM policy across accounts. `kms:Decrypt` appears in both answers.
- `kms-read-and-write-keys` / `1a-controlled-key-low-cost`: permissions; choice of the encryption and cost.
- `inference-profile-denied` / `4b-requests-can-go-anywhere`: missing permission; choice of the profile.
- `central-audit-many-accounts` / `4b-graphs-across-accounts`: audit and compliance; metrics dashboard.
- `mask-pii-in-invocation-logs` / `4b-logs-cost-more-each-month`: masking; storage cost.
- `limit-passrole` / `new-execution-role-requirements` (both 4c): scope of an existing permission; what a new role needs.

## Not read on an AWS page (general knowledge)
- `model-extraction-api`: that model extraction needs many queries, and that probabilities help it. The throttling and quota part is documented (usage plans, best effort).
- `new-bucket-endpoint-policy`, `job-denied-user-allowed`: "a missing network path causes a timeout, not `AccessDenied`".
- `nacl-return-traffic`: local route in every route table.
- `guardrail-for-sagemaker-model`: no guardrail field in a SageMaker AI endpoint configuration.

## Points for the reviewer
- `pipeline-cannot-approve`: the condition key `sagemaker:ModelApprovalStatus` is listed for `CreateModelPackage` and `UpdateModelPackage` in the Service Authorization Reference. No AWS page read shows this exact policy, and it was not tested in an account.
- `studio-create-needs-addtags`: the page says that `AccessDenied` errors "can occur". The stem adds a script that creates the job without tags, so that only this cause fits.
- `kms-read-and-write-keys`: `kms:Decrypt` on the output key is needed for multipart uploads only. The explanation says so.
- `limit-long-term-key-age`, `deny-every-bearer-token`, `agent-policy-log-only`: recent features. Read the pages again before publication.
- Chapter 43 of the course doesn't mention the `LOG_ONLY` mode, `sagemaker:AddTags` or `sagemaker:ModelApprovalStatus` (text search). The three questions that use them go further than the chapter.

## Deviations
- None on counts, types or difficulty mix.
- A path error put three generator scripts and a `__pycache__` folder in the repository root for a short time. They were moved to the scratchpad, and nothing remains.
