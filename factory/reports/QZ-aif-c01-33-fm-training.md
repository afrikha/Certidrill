# QZ-aif-c01-33-fm-training — report

File: `content/aif-c01/quizzes/33-fm-training.yaml` (10 questions, aifc01-qz-33-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 33-fm-training` → 0 problem(s), 0 warning(s).

Objectives: 3.3.1 (q2, q4, q6, q10), 3.3.2 (q1, q5, q9), 3.3.3 (q3, q7, q8). Types 6–10: multi, dragdrop, ordering, single, single.

## Pages fetched (2026-12-05)
- bedrock/latest/userguide/custom-models.html (supervised fine-tuning, reinforcement fine-tuning, distillation; billing tokens × epochs + monthly storage)
- bedrock/latest/userguide/model-distillation.html (prompts enough, labels optional, teacher inference charges, "Only you can access the final distilled model")
- bedrock/latest/userguide/reinforcement-fine-tuning.html (reward functions in Lambda or model-as-a-judge, prompts or invocation logs, overfitting signal)
- bedrock/latest/userguide/model-customization-prepare.html (JSONL, prompt/completion and messages formats, validation dataset)
- sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html (domain adaptation and instruction-based fine-tuning)

## Doubts and unverified facts
- q8 (order collect → curate → label → split/upload) follows the chapter's factors; AWS pages do not prescribe this sequence. Curation before labeling is justified in the explanation (experts do not label duplicates or bad records).
- q9 equates JumpStart domain adaptation with continued pre-training on unlabeled domain text, as the chapter does; the fetched JumpStart page says only "domain-specific data".
- q10: reinforcement fine-tuning supports only a few models (Nova 2 Lite, gpt-oss-20B, Qwen3 32B on the page fetched); the stem states that the model supports it.
- q5: the remedy (validation set, more varied data, fewer epochs) is general ML practice; the fetched pages mention validation datasets and the overfitting signal but no explicit remedy.
- q4 uses the distillation page's privacy statement; no equivalent sentence was fetched for supervised fine-tuning.

## Chapter / mock-exam remarks
- Chapter 33 says reinforcement fine-tuning uses "reward functions written in AWS Lambda"; the doc also offers model-as-a-judge graders with built-in templates. Worth adding.
- Continued pre-training is no longer listed among Bedrock customization methods on custom-models.html (see also the chapter 31 report); the chapter's Bedrock list (three methods) is consistent with the page.
- Mock question `aifc01-3c-train-dd-data` (3.3.1) and `aifc01-2b-agent-routing` use « Génération augmentée par récupération » in French, a form listed under `avoid` in the AWS glossary (« génération à enrichissement contextuel »).
