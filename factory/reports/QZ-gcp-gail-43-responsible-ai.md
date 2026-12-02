# QZ-gcp-gail-43-responsible-ai — report

File: `content/gcp-gail/quizzes/43-responsible-ai.yaml` (10 questions, `gcpgail-qz-43-01`..`10`). Check: `npx tsx factory/check-quiz.ts gcp-gail 43-responsible-ai` → 0 problem(s), 0 warning(s).

Coverage: 4.3.1 (q1, q5, q9), 4.3.2 (q2, q7, q10), 4.3.3 (q3, q6), 4.3.4 (q4, q8). Multi: q7, q9.

Facts verified (fetched 2026-12-01): Imagen generate-images page (SynthID watermark on by default, usable to verify), data-governance page (no training on customer data without permission or instruction), ai.google/principles, Responsible AI page of Agent Platform (four recommended steps, fairness analysis limited and English-only, meaningful human supervision where individual rights are materially affected, grounding vs inaccurate output), cloud.google.com/responsible-ai, Sensitive Data Protection overview and pseudonymization pages.

Chapter issues (not edited):
- Chapter says Gemini "does not use customer prompts or its responses as data to train its models". The current page says Google won't use customer data to train or fine-tune any AI/ML model **without prior permission or instruction**, and that Google may log prompts to detect abuse (Acceptable Use Policy). Suggest aligning the wording.
- AI Principles: the chapter says benefits "clearly outweigh" foreseeable risks; ai.google/principles says "substantially outweigh". q5 uses "substantially".
- "Large foundation models are harder to explain than simple models" (accountability section) is not found on the fetched pages; q8 does not depend on it.
- cloud.google.com/responsible-ai still lists Explainable AI as a transparency tool, but Vertex Explainable AI is deprecated (2026-03-16, per profile); the chapter's "feature attributions" mention should not point to it as a recommended product.
- SynthID is not mentioned on the Responsible AI doc page; it is verified on the Imagen generate-images page (whose title still says "Vertex AI").
- q3 (hallucination vs bias) is filed under 4.3.3 because the chapter's trap sits in that section.
