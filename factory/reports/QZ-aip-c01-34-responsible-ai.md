# QZ-aip-c01-34-responsible-ai — report

File: `content/aip-c01/quizzes/34-responsible-ai.yaml` (10 questions, 8 single / 2 multi; 3.4.1 ×3, 3.4.2 ×3, 3.4.3 ×4). `npx tsx factory/check-quiz.ts aip-c01 34-responsible-ai`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Prompt Management version = snapshot of the prompt at a point in time, used by the application while the draft keeps changing.
- Word filters: custom words/phrases up to three words, up to 10,000 items, case-insensitive whole-word matching; managed profanity list. Denied topics: definition up to 200 characters, up to five sample phrases, up to 30 topics; no entity/word matching in definitions.
- Content filter categories (Hate, Insults, Sexual, Violence, Misconduct = criminal activity, fraud, exploitation); detect mode returns `confidence`, `detected`, `action` in the trace.
- Contextual grounding: needs a grounding source, query and content to guard; thresholds 0–0.99; `GuardrailContextualGroundingFilter` returns `score`, `threshold`, `action`, `type`, `detected`.
- Automated Reasoning checks: GA in listed Regions (incl. us-east-1), English (US) only, detect mode only, findings VALID/INVALID/...; policies from a rules document (5 MB, 50,000 characters).
- Human-based evaluation jobs: workers can be employees or subject-matter experts. Built-in judge metrics include Stereotyping, Refusal, Harmfulness, Faithfulness.
- Agent trace: orchestration trace with rationale, invocation input (knowledge base, action group) and observation.
- Step Functions `.waitForTaskToken`: SendTaskSuccess/Failure, waits up to the one-year quota, Express workflows support only Request Response.

## Doubts / not verified
- Q3 (self-consistency as an uncertainty signal) is a technique from the chapter, not from AWS documentation; the references only support why the distractors fail.
- Q9: the fetched trace page does not mention Agents Classic or its closure; that existing agents keep working comes from the profile and chapter.
- Q4/Q10: closure of Amazon Augmented AI comes from the profile and chapter, not from a page fetched in this task.
- The fetched model-evaluation-metrics page does not mention the BOLD dataset, toxicity or the `category` key; no quiz answer relies on them.

## Chapter / mock-exam remarks
- Chapter line 57 says Prompt Management keeps "versions (immutable snapshots)": the deploy page says "snapshot" without "immutable".
- Chapter line 69 (BOLD, toxicity, 1,000-prompt datasets, `category`): not on the metrics page fetched here; check against the prompt-dataset pages before the next review.
- Automated Reasoning checks are English (US) only and limited to seven Regions (page); the chapter's policy table does not say so.
