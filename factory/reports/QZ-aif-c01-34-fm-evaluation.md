# QZ-aif-c01-34-fm-evaluation — report

File: `content/aif-c01/quizzes/34-fm-evaluation.yaml` (10 questions, aifc01-qz-34-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 34-fm-evaluation` → 0 problem(s), 0 warning(s).

Objectives: 3.4.1 (q2, q10), 3.4.2 (q1), 3.4.3 (q4, q7), 3.4.4 (q3, q6, q8), 3.4.5 (q5, q9). Types 6–10: ordering, single, multi, multi, dragdrop.

## Pages fetched (2026-12-05)
- bedrock/latest/userguide/evaluation.html (job types, RAG evaluation needs ground truth)
- bedrock/latest/userguide/knowledge-base-evaluation-metrics.html (retrieve-only and retrieve-and-generate metrics)
- bedrock/latest/userguide/model-evaluation-tasks.html (task types, built-in datasets, computed metrics)
- prescriptive-guidance/.../dev-experimenting-quality.html (ROUGE, BLEU, BERT score, LLM-as-a-judge)
- prescriptive-guidance/.../dev-architecting.html (PoC, task completion rate, user satisfaction, unit economics, exit criteria)

## Doubts and unverified facts
- q3 / q10: the evaluation.html page does not state that reports go to S3 or that you can bring your own responses; q6 relies on the chapter for "results written to the S3 output location". Not re-verified this session.
- q5, q9: "escalation / containment rate" and "cost per interaction" are not named on the fetched PoC page (it says "task completion rate", "user satisfaction", "unit economics"). The questions only rely on task completion, satisfaction and arithmetic.
- q7 (task engineering = decomposing the task with success criteria) follows the chapter; the fetched AWS pages do not define "task engineering".
- q2: the fetched pages do not say in so many words that benchmarks "may not reflect your use case"; the chapter does.

## Chapter / mock-exam remarks
- Chapter 34 says automatic evaluation offers accuracy, robustness and toxicity "for task types such as … text classification". The task-types page lists no toxicity metric for text classification (accuracy and robustness only), and only one task type per job. Worth a precision in the chapter.
- The prescriptive guidance page calls BERTScore "Bidirectional encoder representations from transformers (BERT) score" and lists ROUGE for summarization and question answering; the chapter's mapping (ROUGE = summaries) remains correct.
