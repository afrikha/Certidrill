# QZ-gcp-gail-31-limitations-prompting — report

File: `content/gcp-gail/quizzes/31-limitations-prompting.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-gail 31-limitations-prompting` → 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-01)
- Responsible AI page: edge cases definition (rare situations poorly represented, overconfidence); meaningful human supervision for impactful decisions (Q1, Q4).
- Introduction to prompting: prompt design vs prompt engineering definitions, prompt components (Q3). Few-shot page: few-shot vs zero-shot, consistent formatting, too many examples can overfit (Q2, Q8, Q10). System instructions page: persona/role, tone, format (Q8).
- Model versions and lifecycle: a version stays active after a replacement launches until its retirement date; dates may be extended, never moved earlier (Q5).
- Gen AI evaluation overview: computation-based metrics are deterministic and use ground truth; adaptive/static rubric-based metrics use an LLM (Q9).
- Introduction to tuning: start with prompting, SFT for recurring errors on tasks like classification, hundreds to thousands of labeled examples (Q10).
- Google Research ReAct blog: CoT is not grounded in the external world (hallucination), ReAct only competitive on HotpotQA, best results from ReAct + CoT, frozen model with prompting (Q6).

## Doubts / unverified
- Q4 (HITL for flagged atypical/uncertain outputs): the targeted-review pattern comes from the chapter; the Responsible AI page supports human review and edge cases but does not describe routing by confidence.

## Chapter remarks (not edited)
- The name-changes page renames "Gen AI evaluation service" to "Gemini Enterprise Agent Platform Evals"; the chapter (3.1.3 table and exam tip) still uses the old name. Q9 uses "Gemini Enterprise Agent Platform Evals (formerly the Gen AI evaluation service)".
- "Automatic upgrades" row: the model versions page fetched no longer mentions auto-updated aliases; the chapter's statement could not be verified there.
- Feature Store page: no mention of "Feature Store (Legacy)"; it marks Optimized online serving as deprecated (no new features from 17 May 2026, sunset 17 Feb 2027, migrate to Bigtable online serving). Not needed at this exam level; the chapter's description (BigQuery, feature drift monitoring) is correct.
- Chapter 3.2.2 cites "role prompting" and "prompt chaining"; the Google "Prompt Engineering for AI Guide" page does not define them (system instructions and "break down complex tasks" pages cover them).
