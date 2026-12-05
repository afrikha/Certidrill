# QZ-aif-c01-11-ai-concepts — report

File: `content/aif-c01/quizzes/11-ai-concepts.yaml` (10 questions, 1.1.1–1.1.5 all covered). `npx tsx factory/check-quiz.ts aif-c01 11-ai-concepts`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
aws.amazon.com/what-is/artificial-intelligence/, /what-is/overfitting/, /what-is/agentic-ai/, /what-is/reinforcement-learning/, /ai/responsible-ai/, /compare/the-difference-between-machine-learning-supervised-and-unsupervised/, /compare/the-difference-between-structured-data-and-unstructured-data/; docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html, serverless-endpoints.html, deepar.html.

## Doubts and unverified facts
- q04 (real-time vs Serverless Inference): the explanation relies on provisioned real-time instances staying up between calls. Not checked: whether SageMaker AI real-time endpoints (inference components) can now be configured to scale to zero; the stem does not mention such a configuration, so the answer stands.
- q08: "forecasting is supervised" rests on the DeepAR page ("a supervised learning algorithm"); the AWS supervised/unsupervised compare page does not name forecasting.
- q09: AWS's AI page calls generative AI "a very advanced form of deep learning"; the "AI without ML" category for a rules engine is inferred from "not all AI is ML" on the same page.
- The AI page does not describe deep learning networks as having "many layers" (the chapter and q01 do; standard definition, not contradicted).

## Chapter / mock-exam remarks
- Chapter 11 is consistent with the fetched pages. Not verified: "Bedrock batch inference ... at a lower price" (no fetch of Bedrock pricing).
- Serverless Inference page also lists as unsupported: Marketplace model packages, private Docker registries, multi-model endpoints, VPC configuration, network isolation, data capture, multiple variants, Model Monitor, inference pipelines; and mentions Provisioned Concurrency to reduce cold starts. The chapter only says "no GPUs" — enough for the exam.
- Mock `responsible/aifc01-4a-bv-multi-reduce-overfit` (4.1.6) already tests overfitting remedies (more data, regularization); the quiz avoids that decision (q06 diagnoses overfitting, underfitting and good fit across three models). Mock stems `aifc01-1c-svc-train-custom-multi` and several others in the bank still contain the Microsoft sentence "Each correct answer presents a complete solution.", which the writing guide excludes for AWS exams.
