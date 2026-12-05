# QZ-aif-c01-12-ai-use-cases — report

File: `content/aif-c01/quizzes/12-ai-use-cases.yaml` (10 questions, 1.2.1–1.2.6 all covered). `npx tsx factory/check-quiz.ts aif-c01 12-ai-use-cases`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
docs.aws.amazon.com: comprehend/latest/dg/what-is.html, textract/latest/dg/what-is.html, sagemaker/latest/dg/algos.html, prescriptive-guidance/latest/strategy-data-considerations-gen-ai/differences.html, prescriptive-guidance/latest/ml-model-interpretability/welcome.html, wellarchitected/latest/machine-learning-lens/business-goal-identification.html, bedrock/latest/userguide/knowledge-base.html; aws.amazon.com/what-is/artificial-intelligence/, /what-is/agentic-ai/, /ai/responsible-ai/, /compare/the-difference-between-machine-learning-supervised-and-unsupervised/.

## Doubts and unverified facts
- q09 (traditional ML vs FM matching): the differences page covers data and modality only (labeled tabular data for traditional ML, unstructured/multimodal and no labels for GenAI, LLMs weak on tabular data); the interpretability page only says regulations may require interpretability. "Lower cost per prediction" of a traditional model and "simple models are easier to explain" come from the chapter, not from a fetched page.
- q07 (Textract + Comprehend): Comprehend's pretrained sentiment and entity analysis takes UTF-8 text; only custom classification and custom entity recognition accept images, PDF and Word files (Comprehend page). The stem asks for sentiment, so Textract stays necessary.
- q04: the AI page supports scalability only loosely ("make smarter decisions at scale"); the value categories come from the study guide and chapter.

## Chapter / mock-exam remarks
- Chapter says Comprehend is "NLP on text"; the current Comprehend page adds that custom classification and custom entity recognition also accept image, PDF and Word files. Minor; could be added.
- Chapter says Comprehend topic modeling and event detection are closed to new customers. The Comprehend what-is page still lists "Document clustering (topic modeling)" and links to a "feature availability change" page that was not fetched: not contradicted, not verified.
- Textract now has "Amazon Textract Insights" (generative AI, structured extraction with blueprints, only us-east-1 and us-west-2); not in the chapter, not needed for the exam.
- Overlaps avoided on purpose: mock `aifc01-1b-app-policy-questions` (knowledge base) and `aifc01-1b-app-rebooking-agent` (agentic AI) each test one application type; quiz q06 requires both in one scenario. Mock `aifc01-1b-notml-tax-formula` tests the formula case alone; quiz q10 combines it with the ML-plus-human-review case.
