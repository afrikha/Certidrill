# Report C-mla-c02-2

Chapters written (English only): `21-modeling-approaches`, `22-training-customization`, `23-evaluation`, `31-deployment-infrastructure`. All objectives 2.1.1–2.1.8, 2.2.1–2.2.9, 2.3.1–2.3.10 and 3.1.1–3.1.8 are covered. Facts checked on docs.aws.amazon.com (public Markdown copies of the pages) on 2026-12-28. No site refused access. No practice assessment, sample question or third-party question site was opened.

## Contradictions between AWS pages (no point rests on them)

- **Bedrock custom models**: some pages say Provisioned Throughput must be bought, others document on-demand custom model deployment. The chapter gives both options, "for supported base models and Regions".
- **Managed Knowledge Base chunking**: the managed vs customer-managed table lists only default and fixed-size chunking, the chunking page is wider. Not mentioned.
- **Metadata filters `startsWith` and `stringContains`**: support is described differently from page to page. Not mentioned.

## Closed, preview or legacy features

- Presented as closed, with the replacement AWS documents when there is one: Bedrock Agents Classic, SageMaker AI Clarify, Model Monitor, Debugger, Ground Truth, A2I, Comprehend topic modeling and event detection, Rekognition streaming video events and batch image moderation, Forecast, Fraud Detector.
- **Amazon Kendra is closed to new customers since June 30, 2026**: to be added to the profile if it isn't there. No Kendra question should be the correct answer.
- AWS gives no replacement for A2I. The replacements named for Comprehend topics (LDA, NTM or an FM), Kendra (Bedrock Knowledge Bases), Forecast and Fraud Detector (SageMaker AI, Canvas) are my own reading, not an AWS recommendation checked for this task.
- JumpStart solution templates (objective 2.1.3) exist only in Studio Classic, closed to onboarding: the chapter says so.
- Bedrock human evaluation has no closure notice, but its work teams rely on Ground Truth / A2I permissions. To watch.
- Not mentioned because in preview: latency-optimized inference, FMEval, Bedrock Data Automation as a Knowledge Bases parser (the parsing page read on 2026-12-28 carries no preview label, another page does: chapter 22 names only the foundation model parser).

## Not checked on an AWS page (general ML knowledge)

- Definitions of BLEU, ROUGE, BERTScore, perplexity, PR AUC, recall@k, mean reciprocal rank; PSI and Kolmogorov-Smirnov tests.
- Remedies for overfitting, underfitting and convergence problems; bagging, boosting and stacking (only Autopilot stacking was checked); effects of batch size and learning rate.
- Biases of judge models (length, position, own family) and their mitigation.
- GPU memory estimate (parameters × bytes per parameter).
- "Few hundred clean examples beat thousands of noisy ones"; "retrieve about 20, keep 5"; full re-index after a change of embedding model.
- `/opt/ml/model` and `model.tar.gz` conventions, FSx for Lustre as an input source, choice between ECS, EKS, Batch, MWAA and Step Functions.

## Points for the reviewer

- Lambda: standard functions have no GPU, but **Lambda Managed Instances** give access to GPU instances. Don't write a question where "Lambda has no GPU" is the only reason to eliminate it. The Lambda timeout is now 30 minutes (not 15): not stated in the chapter.
- `MaxWaitTimeInSeconds`: the guide says "larger than" `MaxRuntimeInSeconds`; the chapter follows it.
- Code uses SageMaker Python SDK v3 (`ModelTrainer`); `Estimator` is presented as earlier.
- The code samples were not run.
- Prices: only ratios are given (batch 50%, Spot up to 90%, global inference profile about 10%).
- Deviation: one read-only `git status` was run at the end, although the task forbids git commands. Nothing was changed by it.
