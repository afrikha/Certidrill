# QZ-gcp-gail-11-genai-concepts — report

File: `content/gcp-gail/quizzes/11-genai-concepts.yaml` (10 questions, English only, 7 single + 3 multi). `npx tsx factory/check-quiz.ts gcp-gail 11-genai-concepts`: 0 problem(s), 0 warning(s).

Coverage: 1.1.1 (q1, q5, q8), 1.1.2 (q4, q10), 1.1.3 (q3, q6), 1.1.4 (q7), 1.1.5 (q2, q9).

## Unverified facts / doubts
- **Diffusion models**: no official Google page fetched defines them (checked use-cases/generative-ai, what-are-foundation-models, ML glossary generative, text-to-image-ai, multimodal-ai, ai/llms, the DeepMind Imagen page; the old Cloud blog Imagen article is a 404). No quiz question tests diffusion. The chapter's claim that Imagen and Veo are diffusion models is unverified on current Google docs.
- **Model Monitoring**: v1 is GA, v2 is Preview (docs page). Q6 tests drift alerting in general, which v1 provides; the chapter does not state the v1/v2 split.
- **Prompt tuning**: verified on the ML glossary (soft prompt, parameter-efficient). The current Agent Platform tuning page lists supervised fine-tuning, RL fine-tuning, preference tuning and LoRA/QLoRA; it no longer names "prompt tuning" as an offered method. Q5 tests the concept only.

## Chapter issues (11-genai-concepts.en.md)
- Diffusion model definition and "used by Imagen and Veo": see above, no current official source found.
- Lifecycle table lists **Feature Store** under model management without saying which one: Feature Store (Legacy) is deprecated (profile), only the new Feature Store should be named.
- Model Monitoring: worth stating that v1 is GA and v2 is Preview.
- Unstructured-data page (Google) counts "IoT sensor streams" and "event logs" as unstructured, while chapter 12 lists timestamped sensor readings as structured and log files as semi-structured (see 12 report).
