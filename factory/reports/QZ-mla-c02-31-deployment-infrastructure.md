# QZ-mla-c02-31-deployment-infrastructure — notes

`content/mla-c02/quizzes/31-deployment-infrastructure.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 3.1.1 (q2), 3.1.2 (q3), 3.1.3 (q1, q8), 3.1.4 (q4, q10), 3.1.5 (q9), 3.1.6 (q5), 3.1.7 (q6), 3.1.8 (q7). Positions 6–10: single ×3, multi ×2 (q7, q9).
All references were fetched on 2026-12-28.

## Contradictions in the AWS docs (no question depends on them)

- **Asynchronous input**: the "Asynchronous inference" guide says that the payload must be in Amazon S3, but the `InvokeEndpointAsync` API page accepts an inline `Body` of up to 128,000 bytes. The chapter says "Input usually in S3", which is safe. q8 doesn't say where the input is.
- **Provisioned Throughput and custom models**: the Provisioned Throughput page still says that a customized model must use it, while other pages describe on-demand use of custom models. q10 uses a base model.
- **Compilation for GPUs**: "Inference optimization" says that compilation supports GPU instances (TensorRT-LLM), but the Studio section of "Create an inference optimization job" lists only quantization and speculative decoding for most GPU types. q6 uses compilation only as a wrong option, and it is wrong because no compilation happens at startup.

## Not verified on a fetched page

- No page says whether fast model loading and compilation can be combined in one optimization job. A first version of q6 asked for both techniques. I replaced it with a question that has one technique.
- q10: the prices of the Flex tier and of batch inference weren't checked. The question only relies on the fact that both charge for tokens in addition to the commitment.
- q2 and q5: the reasons given for the wrong options (Compute Optimizer, Model Registry, automatic model tuning, A2A) are general knowledge or come from the chapter.
- q7: "`in` with one value selects the same documents as `equals`" is deduced from the definition of the operators.

## For the human review

- Nearest mock questions, with a different decision: q8 and `mlac02-3a-async-wake-from-zero` (the quiz asks which hosting option keeps the requests, the mock asks for the scaling policy); q6 and `mlac02-3a-speculative-decoding`; q10 and the mock question on the provisioned model ARN (the trap here is batch inference). Highest similarity of a stem with another question of the certification, on groups of 3 words: about 0.10.
