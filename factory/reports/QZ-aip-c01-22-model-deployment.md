# QZ-aip-c01-22-model-deployment — report

File: `content/aip-c01/quizzes/22-model-deployment.yaml` (10 questions, 7 single / 3 multi; objectives 2.2.1, 2.2.2, 2.2.3 covered). `npx tsx factory/check-quiz.ts aip-c01 22-model-deployment`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- SageMaker Serverless Inference excludes GPUs; memory 1,024–6,144 MB.
- Inference optimization: quantization may reduce accuracy; speculative decoding and compilation keep quality; fast model loading streams pre-sharded weights from S3. LMI containers support quantization, tensor parallelism, continuous batching.
- Bedrock custom model deployment (on-demand, pay for use, deployment ARN as `modelId`): eligible base models Nova Lite / Nova 2 Lite / Nova Micro / Nova Pro (us-east-1) and Llama 3.3 70B (us-west-2), customized on or after 2025-07-16.
- Custom Model Import: no embedding models, not usable with batch inference or CloudFormation; text < 200 GB, multimodal < 100 GB, context < 128K; Regions eu-central-1, us-east-1, us-east-2, us-west-2; Qwen3 not callable with Converse.
- Scale to zero: inference components + `MinInstanceCount` 0 + scalable target min 0; step scaling policy on a `NoCapacityInvocationFailures` alarm; errors during several minutes of provisioning.
- Distillation (teacher/student, synthetic data, on-demand inference for the result); intelligent prompt routing (same family, two models, predicted quality, English-only optimization, cannot use application performance data); prompt caching (cache-read rate, TTL 5 min or 1 h on some models, minimum 512–4,096 tokens per checkpoint); batch inference not supported for provisioned models; Lambda default timeout 3 s.

## Doubts / not verified
- Batch inference discount: the batch page does not state it; Q10 states in the stem that the model's batch price is lower, to avoid relying on it.
- Q7 arithmetic (INT4 ≈ a quarter of BF16 weights; 70B INT4 + KV cache > one 24 GB GPU) is general knowledge, not on a fetched page; the "2 bytes per parameter" rule of the chapter is not stated on the SageMaker pages fetched.
- Priority tier "premium over on-demand price" (Q10 option c) comes from the chapter; not re-fetched.

## Chapter / mock-exam remarks
- Chapter says custom model deployments serve models "fine-tuned or distilled in Bedrock" without restriction: the page limits eligibility to specific base models (Nova family in us-east-1, Llama 3.3 70B in us-west-2) customized after 2025-07-16. Worth adding.
- Chapter's Custom Model Import list omits Flan, GPTBigCode, Mllama, Qwen2-VL / 2.5-VL, and the Qwen3 restriction (no Converse); it also omits the CloudFormation limitation and the four supported Regions.
- Chapter says prompt cache reads "don't count toward the TPM quota": the page says so for Anthropic models and for GPT-5.6 and later, not for every model. Consider qualifying.
