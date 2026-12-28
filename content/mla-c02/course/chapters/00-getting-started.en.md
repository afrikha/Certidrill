MLA-C02 is the associate exam for engineers who build and run machine learning and generative AI workloads on AWS. Every question describes a company, its data, model or agent and a constraint on cost, latency, security or effort, then asks for the design that meets all of them. Compared with MLA-C01, the exam now treats foundation models (FMs), Retrieval Augmented Generation (RAG) and agents as seriously as tabular models. This chapter explains the format, a reading method, the services that new customers can no longer use, the pairs the exam sets against each other and a study plan.

<!-- section: exam-format -->
## Exam format

| Item | Value |
| --- | --- |
| Certification | AWS Certified Machine Learning Engineer - Associate |
| Exam code | MLA-C02, announced for general availability on January 14, 2027 (beta since September 29, 2026) |
| Questions | 65: 50 scored and 15 unscored, not identified |
| Duration | Not yet published by AWS for the standard exam; Certidrill mock exams use 130 minutes, the MLA-C01 value |
| Score | Scaled from 100 to 1,000; 720 passes |
| Scoring model | Compensatory: only the overall score counts, no minimum per domain |
| Wrong answers | No penalty: always answer |
| Languages | English, Japanese, Korean, Simplified Chinese; no French version |

AWS describes the target candidate as someone with at least one year of experience with Amazon SageMaker AI, Amazon Bedrock and other AWS services for ML engineering, plus one year in a related role (developer, DevOps, data engineer, data scientist). Designing complete end-to-end architectures, setting an ML strategy and deep specialization in several ML domains are out of scope.

| Domain | Weight | Course chapters |
| --- | --- | --- |
| Data Preparation for ML and AI | 28 % | 11 to 13 |
| ML Model and Foundation Model (FM) Development | 24 % | 21 to 23 |
| Deployment and Orchestration of ML and AI Workflows | 24 % | 31 to 33 |
| Operating, Monitoring, and Securing ML and AI Solutions | 24 % | 41 to 43 |

There are two question types. **Multiple choice** has four options and one correct answer. **Multiple response** has five or more options and two or more correct answers, and you must select all of them to earn the credit. There is no case study, matching or lab.

> **Exam tip.** With 65 questions in 130 minutes you would have 2 minutes per question. Check the official duration when you book, answer everything on the first pass and flag the doubtful questions. Certidrill mock exams score all 65 questions.

<!-- section: reading-questions -->
## Reading a question

A stem runs two to five sentences and ends with "Which solution will meet these requirements?". The wrong options are usually real AWS designs that miss one stated requirement.

1. Read the last sentence and the qualifier first.
2. Decide which world you are in: traditional ML (tabular data, training jobs, endpoints) or GenAI (prompts, FMs, RAG, agents).
3. List the hard constraints: data type and size, latency, traffic pattern, retraining allowed or not, network isolation, compliance.
4. Remove every option that breaks one constraint, then apply the qualifier to what remains.

| Words in the stem | What they usually select |
| --- | --- |
| "LEAST operational overhead" | A managed feature: Bedrock Knowledge Bases, serverless inference, Glue, DataBrew, Data Wrangler |
| "MOST cost-effective" | Spot training, batch or serverless inference, a smaller or distilled model, S3 Vectors for infrequent queries |
| "lowest latency", "real time" | A real-time endpoint, the online feature store, an in-memory store |
| "intermittent traffic", "idle for hours" | Serverless inference |
| "large payload", "processing takes many minutes" | Asynchronous inference |
| "score the whole dataset every night" | Batch transform or Bedrock batch inference |
| "answers must use documents that change daily" | RAG, not fine-tuning |
| "consistent tone, format or task behavior" | Prompt engineering first, then fine-tuning |
| "without retraining" | Prompt changes, RAG, threshold tuning, routing |
| "must not cross the internet" | VPC endpoints (AWS PrivateLink), private subnets |
| "least privilege" | A scoped execution role, not a shared or administrator role |

> **Exam trap.** A technically stronger answer still loses if it ignores the qualifier. A self-managed vector database on EC2 can meet every functional need of a RAG application, and it is wrong as soon as the stem says "LEAST operational overhead".

<!-- section: service-status -->
## Names and services that changed

The exam guide still names services that AWS has since closed to new customers. In a new design, choose the current replacement, and learn the principle behind the old one (bias metrics, drift detection, human review), because the principle remains in scope.

| Service in the guide or in older material | Status at the end of 2026 | Current approach |
| --- | --- | --- |
| Amazon Bedrock Agents (Agents Classic) | Closed to new customers | Amazon Bedrock AgentCore; Knowledge Bases and Guardrails are not affected |
| SageMaker AI Clarify | Closed to new customers | Standard bias formulas in your own code, the SHAP library, MLflow; Bedrock evaluations for FMs only |
| SageMaker AI Model Monitor | Closed to new customers | Open-source monitoring with MLflow or Evidently AI, CloudWatch metrics and alarms |
| SageMaker AI Debugger | Closed to new customers | MLflow, TensorBoard, CloudWatch |
| SageMaker Ground Truth, Amazon Augmented AI (A2I) | Closed to new customers | Your own labeling and review workflow |
| Amazon CodeGuru Reviewer | No new repository associations | Amazon Inspector code security |
| Amazon Comprehend topic modeling, event detection, prompt safety classification | Closed to new customers | Bedrock models and Bedrock Guardrails; the other Comprehend features remain |

Some names also changed. **Amazon SageMaker AI** is the ML service (training, endpoints, pipelines), while **Amazon SageMaker** is the wider data, analytics and AI platform whose workspace is SageMaker Unified Studio. **Data Wrangler** is now used in SageMaker Canvas. **Amazon QuickSight** is part of Amazon Quick, and AWS CodeStar Connections is AWS CodeConnections.

<!-- section: confusing-pairs -->
## Options that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Serverless inference | Asynchronous inference | Short requests with idle periods; queued requests with large payloads or long processing |
| Multi-model endpoint | Multi-container endpoint | Many models sharing one container; different containers behind one endpoint |
| Shadow variant | A/B test | A copy of the traffic whose responses are never returned; real users split between variants |
| Data drift | Concept drift | The inputs change; the relation between inputs and target changes |
| Precision | Recall | How many flagged cases are right; how many real cases are found |
| Overfitting | Catastrophic forgetting | Good on training data, poor on new data; a fine-tuned FM loses earlier abilities |
| RAG | Fine-tuning | Facts supplied at query time; behavior learned in the weights |
| Fine-tuning | Distillation | Labeled examples adapt one model; a teacher model's answers train a smaller student |
| BLEU | ROUGE | Translation overlap (precision); summary overlap (recall). BERTScore compares meaning with embeddings |
| SageMaker Model Registry | MLflow | Versions, approval and deployment of models; tracking of experiments, runs and metrics |
| Online feature store | Offline feature store | Latest record at low latency for inference; full history in S3 for training |
| Class imbalance (label) | Class Imbalance metric (CI) | Few examples of one outcome; few members of one demographic group |
| Bedrock Custom Model Import | SageMaker AI endpoint | Your weights for a supported architecture, served by Bedrock; any model or container on instances you choose |
| Spot capacity | Savings Plans | Interruptible and discounted, for training with checkpoints; a commitment, for steady use |

<!-- section: study-plan -->
## Study plan

1. Read domain 1 first: it has the largest weight, and features, embeddings and chunks come back in every later chapter.
2. Build one small project of each kind. For traditional ML: prepare a table, write it to Feature Store, train an XGBoost model, register it and deploy it. For GenAI: create a knowledge base on an S3 folder, query it, add a guardrail and run an evaluation. Delete the endpoints and vector stores afterwards.
3. After each chapter, rewrite its decision tables from memory as "requirement, then service".
4. Take a mock exam after each domain. For every question, including the ones you got right, name the requirement that each wrong option fails.
5. Book the exam when three full mock exams in a row reach 800 or more on questions you haven't seen before.
