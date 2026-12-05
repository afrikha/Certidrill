# QZ-aip-c01-52-rag-agent-evaluation — report

File: `content/aip-c01/quizzes/52-rag-agent-evaluation.yaml` (10 questions; 6–10: 2 single, 3 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 5.1.3 (q1, q3, q7), 5.1.5 (q4, q9), 5.1.6 (q5, q6, q8), 5.1.7 (q2, q10). Mock-exam decisions avoided: requestMetadata traceability, rating bias, rating alarm, rating store, rubric agreement, capture API, SQS annotation, citation metrics, faithfulness job, independent judge, three perspectives, external stack BYO, runtime grounding, rerank top-k, latency by stage, hybrid store fallback, isolate retrieval, score cutoff, context coverage ground truth, tool parameter accuracy alone, on-demand traces, code-based evaluator, ground-truth evaluators, efficiency diagnosis, online goal success.

Pages fetched (2026-12-05): model-invocation-logging, kb-test-config, evaluation-kb, knowledge-base-evaluation-prompt-retrieve, model-evaluation-jobs-management-create-human (Bedrock); AgentCore evaluations, online-evaluations (overview only), evaluators, prompt-templates-builtin; Converse API reference.

## Doubts and unverified facts

- q7: Bedrock human-based jobs are the correct answer (current page, up to two inference sources, precomputed responses, ComparisonChoice, 1,000 prompts). The API requires a SageMaker AI flow definition with an AWS-managed human loop source; with A2I closed to new customers since July 30, 2026, confirm that new accounts can still create these jobs.
- q8: hit rate at k / MRR computed from Retrieve results is a reasoning answer; the result `location` field is documented in the API reference (KnowledgeBaseRetrievalResult), not fetched in this task.
- AgentCore online evaluation details used in the chapter (sampling percentage, console default 10 %, up to 25 evaluators, namespace `Bedrock-AgentCore/Evaluations`, support for agents not hosted on AgentCore Runtime) could not be verified: the fetched online-evaluation page is a table of contents. No question relies on them.

## Chapter issues (out of date or incomplete)

- AgentCore Evaluations now also offers batch evaluation, dataset evaluation, dataset generation, simulation, insight evaluators and third-party evaluators (DeepEval, AutoEval), and built-in tool-call evaluators "Skill selection accuracy" and "Skill instruction following". The chapter lists only online and on-demand modes and custom evaluators.
- AgentCore built-in evaluators differ in meaning from the Bedrock model-evaluation metrics with the same name: AgentCore Faithfulness checks conflicts with the conversation history (not support by a retrieved context), and Correctness is about factual accuracy, not completeness. The chapter's trace-level list does not say so; q10 uses this distinction.
- AgentCore quota: up to 1,000 evaluation configurations per Region per account (not in the chapter; fine to omit).
- Model invocation logging: only Converse, ConverseStream, InvokeModel and InvokeModelWithResponseStream through `bedrock-runtime` are logged; calls through `bedrock-mantle` (OpenAI-compatible APIs) are not captured. Worth a line in the chapter.
- No mock-exam question found wrong.
