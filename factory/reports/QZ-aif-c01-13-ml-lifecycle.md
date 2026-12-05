# QZ-aif-c01-13-ml-lifecycle — report

File: `content/aif-c01/quizzes/13-ml-lifecycle.yaml` (10 questions, 1.3.1–1.3.6 all covered). `npx tsx factory/check-quiz.ts aif-c01 13-ml-lifecycle`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
docs.aws.amazon.com: wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html and monitoring.html, sagemaker/latest/dg/autopilot-metrics-validation.html, studio-jumpstart.html, canvas.html, comprehend/latest/dg/what-is.html, glue/latest/dg/what-is-glue.html, lake-formation/latest/dg/what-is-lake-formation.html (checked, finally not cited), quick/latest/userguide/what-is.html; aws.amazon.com/what-is/mlops/.

## Doubts and unverified facts
- q01: "weights are parameters, learning rate / epochs / tree depth are hyperparameters" is standard ML; the cited lifecycle page only lists training and tuning.
- q04: the JumpStart page says it provides "pretrained, open-source models" and that users must review license terms; that open-weight models can be downloaded and run in an isolated data center is general knowledge, not on a fetched page.
- q10 (concept drift): the ML Lens monitoring page defines data drift and concept drift and says alarms launch a retraining pipeline; "detect concept drift by comparing predictions with confirmed outcomes (ground truth)" is not on that page (it is how SageMaker Model Monitor model quality works, but Model Monitor is closed to new customers and was not cited).
- Name: the exam guide and chapter say **Amazon Quick**; the fetched page title is "What is AWS Quick? - AWS Quick" and it uses only "AWS Quick" (evolved from Amazon QuickSight; Quick Sight is now a feature). The quiz keeps "Amazon Quick" as the exam does.

## Chapter / mock-exam remarks
- The ML Lens lists six phases (business goal, ML problem framing, data processing, model development, deployment, monitoring) and states that they are not strictly sequential; the chapter's 11-stage table is consistent.
- Chapter "Monitoring" row lists "managed MLflow in SageMaker AI" as a monitoring tool; MLflow is mainly experiment tracking (as the MLOps table of the same chapter says). Not verified as a monitoring recommendation; worth a check.
- Chapter lists SageMaker Data Wrangler "in SageMaker Studio"; its current placement (Data Wrangler inside SageMaker Canvas) was not verified. The quiz does not use Data Wrangler.
- JumpStart page: AWS delisted some models from the JumpStart catalog on 2026-03-13 (existing endpoints keep working). Not in the chapter; harmless.
- Mock `governance/aifc01-5a-lf-column-permissions` already tests Lake Formation column permissions, so the quiz uses AWS Glue (ETL + Data Catalog) for 1.3.4 instead.
- Mock `aiml/aifc01-1c-svc-train-custom-multi` stem ends with the Microsoft sentence "Each correct answer presents a complete solution.", excluded for AWS exams by the writing guide.
