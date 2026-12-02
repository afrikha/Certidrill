# Q-gcp-gail-3b — report

50 questions in `content/gcp-gail/questions/techniques/`, prefix `gcpgail-3b-`: 3.2.2 = 13, 3.2.3 = 13, 3.3.1 = 12, 3.3.2 = 12. Types: single 48, multi 2 ("Choose two.", no scoring NOTE because `multi` is all-or-nothing). Difficulty: 20 easy / 22 medium / 8 hard. Correct single answers: a 13, b 12, c 11, d 12.

Check: `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-3b-` → 50 files, 0 problem(s). `npm run content:validate -- --cert gcp-gail --prefix gcpgail-3b-` → 0 problem(s), 2 warnings (see below).

## Sources fetched (2026-12-01)

- Overview of prompting strategies (Agent Platform): list of strategies (few-shot, system instructions, explain reasoning, break down complex tasks…).
- Include few-shot examples (Agent Platform): zero-shot vs few-shot, consistent formatting, specific and varied examples, too many examples → overfitting.
- Break down complex tasks into simpler prompts (Agent Platform): chaining (output of one prompt = input of the next), aggregation; "controllability, debugging, and accuracy".
- Prompt design strategies (Gemini API): consistent example format, persona/role in system instructions, chain prompts.
- Prompt Engineering for AI Guide (cloud.google.com/discover): zero-shot, one/few-shot, chain-of-thought, zero-shot CoT.
- ReAct agent from scratch with Gemini and LangGraph (ai.google.dev): ReAct = reasoning + acting, iterative tool use on observations.
- ReAct: Synergizing Reasoning and Acting in Language Models (Google Research blog): CoT not grounded in external world / hallucination, interpretable trajectories.
- Grounding overview (Agent Platform): definition, three benefits, grounding sources (none marked Preview).
- RAG Engine overview: six pipeline steps, fewer hallucinations, accuracy.

## Doubts and deviations

- **Warnings (2)**: `react-less-hallucination` and `react-audit-trace` cite the Google Research blog (research.google is not in the validator's host list). It is the only fetched Google page stating that CoT hallucinates more than ReAct and that ReAct traces are interpretable; the primary reference of both is ai.google.dev. Replace if a docs.cloud.google.com page on ReAct appears.
- **Dropped fact**: "show patterns rather than antipatterns" in few-shot examples is no longer stated on the current Google pages I fetched; the planned question was replaced by one on overfitting with too many examples (`ps-few-shot-overfit`).
- **Third-party data** (3.3.1): Google's docs do not define "first-party / third-party / world data"; the classification follows the exam guide and course chapter 32 (third-party = owned by another organization, accessed under licence or partnership). `gr-third-party-license` (licence terms) and `gr-own-public-website` (an airline's own public site treated as first-party data, grounded via an Agent Search website data store) rely on that reading.
- **RAG access control** (`rag-access-control`) and **latency/cost** (`rag-latency-cost`) are stated in course chapter 32 but not on the RAG Engine overview page; they are general RAG properties, not product-specific claims.
- Rate limit on WebFetch for part of the session: the explain-reasoning (chain-of-thought) page of Agent Platform was not fetched; CoT facts come from the Prompt Engineering guide.
- Overlap check: existing stems (3a, 2b, 2d, 1b, 1c) on grounding/RAG were read; 3b questions test other decisions (classification of sources, diagnosis of RAG failures, pipeline steps, technique identification) rather than "RAG vs fine-tuning" or "Google Search for news", already covered.
